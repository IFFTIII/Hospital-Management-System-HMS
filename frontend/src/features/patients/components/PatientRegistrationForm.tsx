"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type {
  PatientRegistrationData,
  PatientRegistrationResult,
  RegisterPatient,
} from "../types/patient.types";

import {
  validatePatientRegistration,
} from "../utils/patient.validation";

import type {
  PatientRegistrationErrors,
} from "../utils/patient.validation";

import { PatientPersonalInfo } from "./PatientPersonalInfo";
import { PatientContactInfo } from "./PatientContactInfo";
import { PatientMedicalInfo } from "./PatientMedicalInfo";
import { PatientEmergencyContact } from "./PatientEmergencyContact";
import { PatientRegistrationSuccess } from "./PatientRegistrationSuccess";

interface Props {
  onRegister: RegisterPatient;
}

const initialData: PatientRegistrationData = {
  first_name: "",
  last_name: "",
  date_of_birth: "",
  gender: "male",
  marital_status: "",
  phone: "",
  email: "",
  address: "",
  blood_group: "unknown",
  allergies: "",
  medical_notes: "",
  emergency_contact_name: "",
  emergency_contact_relationship: "",
  emergency_contact_phone: "",
};

export function PatientRegistrationForm({ onRegister }: Props) {
  const [data, setData] = useState<PatientRegistrationData>(initialData);
  const [errors, setErrors] = useState<PatientRegistrationErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] =
    useState<PatientRegistrationResult | null>(null);

  function handleChange(
    field: keyof PatientRegistrationData,
    value: string,
  ) {
    setData((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setServerError("");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const validationErrors = validatePatientRegistration(data);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await onRegister({
        ...data,
        first_name: data.first_name.trim(),
        last_name: data.last_name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim().toLowerCase(),
        address: data.address.trim(),
      });

      if (!response.mrn) {
        throw new Error(
          "The registration service did not return a Medical Record Number.",
        );
      }

      setResult(response);
    } catch (error: unknown) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Patient registration failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setData(initialData);
    setErrors({});
    setServerError("");
    setResult(null);
  }

  if (result) {
    return (
      <PatientRegistrationSuccess
        mrn={result.mrn}
        onRegisterAnother={resetForm}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 motion-safe:animate-[fade-in_400ms_ease-out_both]"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-(--foreground)">
            New patient registration
          </h2>
          <p className="mt-1 text-sm text-(--muted)">
            Fields marked with * are required.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-(--secondary)/25 bg-(--secondary)/10 px-3 py-2 text-xs font-bold text-(--secondary)">
          <span className="size-2 rounded-full bg-(--secondary)" />
          New registration
        </span>
      </div>

      <PatientPersonalInfo
        data={data}
        errors={errors}
        onChange={handleChange}
      />

      <PatientContactInfo
        data={data}
        errors={errors}
        onChange={handleChange}
      />

      <PatientMedicalInfo
        data={data}
        onChange={handleChange}
      />

      <PatientEmergencyContact
        data={data}
        errors={errors}
        onChange={handleChange}
      />

      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3 text-sm font-medium text-(--danger)"
        >
          {serverError}
        </div>
      )}

      <div className="rounded-xl border border-(--border) bg-(--surface-secondary) p-4">
        <p className="text-sm leading-6 text-(--muted)">
          <strong className="text-(--foreground)">
            Medical record information:
          </strong>{" "}
          The permanent MRN will be assigned by the central hospital
          registration system after successful registration. This form
          does not generate an MRN locally.
        </p>
      </div>

      <div className="flex flex-col-reverse justify-end gap-3 border-t border-(--border) pt-5 sm:flex-row">
        <button
          type="button"
          onClick={resetForm}
          disabled={isSubmitting}
          className="min-h-12 rounded-xl border border-(--border) px-6 text-sm font-bold text-(--foreground) transition hover:bg-(--surface-secondary) disabled:opacity-50"
        >
          Clear form
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="hms-button-primary group flex min-h-12 items-center justify-center gap-3 rounded-xl px-7 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Registering patient...
            </>
          ) : (
            <>
              Register patient
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}