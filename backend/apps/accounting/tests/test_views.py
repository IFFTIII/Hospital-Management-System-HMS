from django.test import TestCase
from rest_framework.test import APIClient
from .factories import make_user


class AccountingViewTests(TestCase):
    def test_dashboard_requires_authentication(self):
        response = APIClient().get("/api/v1/accounting/dashboard/")
        self.assertEqual(response.status_code, 403)
