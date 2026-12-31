import Link from "next/link";
import type { Appointment } from "../types/appointment.types";
import { getPatientName } from "../utils/appointment.utils";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";

export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  return (
    <Link href={`/dashboard/appointments/${appointment.id}`} className="block rounded-xl border border-(--border) bg-(--surface) p-4 transition hover:border-burgundy-500/50">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="font-semibold text-(--foreground)">{getPatientName(appointment)}</p>
          <p className="mt-1 text-sm text-(--muted)">{appointment.patient.mrn} · {appointment.doctor.full_name}</p></div>
        <AppointmentStatusBadge status={appointment.status} />
      </div>
      <p className="mt-3 text-sm text-(--muted)">{appointment.appointment_date} at {appointment.appointment_time}</p>
    </Link>
  );
}
