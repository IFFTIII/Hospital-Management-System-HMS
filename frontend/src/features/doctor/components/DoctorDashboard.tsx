"use client";

import { DoctorWelcome } from "./DoctorWelcome";
import { DoctorStats } from "./DoctorStats";
import { DoctorQuickActions } from "./DoctorQuickActions";
import { DoctorAppointmentList } from "./DoctorAppointmentList";
import { DoctorPatientQueue } from "./DoctorPatientQueue";
import { DoctorSchedule } from "./DoctorSchedule";
import { DoctorPatientSearch } from "./DoctorPatientSearch";
import { DoctorConsultationWorkspace } from "./DoctorConsultationWorkspace";
import { DoctorRecentPatients } from "./DoctorRecentPatients";

import { useDoctorDashboard } from "../hooks/useDoctorDashboard";

export function DoctorDashboard() {
  const { data, loading, error, refresh } = useDoctorDashboard();

  if (loading) {
    return (
      <div className="p-6 text-sm text-(--muted-foreground)">
        Loading doctor dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-(--border) bg-(--surface) p-6">
        <h2 className="font-semibold text-(--foreground)">
          Unable to load doctor dashboard
        </h2>

        <p className="mt-2 text-sm text-(--muted-foreground)">
          {error ?? "Dashboard data is unavailable."}
        </p>

        <button
          type="button"
          onClick={() => void refresh()}
          className="mt-4 rounded-xl bg-burgundy-700 px-5 py-2 text-sm font-semibold text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DoctorWelcome />

      <DoctorStats summary={data.summary} />

      <DoctorQuickActions />

      <div className="grid gap-6 xl:grid-cols-2">
        <DoctorAppointmentList appointments={data.appointments} />

        <DoctorPatientQueue patients={data.queue} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <DoctorSchedule schedule={data.schedule} />

        <DoctorRecentPatients patients={data.recent_patients} />
      </div>

      <DoctorPatientSearch />

      <DoctorConsultationWorkspace appointments={data.appointments} />
    </div>
  );
}