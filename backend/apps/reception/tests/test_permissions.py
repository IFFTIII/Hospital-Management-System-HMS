from django.test import SimpleTestCase
from apps.reception.permissions import IsAuthenticatedReceptionStaff

class ReceptionPermissionTests(SimpleTestCase):
    def test_permission_class_is_defined(self):
        self.assertTrue(IsAuthenticatedReceptionStaff)
