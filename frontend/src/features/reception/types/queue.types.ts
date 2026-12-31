export type QueueStatus = "waiting" | "called" | "in_consultation" | "completed" | "skipped";

export interface QueueEntry {
  id: string;
  token_number: string;
  patient_name: string;
  mrn: string;
  doctor_name: string;
  department_name: string;
  status: QueueStatus;
  appointment_id: string;
}
