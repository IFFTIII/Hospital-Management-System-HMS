import pytest
from django.contrib.auth import get_user, login
from django.contrib.auth.middleware import AuthenticationMiddleware
from django.contrib.auth.models import AnonymousUser
from django.contrib.sessions.backends.db import SessionStore
from django.contrib.sessions.middleware import SessionMiddleware
from django.contrib.sessions.models import Session
from django.core.exceptions import ValidationError
from django.test import RequestFactory

from apps.accounts.models import User
from apps.accounts.services import (
    InitialSetupAlreadyCompletedError,
    InvalidBootstrapSecretError,
    InvalidCurrentPasswordError,
    authenticate_user,
    change_user_password,
    create_initial_superuser,
    is_initial_setup_available,
    logout_user,
)

pytestmark = pytest.mark.django_db

TEST_BOOTSTRAP_SECRET = "test-installation-secret"


@pytest.fixture(autouse=True)
def configure_bootstrap_secret(settings):
    settings.HMS_BOOTSTRAP_SECRET = TEST_BOOTSTRAP_SECRET


@pytest.fixture
def user():
    return User.objects.create_user(
        email="staff@hospital.com",
        password="CurrentPassword123!",
    )


@pytest.fixture
def request_with_session():
    request = RequestFactory().post("/api/v1/auth/")

    session_middleware = SessionMiddleware(lambda request: None)
    session_middleware.process_request(request)
    request.session.save()

    authentication_middleware = AuthenticationMiddleware(
        lambda request: None,
    )
    authentication_middleware.process_request(request)

    return request


def create_user_session(user):
    session = SessionStore()
    session["_auth_user_id"] = str(user.pk)
    session["_auth_user_backend"] = "django.contrib.auth.backends.ModelBackend"
    session["_auth_user_hash"] = user.get_session_auth_hash()
    session.create()

    return session.session_key


def get_user_from_session(session_key):
    request = RequestFactory().get("/")

    request.session = SessionStore(
        session_key=session_key,
    )

    authenticated_user = get_user(request)

    return authenticated_user


class TestAuthenticateUser:
    def test_valid_credentials_authenticate_and_log_in(
        self,
        user,
        request_with_session,
    ):
        authenticated_user = authenticate_user(
            request=request_with_session,
            email=user.email,
            password="CurrentPassword123!",
        )

        assert authenticated_user == user
        assert request_with_session.user == user
        assert request_with_session.session.get("_auth_user_id") == str(
            user.pk,
        )

    def test_invalid_password_returns_none(
        self,
        user,
        request_with_session,
    ):
        authenticated_user = authenticate_user(
            request=request_with_session,
            email=user.email,
            password="IncorrectPassword123!",
        )

        assert authenticated_user is None
        assert "_auth_user_id" not in request_with_session.session

    def test_inactive_user_cannot_authenticate(
        self,
        user,
        request_with_session,
    ):
        user.is_active = False
        user.save(update_fields=["is_active"])

        authenticated_user = authenticate_user(
            request=request_with_session,
            email=user.email,
            password="CurrentPassword123!",
        )

        assert authenticated_user is None


class TestLogoutUser:
    def test_logout_invalidates_current_session(
        self,
        user,
        request_with_session,
    ):
        login(request_with_session, user)

        session_key = request_with_session.session.session_key

        logout_user(request=request_with_session)

        assert isinstance(request_with_session.user, AnonymousUser)
        assert "_auth_user_id" not in request_with_session.session
        assert not Session.objects.filter(
            session_key=session_key,
        ).exists()


class TestPasswordSessionInvalidation:
    def test_old_user_session_is_rejected_after_password_change(
        self,
        user,
        request_with_session,
    ):
        login(request_with_session, user)

        old_session_key = create_user_session(user)

        change_user_password(
            request=request_with_session,
            user=user,
            current_password="CurrentPassword123!",
            new_password="NewStrongPassword456!",
        )

        authenticated_user = get_user_from_session(
            old_session_key,
        )

        assert isinstance(authenticated_user, AnonymousUser)
        assert not Session.objects.filter(
            session_key=old_session_key,
        ).exists()

    def test_other_users_sessions_remain_valid(
        self,
        user,
        request_with_session,
    ):
        other_user = User.objects.create_user(
            email="another@hospital.com",
            password="AnotherPassword123!",
        )

        other_session_key = create_user_session(other_user)

        login(request_with_session, user)

        change_user_password(
            request=request_with_session,
            user=user,
            current_password="CurrentPassword123!",
            new_password="NewStrongPassword456!",
        )

        authenticated_user = get_user_from_session(
            other_session_key,
        )

        assert authenticated_user == other_user
        assert Session.objects.filter(
            session_key=other_session_key,
        ).exists()


