from django.test import SimpleTestCase
from apps.reception.services import issue_consultation_token, check_in_patient, record_token_reprint

class ReceptionServiceTests(SimpleTestCase):
    def test_services_are_defined(self):
        self.assertTrue(issue_consultation_token and check_in_patient and record_token_reprint)
