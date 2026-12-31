export interface InvoiceFormValues {
  patient_id: string;
  type: "consultation" | "laboratory";
  appointment_id?: string;
  notes?: string;
}
export function validateInvoice(values: InvoiceFormValues): string[] {
  const errors: string[] = [];
  if (!values.patient_id.trim()) errors.push("Select a patient.");
  if (!values.type) errors.push("Select an invoice type.");
  return errors;
}
