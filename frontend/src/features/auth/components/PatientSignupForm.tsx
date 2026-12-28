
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
      <div className="space-y-6">
        <div className="rounded-xl border border-(--secondary)/30 bg-(--secondary)/10 px-5 py-5">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-(--secondary)/15 text-(--secondary)">
            <span aria-hidden="true" className="text-2xl font-bold">
              ✓
            </span>
          </div>

          <h2 className="text-lg font-bold text-(--foreground)">
            Account created successfully
          </h2>

          <p className="mt-2 text-sm leading-6 text-(--muted)">
            {successMessage}
          </p>

          <p className="mt-3 text-sm leading-6 text-(--muted)">
            Your account has been created. Sign in to continue.
          </p>
        </div>

        <Link
          href="/auth/login"
          className="auth-action hms-button-primary flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold"
        >
          Continue to sign in
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
            className={`auth-field hms-input min-h-12 ${
              errors.first_name ? "border-(--danger)" : ""
            }`}
          />

          {errors.first_name && (
            <p
              id="signup-first-name-error"
              role="alert"
              className="text-sm font-medium text-(--danger)"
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
            className={`auth-field hms-input min-h-12 ${
              errors.last_name ? "border-(--danger)" : ""
            }`}
          />

          {errors.last_name && (
            <p
              id="signup-last-name-error"
              role="alert"
              className="text-sm font-medium text-(--danger)"
            >
              {errors.last_name}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="signup-email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Email address
        </label>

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
          aria-describedby={errors.email ? "signup-email-error" : undefined}
          className={`auth-field hms-input min-h-12 ${
            errors.email ? "border-(--danger)" : ""
          }`}
        />

        {errors.email && (
          <p
            id="signup-email-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="signup-password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Password
        </label>

        <div className="relative">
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
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <PasswordStrengthIndicator password={credentials.password} />

        {errors.password && (
          <p
            id="signup-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.password}
          </p>
        )}

        <p className="text-xs leading-5 text-(--muted)">
          Use a password that meets the hospital server&apos;s security
          requirements.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="signup-confirm-password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Confirm password
        </label>

        <div className="relative">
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
            className={`auth-field hms-input min-h-12 pr-20 ${
              errors.confirm_password ? "border-(--danger)" : ""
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
            className="absolute inset-y-0 right-3 my-auto rounded-md px-2 text-xs font-semibold text-(--muted) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary)"
          >
            {showConfirmPassword ? "Hide" : "Show"}
          </button>
        </div>

        {errors.confirm_password && (
          <p
            id="signup-confirm-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger)"
          >
            {errors.confirm_password}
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

      <div className="rounded-xl border border-(--border) bg-(--surface-secondary) px-4 py-3">
        <p className="text-xs leading-5 text-(--muted)">
          Patient registration creates an account for signing in. It does
          not create a medical record or automatically sign you in.
        </p>
      </div>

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
            Creating account...
          </>
        ) : (
          <>
            Create patient account
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <div className="border-t border-(--border) pt-5 text-center">
        <p className="text-sm text-(--muted)">
          Already have an account?
        </p>

        <Link
          href="/auth/login"
          className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          Sign in
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </form>
  );
}
