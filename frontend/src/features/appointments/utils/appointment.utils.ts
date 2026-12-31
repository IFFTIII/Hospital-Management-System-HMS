import type { Appointment, AppointmentStatus } from "../types/appointment.types";

export function getPatientName(appointment: Appointment): string {
  return `${appointment.patient.first_name} ${appointment.patient.last_name}`.trim();
}

export function filterAppointments(
  appointments: Appointment[],
  search: string,
  status: AppointmentStatus | "all",
  date: string,
): Appointment[] {
  const query = search.trim().toLowerCase();
  return appointments.filter((item) => {
    const patientName = getPatientName(item).toLowerCase();
    const matchesSearch =
      !query ||
      patientName.includes(query) ||
      item.patient.mrn.toLowerCase().includes(query) ||
      (item.patient.phone ?? "").toLowerCase().includes(query);
    const matchesStatus = status === "all" || item.status === status;
    const matchesDate = !date || item.appointment_date === date;
    return matchesSearch && matchesStatus && matchesDate;
  });
}
