
import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Hospital Management System",
  description: "Securely sign in to the Hospital Management System.",
};

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Secure staff access"
      title="Welcome back"
      description="Sign in to access your hospital workspace and continue where you left off."
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
