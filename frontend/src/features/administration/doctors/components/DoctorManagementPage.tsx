
"use client";

import { useMemo, useState } from "react";

import { useDoctors } from "../hooks/useDoctors";
import type { Doctor } from "../types/doctor-management.types";

import { DoctorList } from "./DoctorList";
import { DoctorProfileDetails } from "./DoctorProfileDetails";
import { DoctorRegistrationForm } from "./DoctorRegistrationForm";

export function DoctorManagementPage() {
  const {
    doctors,
    loading,
    saving,
    error,
    createDoctor,
    updateDoctorStatus,
    fetchDoctors,
  } = useDoctors();

  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] =
    useState<Doctor | null>(null);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(
    null
  );

  const filteredDoctors = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return doctors;

    return doctors.filter((doctor) =>
      [
        doctor.first_name,
        doctor.last_name,
        doctor.email,
        doctor.doctor_code,
        doctor.specialty,
        doctor.department_name,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [doctors, search]);

  async function handleCreate(
    payload: Parameters<typeof createDoctor>[0]
  ) {
    await createDoctor(payload);
    setShowForm(false);
    setSelectedDoctor(null);
  }

  async function handleStatusChange(
    doctor: Doctor,
    active: boolean
  ) {
    try {
      setUpdatingId(doctor.id);

      const updated = await updateDoctorStatus(
        doctor.id,
        active
      );

      if (selectedDoctor?.id === updated.id) {
        setSelectedDoctor(updated);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Doctor Management
          </h1>
          <p className="mt-1 text-sm text-(--muted-foreground)">
            Register and manage hospital doctors.
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => {
              setSelectedDoctor(null);
              setShowForm(true);
            }}
            className="rounded-xl bg-burgundy-700 px-5 py-3 text-sm font-semibold text-white"
          >
            + Add New Doctor
          </button>
        )}
      </div>

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
          <span>{error}</span>
          <button
            onClick={() => void fetchDoctors()}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {showForm ? (
        <DoctorRegistrationForm
          saving={saving}
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      ) : selectedDoctor ? (
        <DoctorProfileDetails
          doctor={selectedDoctor}
          updating={updatingId === selectedDoctor.id}
          onClose={() => setSelectedDoctor(null)}
          onStatusChange={(active) =>
            handleStatusChange(selectedDoctor, active)
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-(--border) bg-(--surface) p-4">
              <p className="text-sm text-(--muted-foreground)">
                Total doctors
              </p>
              <p className="mt-2 text-2xl font-bold">
                {doctors.length}
              </p>
            </div>

            <div className="rounded-2xl border border-(--border) bg-(--surface) p-4">
              <p className="text-sm text-(--muted-foreground)">
                Active doctors
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-600">
                {doctors.filter((doctor) => doctor.is_active).length}
              </p>
            </div>

            <div className="rounded-2xl border border-(--border) bg-(--surface) p-4">
              <p className="text-sm text-(--muted-foreground)">
                Inactive doctors
              </p>
              <p className="mt-2 text-2xl font-bold text-red-600">
                {doctors.filter((doctor) => !doctor.is_active).length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search doctors..."
              className="w-full max-w-md rounded-xl border border-(--border) bg-(--surface) px-4 py-3 text-sm outline-none focus:border-burgundy-500"
            />

            <button
              onClick={() => void fetchDoctors()}
              disabled={loading}
              className="rounded-xl border border-(--border) px-4 py-3 text-sm"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-(--border) p-10 text-center text-sm text-(--muted-foreground)">
              Loading doctors...
            </div>
          ) : (
            <DoctorList
              doctors={filteredDoctors}
              onSelect={setSelectedDoctor}
              onStatusChange={handleStatusChange}
              updatingId={updatingId}
            />
          )}
        </>
      )}
    </div>
  );
}
