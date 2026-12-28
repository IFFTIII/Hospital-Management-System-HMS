
import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | Hospital Management System",
  description:
    "Create a new password for your Hospital Management System account.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Create a new password"
      description="Choose a new password to securely regain access to your account."
    >
      <Suspense
        fallback={
          <div
            className="py-8 text-center text-sm text-muted-foreground"
            role="status"
          >
            Loading reset form...
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
