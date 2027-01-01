"use client";

import { useState } from "react";

import { doctorService } from "../services/doctorService";
import type {
  ConsultationPayload,
  DoctorAppointment,
} from "../types/doctor.types";

import { DoctorClinicalNotes } from "./DoctorClinicalNotes";
import { DoctorDiagnosis } from "./DoctorDiagnosis";
import { DoctorPrescription } from "./DoctorPrescription";
import { DoctorLabOrders } from "./DoctorLabOrders";

export function DoctorConsultationWorkspace({
  appointments,
}: {
  appointments: DoctorAppointment[];
}) {
  const [appointmentId, setAppointmentId] = useState(
    appointments[0]?.id ?? ""
  );

  const [clinicalNotes, setClinicalNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [labOrders, setLabOrders] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const selectedAppointment = appointments.find(
    (appointment) => appointment.id === appointmentId
  );

  async function handleSave() {
    if (!selectedAppointment) {
      setMessage("Select an appointment first.");
      return;
    }

    if (!clinicalNotes.trim() || !diagnosis.trim()) {
      setMessage("Clinical notes and diagnosis are required.");
      return;
    }

    const payload: ConsultationPayload = {
      appointment_id: selectedAppointment.id,
      patient_id: selectedAppointment.patient_id,
      clinical_notes: clinicalNotes,
      diagnosis,
      prescription,
      lab_orders: labOrders
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    setSaving(true);
    setMessage("");

    try {
      await doctorService.saveConsultation(payload);
      setMessage("Consultation submitted successfully.");

      setClinicalNotes("");
      setDiagnosis("");
      setPrescription("");
      setLabOrders("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to save consultation."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section
      id="consultation"
      className="rounded-2xl border border-(--border) bg-(--surface) p-5"
    >
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-(--foreground)">
          Consultation workspace
        </h2>

        <p className="mt-1 text-sm text-(--muted-foreground)">
          Record clinical notes, diagnosis, prescription and laboratory orders.
        </p>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-(--foreground)">
          Select appointment
        </label>

        <select
          value={appointmentId}
          onChange={(event) => setAppointmentId(event.target.value)}
          className="w-full rounded-xl border border-(--border) bg-(--background) p-3 text-sm text-(--foreground)"
        >
          <option value="">Select patient appointment</option>

          {appointments.map((appointment) => (
            <option key={appointment.id} value={appointment.id}>
              {appointment.patient_name} — {appointment.mrn}
            </option>
          ))}
        </select>
      </div>

      {selectedAppointment && (
        <div className="mb-5 rounded-xl bg-(--surface-hover) p-4">
          <p className="font-semibold text-(--foreground)">
            {selectedAppointment.patient_name}
          </p>
          <p className="mt-1 text-sm text-(--muted-foreground)">
            MRN: {selectedAppointment.mrn}
          </p>
        </div>
      )}

      <div className="space-y-5">
        <DoctorClinicalNotes
          value={clinicalNotes}
          onChange={setClinicalNotes}
        />

        <DoctorDiagnosis
          value={diagnosis}
          onChange={setDiagnosis}
        />

        <DoctorPrescription
          value={prescription}
          onChange={setPrescription}
        />

        <DoctorLabOrders
          value={labOrders}
          onChange={setLabOrders}
        />
      </div>

      {message && (
        <p className="mt-4 text-sm text-(--muted-foreground)" role="status">
          {message}
        </p>
      )}

      <button
        type="button"
        onClick={handleSave}
        disabled={saving || !selectedAppointment}
        className="mt-5 rounded-xl bg-burgundy-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-burgundy-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save consultation"}
      </button>
    </section>
  );
}