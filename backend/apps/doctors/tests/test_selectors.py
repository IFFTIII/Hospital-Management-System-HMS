from django.test import SimpleTestCase

from apps.doctors.selectors import (
    get_active_doctors,
    get_doctor_profile,
    get_doctor_profile_by_id,
)


class DoctorSelectorTests(SimpleTestCase):
    def test_selector_functions_are_available(self):
        self.assertTrue(callable(get_doctor_profile))
        self.assertTrue(callable(get_doctor_profile_by_id))
        self.assertTrue(callable(get_active_doctors))