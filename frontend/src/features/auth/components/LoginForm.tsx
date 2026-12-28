
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";

import { useAuth } from "../hooks/useAuth";
import { validateLoginCredentials } from "../schemas/auth.schema";

interface LoginCredentials {
  email: string;
  password: string;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const passwordChanged = searchParams.get("passwordChanged") === "1";

  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>(
    {},
  );
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(field: keyof LoginCredentials, value: string): void {
    setCredentials((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setServerError("");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors = validateLoginCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await login({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      });

      router.replace("/dashboard/dashboard");
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to sign in. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {passwordChanged && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-(--secondary)/30 bg-(--secondary)/10 px-4 py-3"
        >
          <p className="text-sm font-medium text-(--foreground)">
            Your password has been changed successfully. Please sign in
            again using your new password.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="login-email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Email address
        </label>

        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          placeholder="you@hospital.com"
          value={credentials.email}
          onChange={(event) => handleChange("email", event.target.value)}
          disabled={isSubmitting}
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          className={`auth-field hms-input min-h-12 ${
            errors.email ? "border-(--danger)" : ""
          }`}
        />

        {errors.email && (
          <p
            id="login-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="login-password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={credentials.password}
            onChange={(event) =>
              handleChange("password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            className={`auth-field hms-input min-h-12 pr-20 ${
              errors.password ? "border-(--danger)" : ""
            }`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            disabled={isSubmitting}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) transition-colors hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="flex justify-end">
          <Link
            href="/auth/forgot-password"
            className="text-sm font-semibold text-(--primary) transition-colors hover:text-(--secondary) focus-visible:rounded-sm"
          >
            Forgot password?
          </Link>
        </div>

        {errors.password && (
          <p
            id="login-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.password}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3"
        >
          <p className="text-sm font-medium text-(--danger)">
            {serverError}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-md disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <span
              aria-hidden="true"
              className="auth-spinner size-4 rounded-full border-2 border-white/40 border-t-white"
            />
            Signing in...
          </>
        ) : (
          <>
            Sign in securely
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="space-y-3 border-t border-(--border) pt-5 text-center">
        <p className="text-sm text-(--muted)">
          Are you setting up this hospital for the first time?
        </p>

        <Link
          href="/auth/initial-setup"
          className="inline-flex items-center gap-1 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary) focus-visible:rounded-sm"
        >
          Create the initial administrator
          <span aria-hidden="true">→</span>
        </Link>

        <p className="pt-2 text-sm text-(--muted)">
          New patient?{" "}
          <Link
            href="/auth/signup"
            className="font-bold text-(--primary) transition-colors hover:text-(--secondary)"
          >
            Create a patient account
          </Link>
        </p>
      </div>
    </form>
  );
}
