"use client";

import { useState } from "react";
import type { PatientOption } from "../types/appointment.types";

interface Props {
  patients?: PatientOption[];
  value: string;
  onChange: (id: string) => void;
  onSearch?: (query: string) => void;
}

export function PatientSearchSelect({ patients = [], value, onChange, onSearch }: Props) {
  const [query, setQuery] = useState("");
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-(--foreground)">Patient</span>
      <input
        value={query}
        onChange={(event) => { setQuery(event.target.value); onSearch?.(event.target.value); }}
        placeholder="Search by patient name, MRN or phone"
        className="hms-input w-full"
      />
      <select value={value} onChange={(event) => onChange(event.target.value)} className="hms-input w-full">
        <option value="">Select patient</option>
        {patients.filter((patient) => {
          const name = `${patient.first_name} ${patient.last_name}`.toLowerCase();
          const q = query.toLowerCase();
          return !q || name.includes(q) || patient.mrn.toLowerCase().includes(q) || (patient.phone ?? "").includes(q);
        }).map((patient) => (
          <option key={patient.id} value={patient.id}>
            {patient.first_name} {patient.last_name} — {patient.mrn}
          </option>
        ))}
      </select>
    </label>
  );
}
