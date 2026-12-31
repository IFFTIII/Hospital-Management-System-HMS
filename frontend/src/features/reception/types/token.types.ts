export interface ConsultationToken {
  id: string;
  token_number: string;
  patient_name: string;
  mrn: string;
  doctor_name: string;
  department_name: string;
  appointment_date: string;
  appointment_time: string;
  payment_status: "pending" | "paid";
  issued_at?: string;
}
