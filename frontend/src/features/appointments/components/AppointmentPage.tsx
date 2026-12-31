"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAppointments } from "../hooks/useAppointments";
import { filterAppointments } from "../utils/appointment.utils";
import type { AppointmentFiltersValue } from "../types/appointment.types";
import { AppointmentFilters } from "./AppointmentFilters";
import { AppointmentList } from "./AppointmentList";
import { AppointmentCalendar } from "./AppointmentCalendar";

export function AppointmentPage() {
  const { appointments, isLoading, error } = useAppointments();
  const [filters, setFilters] = useState<AppointmentFiltersValue>({ search: "", status: "all", date: "" });
  const filtered = useMemo(() => filterAppointments(appointments, filters.search, filters.status, filters.date), [appointments, filters]);
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm text-(--muted)">Reception workspace</p><h1 className="text-2xl font-bold text-(--foreground)">Appointments</h1></div>
        <Link href="/dashboard/appointments/new" className="rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-semibold text-white">New appointment</Link>
      </header>
      <AppointmentFilters value={filters} onChange={setFilters} />
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <AppointmentCalendar appointments={filtered} />
      <AppointmentList appointments={filtered} isLoading={isLoading} />
    </main>
  );
}
