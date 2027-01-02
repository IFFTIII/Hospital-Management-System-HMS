
"use client";

import type { Doctor } from "../types/doctor-management.types";
import { DoctorStatusControl } from "./DoctorStatusControl";

interface Props {
  doctors: Doctor[];
  onSelect: (doctor: Doctor) => void;
  onStatusChange: (
    doctor: Doctor,
    active: boolean
  ) => Promise<void>;
  updatingId: string | null;
}

export function DoctorList({
  doctors,
  onSelect,
  onStatusChange,
  updatingId,
}: Props) {
  if (!doctors.length) {
    return (
      <div className="rounded-2xl border border-(--border) p-10 text-center">
        <h3 className="font-semibold">No doctors found</h3>
        <p className="mt-2 text-sm text-(--muted-foreground)">
          Register a doctor to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-(--border)">
      <table className="w-full min-w-187.5 text-left text-sm">
        <thead className="bg-(--surface-hover)">
          <tr>
            <th className="px-4 py-3">Doctor</th>
            <th className="px-4 py-3">Doctor code</th>
            <th className="px-4 py-3">Specialty</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor) => (
            <tr
              key={doctor.id}
              className="border-t border-(--border)"
            >
              <td className="px-4 py-3">
                <button
                  onClick={() => onSelect(doctor)}
                  className="text-left font-medium hover:text-burgundy-500"
                >
                  {doctor.first_name} {doctor.last_name}
                  <span className="block text-xs text-(--muted-foreground)">
                    {doctor.email}
                  </span>
                </button>
              </td>

              <td className="px-4 py-3">
                {doctor.doctor_code}
              </td>

              <td className="px-4 py-3">
                {doctor.specialty || "—"}
              </td>

              <td className="px-4 py-3">
                {doctor.department_name || "—"}
              </td>

              <td className="px-4 py-3">
                <span
                  className={
                    doctor.is_active
                      ? "text-emerald-600"
                      : "text-red-600"
                  }
                >
                  {doctor.is_active ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="px-4 py-3">
                <DoctorStatusControl
                  active={doctor.is_active}
                  loading={updatingId === doctor.id}
                  onChange={(active) =>
                    onStatusChange(doctor, active)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
