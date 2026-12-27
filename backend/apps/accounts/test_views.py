import json
from unittest.mock import patch

from django.conf import settings
from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from django.urls import path

from .rate_limiter import RateLimitBackendUnavailable
from .views import (
    ChangePasswordView,
    CsrfTokenView,
    CurrentUserView,
    InitialSetupView,
    LoginView,
    LogoutView,
    SignupView,
)

urlpatterns = [
    path("csrf/", CsrfTokenView.as_view(), name="csrf-token"),
    path("signup/", SignupView.as_view(), name="signup"),
    path(
        "initial-setup/",
        InitialSetupView.as_view(),
        name="initial-setup",
    ),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="change-password",
    ),
    path("me/", CurrentUserView.as_view(), name="current-user"),
]


@override_settings(ROOT_URLCONF=__name__)
class SignupViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)
        csrf_response = self.client.get("/csrf/")
        self.csrf_token = csrf_response.json()["csrfToken"]

    @staticmethod
    def valid_signup_data():
        return {
            "first_name": "John",
            "last_name": "Smith",
            "email": "john@example.com",
            "password": "StrongPassword123!",
            "confirm_password": "StrongPassword123!",
        }

    def post_signup(self, data, csrf_token=None):
        headers = {}
        if csrf_token is not None:
            headers["HTTP_X_CSRFTOKEN"] = csrf_token

        return self.client.post(
            "/signup/",
            data=json.dumps(data),
            content_type="application/json",
            **headers,
        )

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_valid_signup_creates_patient_account_without_logging_in(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        response = self.post_signup(
            self.valid_signup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(
            response.json(),
            {"detail": "Account created successfully. Please log in."},
        )

        user_model = get_user_model()
        self.assertEqual(user_model.objects.count(), 1)
        user = user_model.objects.get(email="john@example.com")
        self.assertEqual(user.first_name, "John")
        self.assertEqual(user.last_name, "Smith")
        self.assertTrue(user.is_active)
        self.assertFalse(user.is_staff)
        self.assertFalse(user.is_superuser)
        self.assertTrue(user.check_password("StrongPassword123!"))
        self.assertFalse(user.groups.exists())
        self.assertNotIn("_auth_user_id", self.client.session)
        self.assertNotIn("password", response.json())
        rate_limiter_class.return_value.record_attempt.assert_called_once_with("127.0.0.1")

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_signup_normalizes_email(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        data = self.valid_signup_data()
        data["email"] = "  JOHN@EXAMPLE.COM  "

        response = self.post_signup(data, csrf_token=self.csrf_token)

        self.assertEqual(response.status_code, 201)
        self.assertTrue(get_user_model().objects.filter(email="john@example.com").exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_duplicate_email_returns_conflict(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        get_user_model().objects.create_user(
            email="john@example.com",
            password="ExistingPassword123!",
        )

        response = self.post_signup(
            self.valid_signup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 409)
        self.assertEqual(
            response.json()["error"]["code"],
            "email_already_registered",
        )
        self.assertEqual(get_user_model().objects.count(), 1)

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_mismatched_password_confirmation_returns_validation_error(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        data = self.valid_signup_data()
        data["confirm_password"] = "DifferentPassword456!"

        response = self.post_signup(data, csrf_token=self.csrf_token)

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn(
            "confirm_password",
            response.json()["error"]["details"],
        )
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_invalid_email_returns_validation_error(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        data = self.valid_signup_data()
        data["email"] = "not-an-email"

        response = self.post_signup(data, csrf_token=self.csrf_token)

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn("email", response.json()["error"]["details"])
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_missing_required_field_returns_validation_error(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        data = self.valid_signup_data()
        data.pop("first_name")

        response = self.post_signup(data, csrf_token=self.csrf_token)

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn("first_name", response.json()["error"]["details"])
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_public_signup_cannot_assign_privileged_user_flags(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        data = self.valid_signup_data()
        data.update(
            {
                "is_staff": True,
                "is_superuser": True,
                "is_active": False,
                "groups": ["Administrators"],
            }
        )

        response = self.post_signup(data, csrf_token=self.csrf_token)

        self.assertEqual(response.status_code, 201)
        user = get_user_model().objects.get(email="john@example.com")
        self.assertTrue(user.is_active)
        self.assertFalse(user.is_staff)
        self.assertFalse(user.is_superuser)
        self.assertFalse(user.groups.exists())

    def test_missing_csrf_token_is_rejected(self):
        response = self.post_signup(self.valid_signup_data())

        self.assertEqual(response.status_code, 403)
        self.assertFalse(get_user_model().objects.exists())

    def test_invalid_csrf_token_is_rejected(self):
        response = self.post_signup(
            self.valid_signup_data(),
            csrf_token="invalid-csrf-token",
        )

        self.assertEqual(response.status_code, 403)
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_malformed_json_returns_invalid_json_error(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        response = self.client.post(
            "/signup/",
            data="{invalid-json",
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_json",
        )
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_non_object_json_returns_invalid_request_error(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        response = self.client.post(
            "/signup/",
            data=json.dumps(["john@example.com", "password"]),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_request",
        )
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_rate_limited_signup_returns_429_with_retry_after(
        self,
        rate_limiter_class,
    ):
        rate_limiter_class.return_value.is_limited.return_value = False
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.return_value = True
        rate_limiter.get_retry_after.return_value = 120

        response = self.post_signup(
            self.valid_signup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 429)
        self.assertEqual(
            response.json()["error"]["code"],
            "rate_limit_exceeded",
        )
        self.assertEqual(response["Retry-After"], "120")
        rate_limiter.record_attempt.assert_not_called()
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_rate_limit_backend_failure_returns_503(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        rate_limiter_class.return_value.is_limited.side_effect = RateLimitBackendUnavailable

        response = self.post_signup(
            self.valid_signup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 503)
        self.assertEqual(
            response.json()["error"]["code"],
            "rate_limit_unavailable",
        )
        self.assertFalse(get_user_model().objects.exists())

    @patch("apps.accounts.views.SignupRateLimiter")
    def test_get_method_is_not_allowed(self, rate_limiter_class):
        rate_limiter_class.return_value.is_limited.return_value = False
        response = self.client.get("/signup/")

        self.assertEqual(response.status_code, 405)
        self.assertFalse(get_user_model().objects.exists())


@override_settings(ROOT_URLCONF=__name__)
class CsrfTokenViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

    def test_get_returns_masked_csrf_token(self):
        response = self.client.get("/csrf/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            set(response.json().keys()),
            {"csrfToken"},
        )

        csrf_token = response.json()["csrfToken"]

        self.assertTrue(csrf_token)
        self.assertIsInstance(csrf_token, str)

    def test_get_sets_httponly_csrf_cookie(self):
        response = self.client.get("/csrf/")

        self.assertEqual(response.status_code, 200)
        self.assertIn(settings.CSRF_COOKIE_NAME, response.cookies)

        csrf_cookie = response.cookies[settings.CSRF_COOKIE_NAME]

        self.assertTrue(csrf_cookie.value)
        self.assertTrue(csrf_cookie["httponly"])
        self.assertEqual(csrf_cookie["samesite"], "Lax")

    def test_returned_token_differs_from_csrf_cookie_secret(self):
        response = self.client.get("/csrf/")

        csrf_token = response.json()["csrfToken"]
        csrf_cookie = response.cookies[settings.CSRF_COOKIE_NAME]

        self.assertNotEqual(csrf_token, csrf_cookie.value)

    def test_post_method_is_not_allowed(self):
        client = Client()

        response = client.post("/csrf/")

        self.assertEqual(response.status_code, 405)


@override_settings(ROOT_URLCONF=__name__)
class LoginViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

        self.user = get_user_model().objects.create_user(
            email="doctor@hospital.com",
            password="ValidPassword123!",
            first_name="Hospital",
            last_name="Doctor",
        )

        csrf_response = self.client.get("/csrf/")
        self.csrf_token = csrf_response.json()["csrfToken"]

    def post_login(self, data, csrf_token=None):
        headers = {}

        if csrf_token is not None:
            headers["HTTP_X_CSRFTOKEN"] = csrf_token

        return self.client.post(
            "/login/",
            data=json.dumps(data),
            content_type="application/json",
            **headers,
        )

    def valid_login_data(self):
        return {
            "email": "doctor@hospital.com",
            "password": "ValidPassword123!",
        }

    def assert_rate_limit_unavailable(self, response):
        self.assertEqual(response.status_code, 503)

        self.assertEqual(
            response.json(),
            {
                "error": {
                    "code": "rate_limit_unavailable",
                    "message": ("Login is temporarily unavailable. Please try again later."),
                },
            },
        )

    def test_valid_credentials_create_session_and_return_user(self):
        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "ValidPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)

        response_data = response.json()

        self.assertIn("user", response_data)
        self.assertIn("csrfToken", response_data)

        self.assertEqual(
            response_data["user"],
            {
                "id": self.user.pk,
                "email": "doctor@hospital.com",
                "first_name": "Hospital",
                "last_name": "Doctor",
                "is_active": True,
                "is_staff": False,
                "is_superuser": False,
                "groups": [],
                "permissions": [],
            },
        )

        self.assertTrue(response_data["csrfToken"])

        self.assertIn(
            settings.SESSION_COOKIE_NAME,
            response.cookies,
        )

        self.assertEqual(
            self.client.session["_auth_user_id"],
            str(self.user.pk),
        )

        self.assertNotIn("password", response_data["user"])

    def test_invalid_password_returns_generic_error(self):
        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "WrongPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 401)

        self.assertEqual(
            response.json(),
            {
                "error": {
                    "code": "authentication_failed",
                    "message": "Invalid email or password.",
                },
            },
        )

    def test_unknown_email_returns_generic_error(self):
        response = self.post_login(
            {
                "email": "unknown@hospital.com",
                "password": "ValidPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 401)

        self.assertEqual(
            response.json()["error"]["message"],
            "Invalid email or password.",
        )

    def test_inactive_user_cannot_log_in(self):
        self.user.is_active = False
        self.user.save(update_fields=["is_active"])

        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "ValidPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 401)

        self.assertEqual(
            response.json()["error"]["message"],
            "Invalid email or password.",
        )

        self.assertNotIn("_auth_user_id", self.client.session)

    def test_missing_credentials_return_validation_error(self):
        response = self.post_login(
            {
                "email": "doctor@hospital.com",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )

        self.assertIn(
            "password",
            response.json()["error"]["details"],
        )

    def test_invalid_email_returns_validation_error(self):
        response = self.post_login(
            {
                "email": "not-an-email",
                "password": "ValidPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )

        self.assertIn(
            "email",
            response.json()["error"]["details"],
        )

    def test_malformed_json_returns_invalid_json_error(self):
        response = self.client.post(
            "/login/",
            data="{invalid-json",
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_json",
        )

    def test_non_object_json_returns_invalid_request_error(self):
        response = self.client.post(
            "/login/",
            data=json.dumps(["doctor@hospital.com", "password"]),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_request",
        )

    def test_missing_csrf_token_is_rejected(self):
        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "ValidPassword123!",
            },
        )

        self.assertEqual(response.status_code, 403)

        self.assertNotIn("_auth_user_id", self.client.session)

    def test_invalid_csrf_token_is_rejected(self):
        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "ValidPassword123!",
            },
            csrf_token="invalid-csrf-token",
        )

        self.assertEqual(response.status_code, 403)

        self.assertNotIn("_auth_user_id", self.client.session)

    @patch("apps.accounts.views.LoginRateLimiter")
    def test_rate_limited_login_returns_429_with_retry_after(
        self,
        rate_limiter_class,
    ):
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.return_value = True
        rate_limiter.get_retry_after.return_value = 120

        response = self.post_login(
            self.valid_login_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 429)

        self.assertEqual(
            response.json()["error"]["code"],
            "rate_limit_exceeded",
        )

        self.assertEqual(response["Retry-After"], "120")

        rate_limiter.get_retry_after.assert_called_once_with(
            "doctor@hospital.com",
            "127.0.0.1",
        )

        rate_limiter.record_failure.assert_not_called()

        self.assertNotIn("_auth_user_id", self.client.session)

    @patch("apps.accounts.views.LoginRateLimiter")
    def test_cache_failure_during_limit_check_returns_503(
        self,
        rate_limiter_class,
    ):
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.side_effect = RateLimitBackendUnavailable

        response = self.post_login(
            self.valid_login_data(),
            csrf_token=self.csrf_token,
        )

        self.assert_rate_limit_unavailable(response)

        self.assertNotIn("_auth_user_id", self.client.session)

    @patch("apps.accounts.views.LoginRateLimiter")
    def test_cache_failure_during_retry_calculation_returns_503(
        self,
        rate_limiter_class,
    ):
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.return_value = True
        rate_limiter.get_retry_after.side_effect = RateLimitBackendUnavailable

        response = self.post_login(
            self.valid_login_data(),
            csrf_token=self.csrf_token,
        )

        self.assert_rate_limit_unavailable(response)

        self.assertNotIn("_auth_user_id", self.client.session)

    @patch("apps.accounts.views.LoginRateLimiter")
    def test_cache_failure_recording_failed_login_returns_503(
        self,
        rate_limiter_class,
    ):
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.return_value = False
        rate_limiter.record_failure.side_effect = RateLimitBackendUnavailable

        response = self.post_login(
            {
                "email": "doctor@hospital.com",
                "password": "WrongPassword123!",
            },
            csrf_token=self.csrf_token,
        )

        self.assert_rate_limit_unavailable(response)

        rate_limiter.record_failure.assert_called_once_with(
            "doctor@hospital.com",
            "127.0.0.1",
        )

        self.assertNotIn("_auth_user_id", self.client.session)

    @patch("apps.accounts.views.LoginRateLimiter")
    def test_cache_failure_resetting_counter_invalidates_new_session(
        self,
        rate_limiter_class,
    ):
        rate_limiter = rate_limiter_class.return_value
        rate_limiter.is_limited.return_value = False
        rate_limiter.reset.side_effect = RateLimitBackendUnavailable

        response = self.post_login(
            self.valid_login_data(),
            csrf_token=self.csrf_token,
        )

        self.assert_rate_limit_unavailable(response)

        rate_limiter.reset.assert_called_once_with(
            "doctor@hospital.com",
            "127.0.0.1",
        )

        self.assertNotIn("_auth_user_id", self.client.session)

        current_user_response = self.client.get("/me/")

        self.assertEqual(current_user_response.status_code, 401)

    def test_get_method_is_not_allowed(self):
        response = self.client.get("/login/")

        self.assertEqual(response.status_code, 405)


@override_settings(ROOT_URLCONF=__name__)
class LogoutViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

        self.user = get_user_model().objects.create_user(
            email="doctor@hospital.com",
            password="ValidPassword123!",
        )

        csrf_response = self.client.get("/csrf/")
        self.csrf_token = csrf_response.json()["csrfToken"]

    def post_logout(self, csrf_token=None):
        headers = {}

        if csrf_token is not None:
            headers["HTTP_X_CSRFTOKEN"] = csrf_token

        return self.client.post(
            "/logout/",
            **headers,
        )

    def test_authenticated_user_can_log_out(self):
        self.client.force_login(self.user)

        response = self.post_logout(
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {
                "detail": "Successfully logged out.",
            },
        )

    def test_logout_invalidates_authenticated_session(self):
        self.client.force_login(self.user)

        self.assertEqual(
            self.client.session["_auth_user_id"],
            str(self.user.pk),
        )

        response = self.post_logout(
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)
        self.assertNotIn("_auth_user_id", self.client.session)

        current_user_response = self.client.get("/me/")

        self.assertEqual(current_user_response.status_code, 401)

    def test_anonymous_user_can_log_out(self):
        response = self.post_logout(
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {
                "detail": "Successfully logged out.",
            },
        )

        self.assertNotIn("_auth_user_id", self.client.session)

    def test_missing_csrf_token_is_rejected(self):
        client = Client(enforce_csrf_checks=True)

        response = client.post("/logout/")

        self.assertEqual(response.status_code, 403)

    def test_invalid_csrf_token_is_rejected(self):
        response = self.post_logout(
            csrf_token="invalid-csrf-token",
        )

        self.assertEqual(response.status_code, 403)

    def test_logout_response_does_not_expose_session_credentials(self):
        self.client.force_login(self.user)

        response = self.post_logout(
            csrf_token=self.csrf_token,
        )

        response_data = response.json()

        self.assertNotIn("sessionid", response_data)
        self.assertNotIn("session_key", response_data)
        self.assertNotIn("_auth_user_id", response_data)
        self.assertNotIn("password", response_data)

    def test_get_method_is_not_allowed(self):
        response = self.client.get("/logout/")

        self.assertEqual(response.status_code, 405)


@override_settings(ROOT_URLCONF=__name__)
class ChangePasswordViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

        self.user = get_user_model().objects.create_user(
            email="doctor@hospital.com",
            password="ValidPassword123!",
            first_name="Hospital",
            last_name="Doctor",
        )

        csrf_response = self.client.get("/csrf/")
        self.csrf_token = csrf_response.json()["csrfToken"]

        self.client.force_login(self.user)

    def post_change_password(self, data, csrf_token=None):
        headers = {}

        if csrf_token is not None:
            headers["HTTP_X_CSRFTOKEN"] = csrf_token

        return self.client.post(
            "/change-password/",
            data=json.dumps(data),
            content_type="application/json",
            **headers,
        )

    def valid_password_data(self):
        return {
            "current_password": "ValidPassword123!",
            "new_password": "AnotherValidPassword456!",
            "confirm_password": "AnotherValidPassword456!",
        }

    def test_authenticated_user_can_change_password(self):
        response = self.post_change_password(
            self.valid_password_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json(),
            {
                "detail": ("Password changed successfully. Please log in again."),
            },
        )

        self.user.refresh_from_db()

        self.assertTrue(
            self.user.check_password("AnotherValidPassword456!"),
        )

        self.assertFalse(
            self.user.check_password("ValidPassword123!"),
        )

    def test_password_change_invalidates_current_session(self):
        response = self.post_change_password(
            self.valid_password_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)
        self.assertNotIn("_auth_user_id", self.client.session)

        current_user_response = self.client.get("/me/")

        self.assertEqual(current_user_response.status_code, 401)

    def test_password_change_invalidates_other_sessions(self):
        second_client = Client()

        second_client.force_login(self.user)

        self.assertEqual(
            second_client.get("/me/").status_code,
            200,
        )

        response = self.post_change_password(
            self.valid_password_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 200)

        second_client_response = second_client.get("/me/")

        self.assertEqual(second_client_response.status_code, 401)

    def test_incorrect_current_password_returns_error(self):
        data = self.valid_password_data()
        data["current_password"] = "IncorrectPassword123!"

        response = self.post_change_password(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_current_password",
        )

        self.assertIn(
            "current_password",
            response.json()["error"]["details"],
        )

        self.assertTrue(
            self.user.check_password("ValidPassword123!"),
        )

    def test_mismatched_password_confirmation_returns_validation_error(self):
        data = self.valid_password_data()
        data["confirm_password"] = "DifferentPassword456!"

        response = self.post_change_password(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )

        self.assertIn(
            "confirm_password",
            response.json()["error"]["details"],
        )

    def test_same_password_returns_validation_error(self):
        data = self.valid_password_data()
        data["new_password"] = "ValidPassword123!"
        data["confirm_password"] = "ValidPassword123!"

        response = self.post_change_password(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )

        self.assertIn(
            "new_password",
            response.json()["error"]["details"],
        )

    def test_unauthenticated_user_receives_authentication_error(self):
        self.client.logout()

        csrf_response = self.client.get("/csrf/")
        csrf_token = csrf_response.json()["csrfToken"]

        response = self.post_change_password(
            self.valid_password_data(),
            csrf_token=csrf_token,
        )

        self.assertEqual(response.status_code, 401)

        self.assertEqual(
            response.json()["error"]["code"],
            "authentication_required",
        )

    def test_missing_csrf_token_is_rejected(self):
        response = self.post_change_password(
            self.valid_password_data(),
        )

        self.assertEqual(response.status_code, 403)

    def test_invalid_csrf_token_is_rejected(self):
        response = self.post_change_password(
            self.valid_password_data(),
            csrf_token="invalid-csrf-token",
        )

        self.assertEqual(response.status_code, 403)

    def test_malformed_json_returns_invalid_json_error(self):
        response = self.client.post(
            "/change-password/",
            data="{invalid-json",
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_json",
        )

    def test_non_object_json_returns_invalid_request_error(self):
        response = self.client.post(
            "/change-password/",
            data=json.dumps(["old-password", "new-password"]),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)

        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_request",
        )

    def test_get_method_is_not_allowed(self):
        response = self.client.get("/change-password/")

        self.assertEqual(response.status_code, 405)


@override_settings(ROOT_URLCONF=__name__)
class CurrentUserViewTests(TestCase):
    def setUp(self):
        self.client = Client()

        self.user = get_user_model().objects.create_user(
            email="doctor@hospital.com",
            password="ValidPassword123!",
            first_name="Hospital",
            last_name="Doctor",
        )

    def test_authenticated_user_receives_current_user_data(self):
        self.client.force_login(self.user)

        response = self.client.get("/me/")

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json(),
            {
                "user": {
                    "id": self.user.pk,
                    "email": "doctor@hospital.com",
                    "first_name": "Hospital",
                    "last_name": "Doctor",
                    "is_active": True,
                    "is_staff": False,
                    "is_superuser": False,
                    "groups": [],
                    "permissions": [],
                },
            },
        )

    def test_anonymous_user_receives_authentication_error(self):
        response = self.client.get("/me/")

        self.assertEqual(response.status_code, 401)

        self.assertEqual(
            response.json(),
            {
                "error": {
                    "code": "authentication_required",
                    "message": "Authentication is required.",
                },
            },
        )

    def test_response_does_not_expose_password_or_session_credentials(self):
        self.client.force_login(self.user)

        response = self.client.get("/me/")

        response_data = response.json()

        self.assertNotIn("password", response_data["user"])
        self.assertNotIn("sessionid", response_data)
        self.assertNotIn("session_key", response_data)
        self.assertNotIn("_auth_user_id", response_data)

    def test_post_method_is_not_allowed(self):
        self.client.force_login(self.user)

        response = self.client.post("/me/")

        self.assertEqual(response.status_code, 405)


@override_settings(
    ROOT_URLCONF=__name__,
    HMS_BOOTSTRAP_SECRET="test-installation-secret",
)
class InitialSetupViewTests(TestCase):
    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

        csrf_response = self.client.get("/csrf/")
        self.csrf_token = csrf_response.json()["csrfToken"]

    @staticmethod
    def valid_setup_data():
        return {
            "first_name": "Initial",
            "last_name": "Administrator",
            "email": "admin@example.com",
            "password": "StrongAdminPassword123!",
            "confirm_password": "StrongAdminPassword123!",
            "bootstrap_secret": "test-installation-secret",
        }

    def post_initial_setup(self, data, csrf_token=None):
        headers = {}

        if csrf_token is not None:
            headers["HTTP_X_CSRFTOKEN"] = csrf_token

        return self.client.post(
            "/initial-setup/",
            data=json.dumps(data),
            content_type="application/json",
            **headers,
        )

    def test_get_reports_initial_setup_is_available_without_users(self):
        response = self.client.get("/initial-setup/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"available": True})

    def test_get_reports_initial_setup_unavailable_when_user_exists(self):
        get_user_model().objects.create_user(
            email="existing@hospital.com",
            password="ExistingPassword123!",
        )

        response = self.client.get("/initial-setup/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"available": False})

    def test_valid_initial_setup_creates_first_superuser(self):
        response = self.post_initial_setup(
            self.valid_setup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 201)
        self.assertIn("detail", response.json())

        user_model = get_user_model()
        self.assertEqual(user_model.objects.count(), 1)

        user = user_model.objects.get(email="admin@example.com")
        self.assertEqual(user.first_name, "Initial")
        self.assertEqual(user.last_name, "Administrator")
        self.assertTrue(user.is_active)
        self.assertTrue(user.is_staff)
        self.assertTrue(user.is_superuser)
        self.assertTrue(user.check_password("StrongAdminPassword123!"))

        self.assertNotIn("password", response.json())

    def test_initial_setup_normalizes_email(self):
        data = self.valid_setup_data()
        data["email"] = "  ADMIN@EXAMPLE.COM  "

        response = self.post_initial_setup(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 201)
        self.assertTrue(get_user_model().objects.filter(email="admin@example.com").exists())

    def test_second_initial_setup_attempt_returns_conflict(self):
        get_user_model().objects.create_user(
            email="existing@hospital.com",
            password="ExistingPassword123!",
        )

        response = self.post_initial_setup(
            self.valid_setup_data(),
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 409)
        self.assertEqual(
            response.json()["error"]["code"],
            "initial_setup_completed",
        )
        self.assertEqual(get_user_model().objects.count(), 1)

    def test_mismatched_password_confirmation_returns_validation_error(self):
        data = self.valid_setup_data()
        data["confirm_password"] = "DifferentPassword456!"

        response = self.post_initial_setup(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn(
            "confirm_password",
            response.json()["error"]["details"],
        )
        self.assertFalse(get_user_model().objects.exists())

    def test_missing_required_field_returns_validation_error(self):
        data = self.valid_setup_data()
        data.pop("first_name")

        response = self.post_initial_setup(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn("first_name", response.json()["error"]["details"])
        self.assertFalse(get_user_model().objects.exists())

    def test_invalid_email_returns_validation_error(self):
        data = self.valid_setup_data()
        data["email"] = "not-an-email"

        response = self.post_initial_setup(
            data,
            csrf_token=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "validation_error",
        )
        self.assertIn("email", response.json()["error"]["details"])
        self.assertFalse(get_user_model().objects.exists())

    def test_missing_csrf_token_is_rejected(self):
        response = self.post_initial_setup(self.valid_setup_data())

        self.assertEqual(response.status_code, 403)
        self.assertFalse(get_user_model().objects.exists())

    def test_invalid_csrf_token_is_rejected(self):
        response = self.post_initial_setup(
            self.valid_setup_data(),
            csrf_token="invalid-csrf-token",
        )

        self.assertEqual(response.status_code, 403)
        self.assertFalse(get_user_model().objects.exists())

    def test_malformed_json_returns_invalid_json_error(self):
        response = self.client.post(
            "/initial-setup/",
            data="{invalid-json",
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_json",
        )
        self.assertFalse(get_user_model().objects.exists())

    def test_non_object_json_returns_invalid_request_error(self):
        response = self.client.post(
            "/initial-setup/",
            data=json.dumps(["admin@example.com", "password"]),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["error"]["code"],
            "invalid_request",
        )
        self.assertFalse(get_user_model().objects.exists())

    def test_unsupported_method_returns_405_with_valid_csrf_token(self):
        response = self.client.put(
            "/initial-setup/",
            data=json.dumps(self.valid_setup_data()),
            content_type="application/json",
            HTTP_X_CSRFTOKEN=self.csrf_token,
        )

        self.assertEqual(response.status_code, 405)
        self.assertFalse(get_user_model().objects.exists())
