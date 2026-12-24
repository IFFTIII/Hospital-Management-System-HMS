import pytest
from django.contrib.auth import get_user, login
from django.contrib.auth.middleware import AuthenticationMiddleware
from django.contrib.auth.models import AnonymousUser
from django.contrib.sessions.backends.db import SessionStore
from django.contrib.sessions.middleware import SessionMiddleware
from django.contrib.sessions.models import Session
from django.test import RequestFactory

from apps.accounts.models import User
from apps.accounts.services import (
    InvalidCurrentPasswordError,
    authenticate_user,
    change_user_password,
    logout_user,
)

pytestmark = pytest.mark.django_db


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
        assert request_with_session.session.get("_auth_user_id") == str(user.pk)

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
