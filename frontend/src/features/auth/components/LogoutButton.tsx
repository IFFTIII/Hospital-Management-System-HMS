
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
    <div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? "Signing out..." : "Sign out"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
