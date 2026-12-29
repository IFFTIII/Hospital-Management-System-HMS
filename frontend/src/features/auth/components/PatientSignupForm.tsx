
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { ApiError } from "@/lib/api/api-error";

import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";
import { validatePatientSignupCredentials } from "../schemas/auth.schema";
import type { PatientSignupValidationErrors } from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type { PatientSignupCredentials } from "../types/auth.types";

export function PatientSignupForm() {
  const [credentials, setCredentials] = useState<PatientSignupCredentials>({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState<PatientSignupValidationErrors>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function handleChange(
    field: keyof PatientSignupCredentials,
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

    const validationErrors =
      validatePatientSignupCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.signup({
        ...credentials,
        first_name: credentials.first_name.trim(),
        last_name: credentials.last_name.trim(),
        email: credentials.email.trim().toLowerCase(),
      });

      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to create your account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <div className="space-y-6 motion-safe:animate-[fade-in-scale_500ms_ease-out_both]">
        <div className="relative overflow-hidden rounded-2xl border border-(--secondary)/30 bg-(--secondary)/5 px-5 py-6 shadow-[0_15px_35px_rgba(104,38,61,0.06),inset_0_1px_0_rgba(255,255,255,0.2)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-(--secondary)/10 blur-3xl"
          />

          <div className="relative">
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl border border-(--secondary)/20 bg-(--secondary)/10 text-(--secondary) shadow-[0_8px_22px_rgba(125,147,107,0.12)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-7"
              >
                <path
                  d="M5 12.5 10 17l9-10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/10 px-3 py-1.5 text-xs font-semibold text-(--secondary)">
              <span className="size-1.5 rounded-full bg-(--secondary)" />
              Registration complete
            </span>

            <h2 className="mt-4 text-xl font-extrabold tracking-tight text-(--foreground)">
              Account created successfully
            </h2>

            <p className="mt-3 text-sm leading-6 text-(--muted)">
              {successMessage}
            </p>

            <p className="mt-3 text-sm leading-6 text-(--muted)">
              Your account has been created. Sign in to continue.
            </p>
          </div>
        </div>

        <Link
          href="/auth/login"
          className="auth-action hms-button-primary group relative flex min-h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(104,38,61,0.25)]"
        >
          Continue to sign in

          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              d="M4 10h12m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 motion-safe:animate-[fade-in_600ms_ease-out_both]"
    >
      {/* Personal information */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl border border-(--secondary)/20 bg-(--secondary)/10 text-(--secondary)">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-5"
            >
              <path
                d="M10 10a3.25 3.25 0 1 0 0-6.5A3.25 3.25 0 0 0 10 10Zm-6 6.5a6 6 0 0 1 12 0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-sm font-bold text-(--foreground)">
              Personal information
            </h3>
            <p className="text-xs text-(--muted)">
              Enter your name as you would like it registered.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="signup-first-name"
              className="block text-sm font-semibold text-(--foreground)"
            >
              First name
            </label>

            <input
              id="signup-first-name"
              name="first_name"
              type="text"
              autoComplete="given-name"
              maxLength={150}
              placeholder="Enter first name"
              value={credentials.first_name}
              onChange={(event) =>
                handleChange("first_name", event.target.value)
              }
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors.first_name)}
              aria-describedby={
                errors.first_name ? "signup-first-name-error" : undefined
              }
              className={`auth-field hms-input min-h-13 transition-all duration-300 ${
                errors.first_name
                  ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                  : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
              }`}
            />

            {errors.first_name && (
              <p
                id="signup-first-name-error"
                role="alert"
                className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
              >
                {errors.first_name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="signup-last-name"
              className="block text-sm font-semibold text-(--foreground)"
            >
              Last name
            </label>

            <input
              id="signup-last-name"
              name="last_name"
              type="text"
              autoComplete="family-name"
              maxLength={150}
              placeholder="Enter last name"
              value={credentials.last_name}
              onChange={(event) =>
                handleChange("last_name", event.target.value)
              }
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors.last_name)}
              aria-describedby={
                errors.last_name ? "signup-last-name-error" : undefined
              }
              className={`auth-field hms-input min-h-13 transition-all duration-300 ${
                errors.last_name
                  ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                  : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
              }`}
            />

            {errors.last_name && (
              <p
                id="signup-last-name-error"
                role="alert"
                className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
              >
                {errors.last_name}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="h-px bg-linear-to-r from-transparent via-(--border) to-transparent" />

      {/* Email address */}
      <div className="space-y-2">
        <label
          htmlFor="signup-email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Email address
        </label>

        <div className="group relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-(--muted) transition-colors duration-200 group-focus-within:text-(--secondary)"
          >
            <rect
              x="2.5"
              y="4"
              width="15"
              height="12"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="m3.5 5 6.5 5.5L16.5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            placeholder="you@example.com"
            value={credentials.email}
            onChange={(event) => handleChange("email", event.target.value)}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "signup-email-error" : undefined
            }
            className={`auth-field hms-input min-h-13 pl-12 transition-all duration-300 ${
              errors.email
                ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
            }`}
          />
        </div>

        {errors.email && (
          <p
            id="signup-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="h-px bg-linear-to-r from-transparent via-(--border) to-transparent" />

      {/* Password setup */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl border border-(--secondary)/20 bg-(--secondary)/10 text-(--secondary)">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-5"
            >
              <rect
                x="3.5"
                y="8.5"
                width="13"
                height="9"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6.5 8.5V6a3.5 3.5 0 1 1 7 0v2.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="10" cy="13" r="1" fill="currentColor" />
            </svg>
          </div>

          <div>
            <h3 className="text-sm font-bold text-(--foreground)">
              Account security
            </h3>
            <p className="text-xs text-(--muted)">
              Create a strong password to protect your account.
            </p>
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="signup-password"
            className="block text-sm font-semibold text-(--foreground)"
          >
            Password
          </label>

          <div className="group relative">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a secure password"
              value={credentials.password}
              onChange={(event) =>
                handleChange("password", event.target.value)
              }
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "signup-password-error" : undefined
              }
              className={`auth-field hms-input min-h-13 pr-20 transition-all duration-300 ${
                errors.password
                  ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                  : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
              }`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              disabled={isSubmitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-3 my-auto flex h-9 items-center justify-center rounded-lg px-3 text-xs font-bold text-(--muted) transition-all duration-200 hover:bg-(--secondary)/10 hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary) disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <PasswordStrengthIndicator password={credentials.password} />

          {errors.password && (
            <p
              id="signup-password-error"
              role="alert"
              className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
            >
              {errors.password}
            </p>
          )}

          <p className="text-xs leading-5 text-(--muted)">
            Use a password that meets the hospital server&apos;s security
            requirements.
          </p>
        </div>

        {/* Confirm password */}
        <div className="space-y-2">
          <label
            htmlFor="signup-confirm-password"
            className="block text-sm font-semibold text-(--foreground)"
          >
            Confirm password
          </label>

          <div className="group relative">
            <input
              id="signup-confirm-password"
              name="confirm_password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={credentials.confirm_password}
              onChange={(event) =>
                handleChange("confirm_password", event.target.value)
              }
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors.confirm_password)}
              aria-describedby={
                errors.confirm_password
                  ? "signup-confirm-password-error"
                  : undefined
              }
              className={`auth-field hms-input min-h-13 pr-20 transition-all duration-300 ${
                errors.confirm_password
                  ? "border-(--danger) shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
                  : "hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(104,38,61,0.07)] focus:shadow-[0_8px_24px_rgba(104,38,61,0.10)]"
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((current) => !current)
              }
              disabled={isSubmitting}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              aria-pressed={showConfirmPassword}
              className="absolute inset-y-0 right-3 my-auto flex h-9 items-center justify-center rounded-lg px-3 text-xs font-bold text-(--muted) transition-all duration-200 hover:bg-(--secondary)/10 hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary) disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.confirm_password && (
            <p
              id="signup-confirm-password-error"
              role="alert"
              className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
            >
              {errors.confirm_password}
            </p>
          )}
        </div>
      </div>

      {/* Server error */}
      {serverError && (
        <div
          role="alert"
          aria-live="polite"
          className="flex gap-3 rounded-xl border border-(--danger)/30 bg-(--danger)/5 px-4 py-3 shadow-[0_8px_20px_rgba(220,38,38,0.04)] motion-safe:animate-[fade-in_250ms_ease-out_both]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="mt-0.5 size-5 shrink-0 text-(--danger)"
          >
            <circle
              cx="10"
              cy="10"
              r="7.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10 6.5v4m0 2.5h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="text-sm font-medium leading-6 text-(--danger)">
            {serverError}
          </p>
        </div>
      )}

      {/* Registration information */}
      <div className="relative overflow-hidden rounded-xl border border-(--border) bg-(--surface-secondary) px-4 py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 size-20 rounded-full bg-(--secondary)/10 blur-2xl"
        />

        <div className="relative flex items-start gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="mt-0.5 size-5 shrink-0 text-(--secondary)"
          >
            <path
              d="M10 2.5 3.5 5v4.2c0 4.1 2.8 6.8 6.5 8.3 3.7-1.5 6.5-4.2 6.5-8.3V5L10 2.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="m7.5 10 1.7 1.7 3.5-3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="text-xs leading-5 text-(--muted)">
            Patient registration creates an account for signing in. It does
            not create a medical record or automatically sign you in.
          </p>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="auth-action hms-button-primary group relative flex min-h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(104,38,61,0.25)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />

        {isSubmitting ? (
          <>
            <span
              aria-hidden="true"
              className="auth-spinner size-4 rounded-full border-2 border-white/40 border-t-white"
            />
            Creating account...
          </>
        ) : (
          <>
            Create patient account

            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M4 10h12m-5-5 5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </button>

      {/* Sign in */}
      <div className="border-t border-(--border) pt-5 text-center">
        <p className="text-sm text-(--muted)">
          Already have an account?
        </p>

        <Link
          href="/auth/login"
          className="group mt-2 inline-flex items-center gap-2 text-sm font-bold text-(--primary) transition-colors duration-200 hover:text-(--secondary)"
        >
          Sign in
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          >
            <path
              d="M4 10h12m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </form>
  );
}
