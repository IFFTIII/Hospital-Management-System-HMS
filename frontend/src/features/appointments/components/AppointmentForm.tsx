"use client";

import { useState } from "react";
import type { CreateAppointmentInput, DepartmentOption, DoctorOption, PatientOption } from "../types/appointment.types";
import { validateAppointmentInput } from "../schemas/appointment.schema";
import { appointmentService } from "../services/appointmentService";
import { AppointmentFormFields } from "../forms/AppointmentFormFields";

const initialValue: CreateAppointmentInput = {
  patient_id: "", doctor_id: "", department_id: "", appointment_date: "", appointment_time: "", reason: "",
};

export function AppointmentForm({ patients = [], doctors = [], departments = [], onCreated }: {
  patients?: PatientOption[]; doctors?: DoctorOption[]; departments?: DepartmentOption[];
  onCreated?: (id: string) => void;
}) {
  const [value, setValue] = useState(initialValue);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateAppointmentInput(value);
    setErrors(validation.errors);
    if (!validation.valid) return;
    setIsSaving(true);
    setError(null);
    try {
      const appointment = await appointmentService.create(value);
      onCreated?.(appointment.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create appointment.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6 rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-sm">
      <AppointmentFormFields value={value} patients={patients} doctors={doctors} departments={departments} onChange={setValue} />
      {Object.values(errors).length > 0 && <p className="text-sm text-red-600">{Object.values(errors).join(" ")}</p>}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button disabled={isSaving} className="rounded-xl bg-burgundy-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {isSaving ? "Saving…" : "Create appointment"}
      </button>
      <p className="text-xs text-(--muted)">Creating an appointment does not create a paid consultation token. The token is issued only after payment is confirmed.</p>
    </form>
  );
}
