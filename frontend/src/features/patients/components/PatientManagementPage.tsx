
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { PatientSearch } from "./PatientSearch";
import {
  PatientList,
  type PatientListItem,
} from "./PatientList";

export function PatientManagementPage() {
  const [search, setSearch] = useState("");

  // Temporary empty collection.
  // Real patient data will be loaded through patientService later.
  const patients: PatientListItem[] = [];

  const filteredPatients = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return patients;

    return patients.filter((patient) => {
      const fullName =
        `${patient.first_name} ${patient.last_name}`.toLowerCase();

      return (
        fullName.includes(query) ||
        patient.mrn.toLowerCase().includes(query) ||
        patient.phone.toLowerCase().includes(query)
      );
    });
  }, [search, patients]);

  return (
    <main className="min-h-full space-y-7 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <header className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-(--primary)/10 blur-3xl"
        />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-(--primary) text-white shadow-lg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-7"
              >
                <path
                  d="M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-3A4.5 4.5 0 0 0 4 18.5V20M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M22 11h-6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--secondary)">
                Hospital management
              </p>

              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
                Patient Management
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-(--muted)">
                Search, manage and access hospital patient
                medical records.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/patients/register"
            className="hms-button-primary inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold shadow-lg transition hover:-translate-y-0.5"
          >
            <span className="text-lg" aria-hidden="true">+</span>
            Register New Patient
          </Link>
        </div>
      </header>

      {/* Search and directory */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-lg font-bold text-(--foreground)">
              Patient directory
            </h2>
            <p className="mt-1 text-sm text-(--muted)">
              Find patients using their name, MRN or phone number.
            </p>
          </div>
        </div>

        <PatientSearch
          value={search}
          onChange={setSearch}
        />

        <PatientList patients={filteredPatients} />
      </section>
    </main>
  );
}
