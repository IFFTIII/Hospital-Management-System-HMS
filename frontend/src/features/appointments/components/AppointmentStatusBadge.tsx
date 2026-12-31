import type { AppointmentStatus } from "../types/appointment.types";

const labels: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  checked_in: "Checked in",
  in_consultation: "In consultation",
  completed: "Completed",
  cancelled: "Cancelled",
  no_show: "No show",
};

export function AppointmentStatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span className="inline-flex rounded-full border border-(--border) bg-(--surface-secondary) px-2.5 py-1 text-xs font-medium text-(--foreground)">
      {labels[status]}
    </span>
  );
}
