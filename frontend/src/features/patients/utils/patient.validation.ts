import type {
  PatientRegistrationData,
} from "../types/patient.types";

export type PatientRegistrationErrors = Partial<
  Record<keyof PatientRegistrationData, string>
>;

export function validatePatientRegistration(
  data: PatientRegistrationData,
): PatientRegistrationErrors {
  const errors: PatientRegistrationErrors = {};

  if (!data.first_name.trim()) {
    errors.first_name = "First name is required.";
  }

  if (!data.last_name.trim()) {
    errors.last_name = "Last name is required.";
  }

  if (!data.date_of_birth) {
    errors.date_of_birth = "Date of birth is required.";
  } else if (new Date(data.date_of_birth) > new Date()) {
    errors.date_of_birth = "Date of birth cannot be in the future.";
  }

  if (!data.gender) {
    errors.gender = "Please select gender.";
  }

  if (!data.phone.trim()) {
    errors.phone = "Phone number is required.";
  }

  if (
    data.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
  ) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.address.trim()) {
    errors.address = "Address is required.";
  }

  if (!data.emergency_contact_name.trim()) {
    errors.emergency_contact_name =
      "Emergency contact name is required.";
  }

  if (!data.emergency_contact_phone.trim()) {
    errors.emergency_contact_phone =
      "Emergency contact phone is required.";
  }

  return errors;
}