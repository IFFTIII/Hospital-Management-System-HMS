"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ChangePasswordForm } from "@/features/auth/components/ChangePasswordForm";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function ChangePasswordPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-(--muted)">
          Loading your account...
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--background) px-4 py-10">
      <section className="w-full max-w-lg space-y-6 rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xl sm:p-8">
        <header className="space-y-2">
          <Link
            href="/dashboard/dashboard"
            className="text-sm font-semibold text-(--primary) hover:text-(--secondary)"
          >
            ← Dashboard
          </Link>

          <h1 className="text-2xl font-bold text-(--foreground)">
            Change password
          </h1>

          <p className="text-sm text-(--muted)">
            Update the password associated with your HMS account.
          </p>
        </header>

        <ChangePasswordForm />
      </section>
    </main>
  );
}