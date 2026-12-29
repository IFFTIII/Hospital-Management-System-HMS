import type { Metadata } from "next";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { PatientSignupForm } from "@/features/auth/components/PatientSignupForm";

export const metadata: Metadata = {
  title: "Create Patient Account | HMS",
  description:
    "Register securely for a Hospital Management System patient account and access available digital hospital services.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="Patient registration"
      title="Create your account"
      description="Register for your patient account to access the hospital's available digital services."
    >
      <PatientSignupForm />
    </AuthShell>
  );
}
