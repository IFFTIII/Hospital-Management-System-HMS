export interface ConsultationLetterheadData {
  hospitalName?: string;
  patientName: string;
  mrn: string;
  age?: string;
  gender?: string;
  doctorName: string;
  departmentName: string;
  date: string;
  diagnosis?: string;
  prescription?: string;
  instructions?: string;
}

import { PrintHeader } from "./PrintHeader";
import { PrintFooter } from "./PrintFooter";

export function ConsultationLetterhead({ data }: { data: ConsultationLetterheadData }) {
  return <article className="consultation-letterhead-print mx-auto min-h-[11in] w-full max-w-[8.5in] bg-white p-10 text-black">
    <PrintHeader hospitalName={data.hospitalName} />
    <h2 className="my-6 text-center text-lg font-bold">Consultation Record</h2>
    <div className="grid grid-cols-2 gap-3 border border-black p-4 text-sm">
      <p><strong>Patient:</strong> {data.patientName}</p><p><strong>MRN:</strong> {data.mrn}</p>
      <p><strong>Age:</strong> {data.age || "—"}</p><p><strong>Gender:</strong> {data.gender || "—"}</p>
      <p><strong>Doctor:</strong> {data.doctorName}</p><p><strong>Department:</strong> {data.departmentName}</p>
      <p className="col-span-2"><strong>Date:</strong> {data.date}</p>
    </div>
    <section className="mt-8 space-y-5 text-sm"><div><h3 className="font-bold">Diagnosis</h3><p className="mt-2 min-h-16 whitespace-pre-wrap">{data.diagnosis || " "}</p></div>
      <div><h3 className="font-bold">Prescription</h3><p className="mt-2 min-h-32 whitespace-pre-wrap">{data.prescription || " "}</p></div>
      <div><h3 className="font-bold">Instructions</h3><p className="mt-2 min-h-24 whitespace-pre-wrap">{data.instructions || " "}</p></div></section>
    <div className="mt-20 flex justify-end"><div className="w-56 border-t border-black pt-2 text-center text-xs">Doctor's signature / verification</div></div>
    <PrintFooter note="Confidential patient information — handle securely." />
  </article>;
}
