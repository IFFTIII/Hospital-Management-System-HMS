
"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { DashboardShell } from "@/features/dashboard/components/DashboardShell";
import { DashboardErrorBoundary } from "@/components/shared/DashboardErrorBoundary";

interface DashboardLayoutProps {
  children: ReactNode;
}

function DashboardLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-(--background) px-4">
      <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-(--border) bg-(--surface) p-10 text-center shadow-xl">
        <div className="hms-perspective mb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-(--primary) text-white shadow-[0_12px_28px_rgba(104,38,61,0.25)]">
            <svg
              viewBox="0 0 24 24"
              width="32"
              height="32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21V7l9-4 9 4v14" />
              <path d="M9 21v-6h6v6" />
              <path d="M12 7v6M9 10h6" />
            </svg>
          </div>
        </div>

        <h1 className="text-lg font-bold text-(--foreground)">
          Preparing your workspace
        </h1>

        <p className="mt-2 text-sm text-(--muted)">
          Verifying your authenticated session...
        </p>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-(--background)">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-(--primary)" />
        </div>
      </div>
    </main>
  );
}

function AuthenticationUnavailable({
  message,
  onRetry,
  isRetrying,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-(--background) px-4">
      <section
        aria-labelledby="authentication-error-title"
        className="w-full max-w-md rounded-3xl border border-(--border) bg-(--surface) p-8 text-center shadow-xl"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-(--primary)/10 text-(--primary)">
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z" />
          </svg>
        </div>

        <h1
          id="authentication-error-title"
          className="mt-5 text-xl font-bold text-(--foreground)"
        >
          Unable to verify your session
        </h1>

        <p className="mt-3 text-sm leading-6 text-(--muted)" role="alert">
          {message}
        </p>

        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="hms-button-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isRetrying ? "Checking session..." : "Try again"}
        </button>

        <p className="mt-4 text-xs text-(--muted)">
          Your account session has not been cleared because the server could not
          verify its status.
        </p>
      </section>
    </main>
  );
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const router = useRouter();

  const { authStatus, authError, refreshUser } = useAuth();

  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    if (authStatus === "unauthenticated") {
      router.replace("/auth/login");
    }
  }, [authStatus, router]);

  async function handleRetry(): Promise<void> {
    setIsRetrying(true);

    try {
      await refreshUser();
    } catch {
      // AuthProvider records the resulting authentication state and message.
    } finally {
      setIsRetrying(false);
    }
  }

  if (authStatus === "loading" || authStatus === "unauthenticated") {
    return <DashboardLoading />;
  }

  if (authStatus === "unavailable") {
    return (
      <AuthenticationUnavailable
        message={
          authError ??
          "The authentication service is temporarily unavailable."
        }
        onRetry={() => void handleRetry()}
        isRetrying={isRetrying}
      />
    );
  }

  return (
    <DashboardErrorBoundary>
      <DashboardShell>{children}</DashboardShell>
    </DashboardErrorBoundary>
  );
}
