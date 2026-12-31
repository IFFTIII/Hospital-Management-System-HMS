import type { Appointment } from "../types/appointment.types";

export function AppointmentCalendar({ appointments }: { appointments: Appointment[] }) {
  const grouped = appointments.reduce<Record<string, number>>((acc, item) => {
    acc[item.appointment_date] = (acc[item.appointment_date] ?? 0) + 1;
    return acc;
  }, {});
  const days = Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b));
  return (
    <section className="rounded-2xl border border-(--border) bg-(--surface) p-5">
      <h2 className="font-semibold text-(--foreground)">Appointment dates</h2>
      {!days.length ? <p className="mt-3 text-sm text-(--muted)">No scheduled dates to display.</p> :
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{days.map(([date, count]) =>
          <div key={date} className="rounded-xl bg-(--surface-secondary) p-3"><p className="text-sm font-medium">{date}</p><p className="mt-1 text-xs text-(--muted)">{count} appointment(s)</p></div>
        )}</div>}
    </section>
  );
}
