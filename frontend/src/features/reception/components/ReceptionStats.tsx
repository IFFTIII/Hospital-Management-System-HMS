import type { ReceptionSummary } from "../types/reception.types";

export function ReceptionStats({ summary }: { summary: ReceptionSummary | null }) {
  const cards = [
    ["Appointments today", summary?.appointments_today],
    ["Checked in", summary?.checked_in],
    ["Waiting", summary?.waiting],
    ["Payment pending", summary?.payment_pending],
  ] as const;
  return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label, value]) =>
    <div key={label} className="rounded-2xl border border-(--border) bg-(--surface) p-5">
      <p className="text-sm text-(--muted)">{label}</p><p className="mt-2 text-3xl font-bold text-(--foreground)">{value ?? "—"}</p>
    </div>)}</div>;
}
