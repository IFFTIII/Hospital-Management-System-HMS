
"use client";

import { useEffect } from "react";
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
    <main>
      <header>
        <div>
          <h1>Hospital Dashboard</h1>
          <p>Welcome to the Hospital Management System.</p>
        </div>

        <LogoutButton />
      </header>

      <section>
        <h2>Welcome, {fullName}</h2>
        <p>{user.email}</p>
      </section>
    </main>
  );
}
