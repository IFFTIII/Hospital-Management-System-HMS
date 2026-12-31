"use client";

import type { AppointmentFiltersValue, AppointmentStatus } from "../types/appointment.types";

const statuses: Array<AppointmentStatus | "all"> = ["all", "scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"];

export function AppointmentFilters({ value, onChange }: { value: AppointmentFiltersValue; onChange: (value: AppointmentFiltersValue) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <input className="hms-input w-full" placeholder="Search name, MRN or phone" value={value.search} onChange={(e) => onChange({ ...value, search: e.target.value })} />
      <select className="hms-input w-full" value={value.status} onChange={(e) => onChange({ ...value, status: e.target.value as AppointmentFiltersValue["status"] })}>
        {statuses.map((status) => <option key={status} value={status}>{status === "all" ? "All statuses" : status.replaceAll("_", " ")}</option>)}
      </select>
      <input className="hms-input w-full" type="date" value={value.date} onChange={(e) => onChange({ ...value, date: e.target.value })} />
    </div>
  );
}
