"use client";

import type { CreateAppointmentInput, DepartmentOption, DoctorOption, PatientOption } from "../types/appointment.types";
import { PatientSearchSelect } from "../components/PatientSearchSelect";
import { DoctorSelect } from "../components/DoctorSelect";
import { DepartmentSelect } from "../components/DepartmentSelect";
import { AppointmentDateTime } from "../components/AppointmentDateTime";

interface Props {
  value: CreateAppointmentInput;
  patients?: PatientOption[];
  doctors?: DoctorOption[];
  departments?: DepartmentOption[];
  onChange: (value: CreateAppointmentInput) => void;
}

export function AppointmentFormFields({ value, patients, doctors, departments, onChange }: Props) {
  const update = (field: keyof CreateAppointmentInput, fieldValue: string) =>
    onChange({ ...value, [field]: fieldValue });
  return (
    <div className="space-y-5">
      <PatientSearchSelect patients={patients} value={value.patient_id} onChange={(v) => update("patient_id", v)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <DepartmentSelect departments={departments} value={value.department_id} onChange={(v) => update("department_id", v)} />
        <DoctorSelect doctors={doctors} value={value.doctor_id} onChange={(v) => update("doctor_id", v)} />
      </div>
      <AppointmentDateTime date={value.appointment_date} time={value.appointment_time}
        onDateChange={(v) => update("appointment_date", v)} onTimeChange={(v) => update("appointment_time", v)} />
      <label className="block space-y-2">
        <span className="text-sm font-medium text-(--foreground)">Reason for visit (optional)</span>
        <textarea className="hms-input min-h-24 w-full" value={value.reason ?? ""}
          onChange={(e) => update("reason", e.target.value)} placeholder="Brief reason for appointment" />
      </label>
    </div>
  );
}
