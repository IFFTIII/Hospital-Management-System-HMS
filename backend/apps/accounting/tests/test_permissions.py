
from django.contrib.auth.models import AnonymousUser
from django.test import TestCase
from rest_framework.test import APIRequestFactory

from ..permissions import AccountingPermission


class AccountingPermissionTests(TestCase):

    def test_anonymous_user_denied(self):
        request = APIRequestFactory().get("/")
        request.user = AnonymousUser()

        from rest_framework.views import APIView

        view = APIView()

        self.assertFalse(
            AccountingPermission().has_permission(request, view)
        )