class TestChangeUserPassword:
    def test_successful_password_change_invalidates_sessions(
        self,
        user,
        request_with_session,
    ):
        login(request_with_session, user)

        current_session_key = request_with_session.session.session_key
        other_session_key = create_user_session(user)

        change_user_password(
            request=request_with_session,
            user=user,
            current_password="CurrentPassword123!",
            new_password="NewStrongPassword456!",
        )

        user.refresh_from_db()

        assert user.check_password("NewStrongPassword456!")
        assert not user.check_password("CurrentPassword123!")
        assert isinstance(request_with_session.user, AnonymousUser)

        assert not Session.objects.filter(
            session_key=current_session_key,
        ).exists()

        authenticated_user = get_user_from_session(
            other_session_key,
        )

        assert isinstance(authenticated_user, AnonymousUser)
        assert not Session.objects.filter(
            session_key=other_session_key,
        ).exists()

    def test_incorrect_current_password_does_not_change_password(
        self,
        user,
        request_with_session,
    ):
        login(request_with_session, user)

        session_key = request_with_session.session.session_key

        with pytest.raises(InvalidCurrentPasswordError):
            change_user_password(
                request=request_with_session,
                user=user,
                current_password="IncorrectPassword123!",
                new_password="NewStrongPassword456!",
            )

        user.refresh_from_db()

        assert user.check_password("CurrentPassword123!")
        assert not user.check_password("NewStrongPassword456!")
        assert Session.objects.filter(
            session_key=session_key,
        ).exists()


class TestInitialSuperuserSetup:
    def test_initial_setup_is_available_when_no_users_exist(self):
        assert User.objects.count() == 0
        assert is_initial_setup_available() is True

    def test_initial_setup_is_unavailable_when_a_user_exists(self, user):
        assert User.objects.exists()
        assert is_initial_setup_available() is False

    def test_successful_initial_superuser_creation(self):
        superuser = create_initial_superuser(
            first_name="Hospital",
            last_name="Administrator",
            email="ADMIN@HOSPITAL.COM",
            password="Initial-Admin-Strong-Password-123!",
            bootstrap_secret=TEST_BOOTSTRAP_SECRET,
        )

        superuser.refresh_from_db()

        assert superuser.email == "admin@hospital.com"
        assert superuser.first_name == "Hospital"
        assert superuser.last_name == "Administrator"
        assert superuser.is_active is True
        assert superuser.is_staff is True
        assert superuser.is_superuser is True
        assert superuser.check_password(
            "Initial-Admin-Strong-Password-123!",
        )
        assert User.objects.count() == 1
        assert is_initial_setup_available() is False

    def test_initial_setup_rejects_creation_when_user_exists(self, user):
        with pytest.raises(InitialSetupAlreadyCompletedError):
            create_initial_superuser(
                first_name="Hospital",
                last_name="Administrator",
                email="admin@hospital.com",
                password="Initial-Admin-Strong-Password-123!",
                bootstrap_secret=TEST_BOOTSTRAP_SECRET,
            )

        assert User.objects.count() == 1
        assert User.objects.filter(pk=user.pk).exists()

    def test_initial_setup_rejects_weak_password(self):
        with pytest.raises(ValidationError):
            create_initial_superuser(
                first_name="Hospital",
                last_name="Administrator",
                email="admin@hospital.com",
                password="password",
                bootstrap_secret=TEST_BOOTSTRAP_SECRET,
            )

        assert User.objects.count() == 0
        assert is_initial_setup_available() is True

    def test_initial_setup_rejects_incorrect_bootstrap_secret(self):
        with pytest.raises(InvalidBootstrapSecretError):
            create_initial_superuser(
                first_name="Hospital",
                last_name="Administrator",
                email="admin@hospital.com",
                password="Initial-Admin-Strong-Password-123!",
                bootstrap_secret="incorrect-installation-secret",
            )

        assert User.objects.count() == 0
        assert is_initial_setup_available() is True

    def test_initial_setup_rejects_empty_bootstrap_secret(self):
        with pytest.raises(InvalidBootstrapSecretError):
            create_initial_superuser(
                first_name="Hospital",
                last_name="Administrator",
                email="admin@hospital.com",
                password="Initial-Admin-Strong-Password-123!",
                bootstrap_secret="",
            )

        assert User.objects.count() == 0
        assert is_initial_setup_available() is True

    def test_initial_setup_rejects_missing_server_bootstrap_configuration(
        self,
        settings,
    ):
        settings.HMS_BOOTSTRAP_SECRET = ""

        with pytest.raises(InvalidBootstrapSecretError):
            create_initial_superuser(
                first_name="Hospital",
                last_name="Administrator",
                email="admin@hospital.com",
                password="Initial-Admin-Strong-Password-123!",
                bootstrap_secret=TEST_BOOTSTRAP_SECRET,
            )

        assert User.objects.count() == 0
        assert is_initial_setup_available() is True
