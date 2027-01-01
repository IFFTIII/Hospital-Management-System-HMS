export interface ConsultationFormValues {
  clinical_notes: string;
  diagnosis: string;
  prescription: string;
  lab_orders: string;
}

export function validateConsultation(values: ConsultationFormValues) {
  const errors: Partial<Record<keyof ConsultationFormValues, string>> = {};

  if (!values.clinical_notes.trim()) {
    errors.clinical_notes = "Clinical notes are required.";
  }

  if (!values.diagnosis.trim()) {
    errors.diagnosis = "Diagnosis is required.";
  }

  return errors;
}