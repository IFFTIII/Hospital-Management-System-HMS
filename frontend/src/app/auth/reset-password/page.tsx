import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | HMS",
  description:
    "Securely create a new password for your Hospital Management System account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Create a new password"
      description="Choose a strong new password to securely regain access to your hospital account."
    >
      <Suspense
        fallback={
          <div
            className="py-8 text-center text-sm text-muted-foreground"
            role="status"
            aria-live="polite"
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
