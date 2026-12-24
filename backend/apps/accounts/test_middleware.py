from types import SimpleNamespace
from unittest.mock import Mock

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.sessions.models import Session
from django.http import HttpResponse, JsonResponse
from django.test import Client, SimpleTestCase, TestCase, override_settings
from django.urls import path
from django.utils import timezone

from .middleware import SessionActivityMiddleware


def session_status_view(request):
    """Return whether the current request has an authenticated user."""

    return JsonResponse(
        {"authenticated": request.user.is_authenticated},
    )


urlpatterns = [
    path(
        "session-status/",
        session_status_view,
        name="session-status",
    ),
]


class SessionActivityMiddlewareTests(SimpleTestCase):
    def setUp(self):
        self.response = HttpResponse("OK")
        self.get_response = Mock(return_value=self.response)
        self.middleware = SessionActivityMiddleware(
            self.get_response,
        )

    def test_authenticated_session_expiry_is_refreshed(self):
        session = Mock(
            session_key="test-session-key",
            modified=False,
        )
        request = SimpleNamespace(
            user=SimpleNamespace(is_authenticated=True),
            session=session,
        )

        response = self.middleware(request)

        session.set_expiry.assert_called_once_with(
            settings.SESSION_COOKIE_AGE,
        )
        self.assertTrue(session.modified)
        self.assertIs(response, self.response)
        self.get_response.assert_called_once_with(request)

    def test_anonymous_session_expiry_is_not_refreshed(self):
        session = Mock(
            session_key="test-session-key",
            modified=False,
        )
        request = SimpleNamespace(
            user=SimpleNamespace(is_authenticated=False),
            session=session,
        )

        self.middleware(request)

        session.set_expiry.assert_not_called()
        self.assertFalse(session.modified)

    def test_authenticated_request_without_session_key_is_not_refreshed(self):
        session = Mock(
            session_key=None,
            modified=False,
        )
        request = SimpleNamespace(
            user=SimpleNamespace(is_authenticated=True),
            session=session,
        )

        self.middleware(request)

        session.set_expiry.assert_not_called()
        self.assertFalse(session.modified)


@override_settings(ROOT_URLCONF=__name__)
class SessionActivityMiddlewareIntegrationTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            email="session-test@hospital.com",
            password="Strong-Test-Password-2026!",
        )
        self.client = Client()

    def test_authenticated_request_persists_refreshed_session_expiry(self):
        self.client.force_login(self.user)

        session_key = self.client.session.session_key
        self.assertIsNotNone(session_key)

        response = self.client.get("/session-status/")

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["authenticated"])

        stored_session = Session.objects.get(
            session_key=session_key,
        )

        remaining_seconds = (stored_session.expire_date - timezone.now()).total_seconds()

        self.assertAlmostEqual(
            remaining_seconds,
            settings.SESSION_COOKIE_AGE,
            delta=5,
        )

    def test_anonymous_request_does_not_create_a_session(self):
        response = self.client.get("/session-status/")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["authenticated"])
        self.assertEqual(Session.objects.count(), 0)

    def test_expired_session_does_not_authenticate_user(self):
        self.client.force_login(self.user)

        session = self.client.session
        session_key = session.session_key

        session.set_expiry(-1)
        session.save()

        self.assertTrue(
            Session.objects.filter(
                session_key=session_key,
            ).exists()
        )

        response = self.client.get("/session-status/")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["authenticated"])
