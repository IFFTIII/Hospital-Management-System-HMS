import type { DoctorStatsSummary } from "../types/doctor.types";

export function DoctorStats({
  summary,
}: {
  summary: DoctorStatsSummary;
}) {
  const stats = [
    ["Today's appointments", summary.appointments_today],
    ["Waiting patients", summary.waiting_patients],
    ["Completed consultations", summary.completed_consultations],
    ["Pending lab orders", summary.pending_lab_orders],
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(([label, value]) => (
        <div
          key={String(label)}
          className="rounded-2xl border border-(--border) bg-(--surface) p-5"
        >
          <p className="text-sm text-(--muted-foreground)">{label}</p>

          <p className="mt-3 text-2xl font-bold text-(--foreground)">
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}