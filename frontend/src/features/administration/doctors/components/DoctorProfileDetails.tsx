
"use client";

import type { Doctor } from "../types/doctor-management.types";
import { DoctorStatusControl } from "./DoctorStatusControl";

interface Props {
  doctor: Doctor;
  updating: boolean;
  onClose: () => void;
  onStatusChange: (active: boolean) => Promise<void>;
}

export function DoctorProfileDetails({
  doctor,
  updating,
  onClose,
  onStatusChange,
}: Props) {
  const details = [
    ["Doctor code", doctor.doctor_code],
    ["Email", doctor.email],
    ["Phone", doctor.phone],
    ["Specialty", doctor.specialty],
    ["Qualification", doctor.qualification],
    ["License number", doctor.license_number],
    ["Department", doctor.department_name],
  ];

  return (
    <section className="space-y-5 rounded-2xl border border-(--border) bg-(--surface) p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">
            {doctor.first_name} {doctor.last_name}
          </h2>
          <p className="mt-1 text-sm text-(--muted-foreground)">
            Doctor profile
          </p>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg border border-(--border) px-3 py-2 text-sm"
        >
          Close
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl bg-(--surface-hover) p-3"
          >
            <p className="text-xs text-(--muted-foreground)">
              {label}
            </p>
            <p className="mt-1 wrap-break-words text-sm font-medium">
              {value || "Not provided"}
            </p>
          </div>
        ))}
      </div>

      <div>
        <p className="text-sm font-medium">Biography</p>
        <p className="mt-1 whitespace-pre-wrap text-sm text-(--muted-foreground)">
          {doctor.bio || "No biography available."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--border) pt-4">
        <span className="text-sm">
          Account status:{" "}
          <strong>{doctor.is_active ? "Active" : "Inactive"}</strong>
        </span>

        <DoctorStatusControl
          active={doctor.is_active}
          loading={updating}
          onChange={onStatusChange}
        />
      </div>
    </section>
  );
}
