"use client";

import { useAppointmentDetails } from "../hooks/useAppointmentDetails";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";

export function AppointmentDetails({ appointmentId }: { appointmentId: string }) {
  const { appointment, isLoading, error } = useAppointmentDetails(appointmentId);
  if (isLoading) return <p className="p-6 text-sm text-(--muted)">Loading appointment…</p>;
  if (error || !appointment) return <p role="alert" className="p-6 text-sm text-red-600">{error ?? "Appointment not found."}</p>;
  return (
    <main className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">
      <div><p className="text-sm text-(--muted)">Appointment details</p><h1 className="text-2xl font-bold">{appointment.patient.first_name} {appointment.patient.last_name}</h1></div>
      <section className="grid gap-4 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:grid-cols-2">
        <p><span className="text-(--muted)">MRN:</span> {appointment.patient.mrn}</p>
        <p><span className="text-(--muted)">Doctor:</span> {appointment.doctor.full_name}</p>
        <p><span className="text-(--muted)">Department:</span> {appointment.department.name}</p>
        <p><span className="text-(--muted)">Date:</span> {appointment.appointment_date}</p>
        <p><span className="text-(--muted)">Time:</span> {appointment.appointment_time}</p>
        <p><span className="text-(--muted)">Payment:</span> {appointment.payment_status}</p>
        <p><span className="text-(--muted)">Status:</span> <AppointmentStatusBadge status={appointment.status} /></p>
        <p className="sm:col-span-2"><span className="text-(--muted)">Reason:</span> {appointment.reason || "Not provided"}</p>
      </section>
    </main>
  );
}
