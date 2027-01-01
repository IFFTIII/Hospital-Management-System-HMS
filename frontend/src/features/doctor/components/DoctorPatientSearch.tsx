"use client";

import { useState } from "react";

import { doctorService } from "../services/doctorService";
import type { DoctorPatient } from "../types/doctor.types";

export function DoctorPatientSearch() {
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<DoctorPatient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!search.trim()) return;

    setLoading(true);
    setError("");

    try {
      const result = await doctorService.searchPatients(search.trim());
      setPatients(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Patient search failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="patient-search"
      className="rounded-2xl border border-(--border) bg-(--surface) p-5"
    >
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        Search patients
      </h2>

      <form onSubmit={handleSearch} className="flex flex-wrap gap-2">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by patient name or MRN"
          className="min-w-0 flex-1 rounded-xl border border-(--border) bg-(--background) px-4 py-3 text-sm text-(--foreground) outline-none focus:border-burgundy-500"
        />

        <button
          disabled={loading}
          className="rounded-xl bg-burgundy-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && (
        <p className="mt-3 text-sm text-red-500">{error}</p>
      )}

      <div className="mt-4 space-y-2">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="rounded-xl bg-(--surface-hover) p-3"
          >
            <p className="font-medium text-(--foreground)">
              {patient.full_name}
            </p>
            <p className="text-sm text-(--muted-foreground)">
              MRN: {patient.mrn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}