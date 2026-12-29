import type { Metadata } from "next";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | HMS",
  description:
    "Recover access to your Hospital Management System account by requesting a secure password-reset link.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Reset your password"
      description="Enter the email address associated with your account. If an account exists, we'll send instructions to reset your password."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
