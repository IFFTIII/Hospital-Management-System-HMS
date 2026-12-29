
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";

import { useAuth } from "../hooks/useAuth";

export function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuth();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout(): Promise<void> {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    setError("");

    try {
      await logout();
      router.replace("/auth/login");
    } catch (caughtError: unknown) {
      if (caughtError instanceof ApiError) {
        setError(caughtError.message);
      } else {
        setError("Unable to log out. Please try again.");
      }
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="w-full space-y-2">
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        aria-busy={isLoggingOut}
        className="
          group relative flex min-h-11 w-full items-center
          justify-start gap-3 overflow-hidden rounded-xl
          border border-(--primary)/20
          bg-(--primary)/10 px-3 py-2.5
          text-left text-sm font-bold text-(--primary)
          shadow-[0_3px_0_var(--border),0_6px_14px_rgba(0,0,0,0.08)]
          transition-all duration-300
          hover:-translate-y-0.5
          hover:border-(--primary)/45
          hover:bg-(--primary)/15
          hover:shadow-[0_4px_0_var(--primary),0_10px_22px_rgba(104,38,61,0.18)]
          active:translate-y-0.5
          active:shadow-[0_1px_0_var(--border)]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-(--secondary)
          disabled:cursor-not-allowed
          disabled:opacity-60
          disabled:hover:translate-y-0
          disabled:hover:shadow-[0_3px_0_var(--border)]
        "
      >
        <span
          aria-hidden="true"
          className="
            flex size-5 shrink-0 items-center justify-center
            transition-transform duration-300
            group-hover:translate-x-0.5
          "
        >
          {isLoggingOut ? (
            <span className="auth-spinner block size-4 rounded-full border-2 border-(--primary)/25 border-t-(--primary)" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M12 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
            </svg>
          )}
        </span>

        <span className="min-w-0 truncate">
          {isLoggingOut ? "Signing out..." : "Sign out"}
        </span>
      </button>

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="
            rounded-lg border border-(--danger)/30
            bg-(--danger)/5 px-3 py-2 shadow-sm
          "
        >
          <p className="text-xs font-medium leading-5 text-(--danger)">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}
