import type { ConsultationToken } from "../../types/token.types";

export function TokenDetails({ token }: { token: ConsultationToken }) {
  return <div className="space-y-1 text-sm">
    <p><strong>Token:</strong> {token.token_number}</p><p><strong>Patient:</strong> {token.patient_name}</p>
    <p><strong>MRN:</strong> {token.mrn}</p><p><strong>Doctor:</strong> {token.doctor_name}</p>
    <p><strong>Department:</strong> {token.department_name}</p><p><strong>Appointment:</strong> {token.appointment_date} · {token.appointment_time}</p>
    <p><strong>Payment:</strong> {token.payment_status}</p>
  </div>;
}
