import type { DoctorAppointment } from "../types/doctor.types";
import { formatDoctorTime, getDoctorStatusClass } from "../utils/doctor.utils";

export function DoctorAppointmentList({
  appointments,
}: {
  appointments: DoctorAppointment[];
}) {
  return (
    <section className="rounded-2xl border border-(--border) bg-(--surface) p-5">
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        Today's appointments
      </h2>

      {appointments.length === 0 ? (
        <p className="text-sm text-(--muted-foreground)">
          No appointments available.
        </p>
      ) : (
        <div className="space-y-3">
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-(--border) pb-3 last:border-0"
            >
              <div>
                <p className="font-medium text-(--foreground)">
                  {appointment.patient_name}
                </p>

                <p className="text-sm text-(--muted-foreground)">
                  MRN: {appointment.mrn} ·{" "}
                  {formatDoctorTime(appointment.appointment_time)}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${getDoctorStatusClass(appointment.status)}`}
              >
                {appointment.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}