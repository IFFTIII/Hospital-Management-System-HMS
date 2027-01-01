import type { JournalStatus } from "../../types/accounting.types";
export function JournalStatusBadge({ status }: { status: JournalStatus }) {
  const styles: Record<JournalStatus,string> = { draft: "bg-amber-500/10 text-amber-700", posted: "bg-emerald-500/10 text-emerald-700", reversed: "bg-slate-500/10 text-slate-600" };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}>{status}</span>;
}
