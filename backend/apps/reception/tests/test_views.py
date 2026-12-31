from django.test import SimpleTestCase
from apps.reception.views import ReceptionSummaryView, WaitingQueueView, ConsultationTokenListView

class ReceptionViewTests(SimpleTestCase):
    def test_views_are_defined(self):
        self.assertTrue(ReceptionSummaryView and WaitingQueueView and ConsultationTokenListView)
