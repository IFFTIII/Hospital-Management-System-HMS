import type { Metadata } from "next";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { PatientSignupForm } from "@/features/auth/components/PatientSignupForm";

export const metadata: Metadata = {
  title: "Create Patient Account | Hospital Management System",
  description: "Create your patient account for the Hospital Management System.",
};

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="Patient registration"
      title="Create your account"
      description="Register your patient account to access the hospital's available digital services."
    >
      <PatientSignupForm />
    </AuthShell>
  );
}