import type { CreateAppointmentInput } from "../types/appointment.types";

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CreateAppointmentInput, string>>;
}

export function validateAppointmentInput(
  value: CreateAppointmentInput,
): ValidationResult {
  const errors: ValidationResult["errors"] = {};
  if (!value.patient_id) errors.patient_id = "Select a patient.";
  if (!value.doctor_id) errors.doctor_id = "Select a doctor.";
  if (!value.department_id) errors.department_id = "Select a department.";
  if (!value.appointment_date) errors.appointment_date = "Choose an appointment date.";
  if (!value.appointment_time) errors.appointment_time = "Choose an appointment time.";
  return { valid: Object.keys(errors).length === 0, errors };
}
