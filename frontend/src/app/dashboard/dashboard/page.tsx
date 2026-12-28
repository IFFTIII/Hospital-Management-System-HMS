"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { LogoutButton } from "@/features/auth/components/LogoutButton";
import { useAuth } from "@/features/auth/hooks/useAuth";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/auth/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated || !user) {
    return (
      <main>
        <p>Loading your dashboard...</p>
      </main>
    );
  }

  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  return (
    <main className="min-h-screen bg-(--background) p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-(--foreground)">
            Hospital Dashboard
          </h1>
          <p className="text-sm text-(--muted)">
            Welcome to the Hospital Management System.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard/change-password"
            className="rounded-lg border border-(--border) px-4 py-2 text-sm font-semibold text-(--primary) transition-colors hover:bg-(--primary)/5"
          >
            Change password
          </Link>

          <LogoutButton />
        </div>
      </header>

      <section className="mt-8 rounded-2xl border border-(--border) bg-(--surface) p-6">
        <h2 className="text-xl font-semibold text-(--foreground)">
          Welcome, {fullName}
        </h2>
        <p className="mt-2 text-sm text-(--muted)">{user.email}</p>
      </section>
    </main>
  );
}