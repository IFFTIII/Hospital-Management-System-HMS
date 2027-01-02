
"use client";

import { useState } from "react";

import type {
  CreateDoctorPayload,
} from "../types/doctor-management.types";

interface Props {
  saving: boolean;
  onSubmit: (data: CreateDoctorPayload) => Promise<unknown>;
  onCancel: () => void;
}

const initialValues: CreateDoctorPayload = {
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  phone: "",
  doctor_code: "",
  specialty: "",
  qualification: "",
  license_number: "",
  department_name: "",
  bio: "",
};

export function DoctorRegistrationForm({
  saving,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState(initialValues);
  const [error, setError] = useState("");

  function update(
    field: keyof CreateDoctorPayload,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (
      !form.first_name.trim() ||
      !form.last_name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.doctor_code.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      await onSubmit(form);
      setForm(initialValues);
    } catch {
      setError("Doctor registration failed. Please check the information.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-(--border) bg-(--surface) px-3 py-2.5 text-sm text-(--foreground) outline-none focus:border-burgundy-500";

  const fields: {
    label: string;
    name: keyof CreateDoctorPayload;
    required?: boolean;
    type?: string;
  }[] = [
    { label: "First name", name: "first_name", required: true },
    { label: "Last name", name: "last_name", required: true },
    { label: "Email address", name: "email", type: "email", required: true },
    { label: "Temporary password", name: "password", type: "password", required: true },
    { label: "Phone number", name: "phone" },
    { label: "Doctor code", name: "doctor_code", required: true },
    { label: "Specialty", name: "specialty" },
    { label: "Qualification", name: "qualification" },
    { label: "License number", name: "license_number" },
    { label: "Department", name: "department_name" },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-(--border) bg-(--surface) p-5"
    >
      <div>
        <h2 className="text-xl font-semibold">
          Register new doctor
        </h2>
        <p className="mt-1 text-sm text-(--muted-foreground)">
          Create a doctor account and professional profile.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="space-y-1.5">
            <span className="text-sm font-medium">
              {field.label}
              {field.required && " *"}
            </span>

            <input
              className={inputClass}
              type={field.type ?? "text"}
              value={form[field.name]}
              required={field.required}
              autoComplete={
                field.name === "password"
                  ? "new-password"
                  : field.name === "email"
                    ? "email"
                    : "off"
              }
              onChange={(event) =>
                update(field.name, event.target.value)
              }
            />
          </label>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-medium">
          Professional biography
        </span>

        <textarea
          rows={4}
          className={inputClass}
          value={form.bio}
          onChange={(event) =>
            update("bio", event.target.value)
          }
          placeholder="Enter professional information..."
        />
      </label>

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-xl border border-(--border) px-5 py-2.5 text-sm"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-burgundy-700 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          {saving ? "Registering..." : "Register doctor"}
        </button>
      </div>
    </form>
  );
}
