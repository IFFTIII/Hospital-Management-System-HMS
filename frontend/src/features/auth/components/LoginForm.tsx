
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

  const [errors, setErrors] = useState<
    Record<string, string | undefined>
  >({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(
    field: keyof LoginCredentials,
    value: string,
  ): void {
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

  const fieldBaseClass =
    "auth-field hms-input relative z-0 min-h-14 rounded-2xl border bg-(--surface) pl-12 pr-4 text-sm shadow-[0_4px_12px_-9px_var(--foreground)] transition-all duration-300 placeholder:text-(--muted)/70 hover:border-(--secondary)/50 hover:shadow-[0_8px_20px_-12px_var(--secondary)] focus:border-(--secondary) focus:shadow-[0_8px_25px_-12px_var(--primary)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

  const iconWrapperClass =
    "pointer-events-none absolute inset-y-0 left-4 z-10 flex items-center text-(--muted) transition-colors duration-200 group-focus-within/field:text-(--primary)";

  const iconSvgClass = "size-5 shrink-0";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="relative isolate space-y-6 perspective-[1400px]"
    >
      {/* Decorative background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-8 -z-10 size-24 rounded-full bg-(--secondary)/10 blur-2xl motion-safe:animate-pulse"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-6 -z-10 size-28 rounded-full bg-(--primary)/10 blur-3xl"
      />

      {/* Secure access indicator */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="group relative flex size-11 shrink-0 items-center justify-center rounded-2xl border border-(--secondary)/30 bg-(--secondary)/10 shadow-[0_8px_20px_-12px_var(--secondary)] transition-all duration-500 hover:-translate-y-1 hover:rotate-3 hover:scale-105 hover:shadow-lg">
            <div
              aria-hidden="true"
              className="absolute inset-1 rounded-xl border border-(--secondary)/15"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="relative z-10 size-5 text-(--secondary)"
            >
              <path
                d="M12 3L19 6V11.5C19 16 16.1 19.2 12 21C7.9 19.2 5 16 5 11.5V6L12 3Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M9 12L11 14L15 10"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-0.5">
            <p className="text-xs font-extrabold tracking-[0.18em] text-(--primary)">
              SECURE ACCESS
            </p>
            <p className="text-xs text-(--muted)">
              Hospital Management System
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/5 px-3 py-1.5 shadow-sm">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-(--secondary) shadow-[0_0_10px_var(--secondary)] motion-safe:animate-pulse"
          />
          <span className="text-[10px] font-bold tracking-wider text-(--muted)">
            PROTECTED
          </span>
        </div>
      </div>

      {/* Password changed confirmation */}
      {passwordChanged && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-(--secondary)/30 bg-(--secondary)/10 px-4 py-3 shadow-[0_8px_20px_-16px_var(--secondary)] motion-safe:animate-[fade-in_0.5s_ease-out_both]"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-(--secondary)/15 text-sm font-bold text-(--secondary)"
            >
              ✓
            </span>

            <p className="text-sm font-medium leading-relaxed text-(--foreground)">
              Your password has been changed successfully. Please sign in
              again using your new password.
            </p>
          </div>
        </div>
      )}

      {/* Email field */}
      <div className="group/field space-y-2 transition-transform duration-300 motion-safe:hover:-translate-y-0.5">
        <label
          htmlFor="login-email"
          className="block text-sm font-bold text-(--foreground)"
        >
          Email address
        </label>

        <div className="relative isolate">
          <span aria-hidden="true" className={iconWrapperClass}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className={iconSvgClass}
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M4 7L12 13L20 7"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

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
            onChange={(event) =>
              handleChange("email", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "login-email-error" : undefined
            }
            className={`${fieldBaseClass} ${
              errors.email
                ? "border-(--danger) shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_10%,transparent)]"
                : "border-(--border)"
            }`}
          />
        </div>

        {errors.email && (
          <p
            id="login-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_0.2s_ease-out_both]"
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* Password field */}
      <div className="group/field space-y-2 transition-transform duration-300 motion-safe:hover:-translate-y-0.5">
        <label
          htmlFor="login-password"
          className="block text-sm font-bold text-(--foreground)"
        >
          Password
        </label>

        <div className="relative isolate">
          <span aria-hidden="true" className={iconWrapperClass}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className={iconSvgClass}
            >
              <rect
                x="5"
                y="10"
                width="14"
                height="11"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M8 10V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <circle
                cx="12"
                cy="15"
                r="1.2"
                fill="currentColor"
              />
            </svg>
          </span>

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
            className={`${fieldBaseClass} pr-20 ${
              errors.password
                ? "border-(--danger) shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_10%,transparent)]"
                : "border-(--border)"
            }`}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword((current) => !current)
            }
            disabled={isSubmitting}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-3 z-20 my-auto flex items-center justify-center rounded-xl px-3 text-xs font-bold text-(--muted) transition-all duration-300 hover:bg-(--secondary)/10 hover:text-(--primary) active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            <span className="transition-transform duration-200">
              {showPassword ? "Hide" : "Show"}
            </span>
          </button>
        </div>

        <div className="flex justify-end pt-1">
          <Link
            href="/auth/forgot-password"
            className="rounded-md text-sm font-bold text-(--primary) transition-all duration-300 hover:translate-x-0.5 hover:text-(--secondary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--secondary)"
          >
            Forgot password?
          </Link>
        </div>

        {errors.password && (
          <p
            id="login-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_0.2s_ease-out_both]"
          >
            {errors.password}
          </p>
        )}
      </div>

      {/* Server error */}
      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3 shadow-sm motion-safe:animate-[fade-in_0.25s_ease-out_both]"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-(--danger)/10 text-sm font-bold text-(--danger)"
            >
              !
            </span>

            <p className="text-sm font-medium leading-relaxed text-(--danger)">
              {serverError}
            </p>
          </div>
        </div>
      )}

      {/* Login action */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="auth-action hms-button-primary group relative flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 px-5 py-3 text-sm font-extrabold shadow-[0_12px_25px_-12px_var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_18px_35px_-12px_var(--primary)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:scale-100"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent"
        />

        {isSubmitting ? (
          <>
            <span
              aria-hidden="true"
              className="size-5 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin"
            />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign in securely</span>

            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </>
        )}
      </button>

      {/* Additional authentication links */}
      <div className="space-y-4 border-t border-(--border) pt-6 text-center">
        <div className="space-y-2">
          <p className="text-sm text-(--muted)">
            Are you setting up this hospital for the first time?
          </p>

          <Link
            href="/auth/initial-setup"
            className="inline-flex items-center gap-2 rounded-lg text-sm font-extrabold text-(--primary) transition-all duration-300 hover:translate-x-1 hover:text-(--secondary) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--secondary)"
          >
            Create the initial administrator
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="rounded-2xl border border-(--border) bg-(--secondary)/5 px-4 py-3 shadow-[0_5px_15px_-12px_var(--foreground)] transition-all duration-300 hover:-translate-y-0.5 hover:border-(--secondary)/30 hover:shadow-md">
          <p className="text-sm text-(--muted)">
            New patient?{" "}
            <Link
              href="/auth/signup"
              className="font-extrabold text-(--primary) transition-colors duration-300 hover:text-(--secondary)"
            >
              Create a patient account
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
