import type { Appointment } from "../types/appointment.types";
import { AppointmentCard } from "./AppointmentCard";

export function AppointmentList({ appointments, isLoading = false }: { appointments: Appointment[]; isLoading?: boolean }) {
  if (isLoading) return <p className="py-10 text-center text-sm text-(--muted)">Loading appointments…</p>;
  if (!appointments.length) return <div className="rounded-xl border border-dashed border-(--border) p-10 text-center text-sm text-(--muted)">No appointments found.</div>;
  return <div className="grid gap-3">{appointments.map((item) => <AppointmentCard key={item.id} appointment={item} />)}</div>;
}
