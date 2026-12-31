import type { QueueEntry } from "../../types/queue.types";
import { QueueStatusBadge } from "./QueueStatusBadge";

export function QueuePatientCard({ entry }: { entry: QueueEntry }) {
  return <article className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--border) bg-(--surface) p-4">
    <div><p className="font-semibold">{entry.patient_name}</p><p className="text-sm text-(--muted)">{entry.mrn} · {entry.doctor_name} · {entry.department_name}</p></div>
    <div className="flex items-center gap-3"><span className="text-lg font-bold">{entry.token_number}</span><QueueStatusBadge status={entry.status} /></div>
  </article>;
}
