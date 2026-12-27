import type { Metadata } from "next";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { InitialSetupForm } from "@/features/auth/components/InitialSetupForm";

export const metadata: Metadata = {
  title: "Initial Administrator Setup | Hospital Management System",
  description: "Create the first administrator account for your hospital.",
};

export default function InitialSetupPage() {
  return (
    <AuthShell
      eyebrow="One-time hospital setup"
      title="Create your administrator"
      description="Set up the first administrator account to manage your hospital's digital workspace."
    >
      <InitialSetupForm />
    </AuthShell>
  );
}