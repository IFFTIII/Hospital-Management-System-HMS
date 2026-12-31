from django.test import SimpleTestCase
from apps.reception.models import ConsultationToken

class TokenTests(SimpleTestCase):
    def test_token_model_is_defined(self):
        self.assertTrue(ConsultationToken)
