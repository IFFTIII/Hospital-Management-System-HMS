from django.test import SimpleTestCase
from apps.reception.constants import QueueStatus

class QueueTests(SimpleTestCase):
    def test_waiting_status_exists(self):
        self.assertEqual(QueueStatus.WAITING, "waiting")
