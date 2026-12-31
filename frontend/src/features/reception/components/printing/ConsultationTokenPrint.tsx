import type { ConsultationToken } from "../../types/token.types";
import { PrintHeader } from "./PrintHeader";
import { PrintFooter } from "./PrintFooter";

export function ConsultationTokenPrint({ token }: { token: ConsultationToken }) {
  return <article className="consultation-token-print mx-auto w-full max-w-sm space-y-4 bg-white p-5 text-black">
    <PrintHeader />
    <div className="text-center"><p className="text-xs uppercase tracking-widest">Consultation token</p><p className="text-5xl font-black">{token.token_number}</p></div>
    <div className="space-y-1 text-sm">
      <p><strong>Patient:</strong> {token.patient_name}</p><p><strong>MRN:</strong> {token.mrn}</p>
      <p><strong>Doctor:</strong> {token.doctor_name}</p><p><strong>Department:</strong> {token.department_name}</p>
      <p><strong>Date:</strong> {token.appointment_date}</p><p><strong>Time:</strong> {token.appointment_time}</p>
    </div>
    <PrintFooter note="Please arrive at the consultation area when your token is called." />
  </article>;
}
