import type { Metadata } from "next";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { InitialSetupForm } from "@/features/auth/components/InitialSetupForm";

export const metadata: Metadata = {
  title: "Initial Administrator Setup | HMS",
  description:
    "Securely create the first administrator account for your Hospital Management System.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function InitialSetupPage() {
  return (
    <AuthShell
      eyebrow="One-time hospital setup"
      title="Create your administrator"
      description="Set up the first administrator account to manage your hospital's digital workspace. This setup is available only during initial system provisioning."
    >
      <InitialSetupForm />
    </AuthShell>
  );
}