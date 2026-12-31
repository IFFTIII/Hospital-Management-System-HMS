"use client";

import { PatientRegistrationForm } from "./PatientRegistrationForm";
import type { RegisterPatient } from "../types/patient.types";

interface Props {
  onRegister: RegisterPatient;
}

export function PatientRegistrationPage({ onRegister }: Props) {
  return (
    <main className="min-h-full space-y-7 p-4 sm:p-6 lg:p-8">
      <header className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-(--secondary)/10 blur-3xl"
        />

        <div className="relative flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-(--primary) text-white shadow-lg">
            <svg viewBox="0 0 24 24" fill="none" className="size-7">
              <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--secondary)">
              Patient management
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
              Patient Registration
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
              Register a new patient and create their permanent hospital
              medical record.
            </p>
          </div>
        </div>
      </header>

      <PatientRegistrationForm onRegister={onRegister} />
    </main>
  );
}