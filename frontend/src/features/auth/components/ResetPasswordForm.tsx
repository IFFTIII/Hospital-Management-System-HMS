
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";

import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";
import {
  validateResetPasswordCredentials,
} from "../schemas/auth.schema";
import type {
  ResetPasswordValidationErrors,
} from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type { ResetPasswordCredentials } from "../types/auth.types";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();

  const [credentials, setCredentials] = useState<ResetPasswordCredentials>(
    () => ({
      uid: searchParams.get("uid") ?? "",
      token: searchParams.get("token") ?? "",
      new_password: "",
      confirm_password: "",
    }),
  );

  const [errors, setErrors] = useState<ResetPasswordValidationErrors>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const hasValidResetLink = Boolean(credentials.uid && credentials.token);

  function handleChange(
    field: "new_password" | "confirm_password",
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

    const validationErrors = validateResetPasswordCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.resetPassword(credentials);

      setCredentials((current) => ({
        ...current,
        new_password: "",
        confirm_password: "",
      }));

      setShowPassword(false);
      setShowConfirmPassword(false);
      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to reset your password. Please request a new reset link and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!hasValidResetLink) {
    return (
      <div className="space-y-5 motion-safe:animate-[fade-in-scale_500ms_ease-out_both]">
        <div
          role="alert"
          className="relative overflow-hidden rounded-2xl border border-(--danger)/30 bg-(--danger)/5 px-5 py-5 shadow-[0_12px_30px_rgba(220,38,38,0.05)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-(--danger)/10 blur-3xl"
          />

          <div className="relative">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl border border-(--danger)/20 bg-(--danger)/10 text-(--danger)">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-6"
              >
                <path
                  d="M12 8v5m0 3h.01M10.3 3.8 2.9 17a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3l-7.4-13.2a2 2 0 0 0-3.4 0Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h2 className="text-base font-bold text-(--danger)">
              Invalid password reset link
            </h2>

            <p className="mt-2 text-sm leading-6 text-(--foreground)">
              This link is incomplete or invalid. Request a new password
              reset link to continue.
            </p>
          </div>
        </div>

        <Link
          href="/auth/forgot-password"
          className="auth-action hms-button-primary group relative flex min-h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(104,38,61,0.25)]"
        >
          Request a new reset link
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>

        <Link
          href="/auth/login"
          className="group flex items-center justify-center gap-2 text-sm font-bold text-(--primary) transition-colors hover:text-(--secondary)"
        >
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-x-1"
          >
            ←
          </span>
          Return to sign in
        </Link>
      </div>
    );
  }

  if (successMessage) {
    return (
      <div className="space-y-6 motion-safe:animate-[fade-in-scale_500ms_ease-out_both]">
        <div
          role="status"
          aria-live="polite"
          className="relative overflow-hidden rounded-2xl border border-(--secondary)/30 bg-(--secondary)/5 px-5 py-6 shadow-[0_15px_35px_rgba(104,38,61,0.06),inset_0_1px_0_rgba(255,255,255,0.2)]"
        >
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
              Password updated
            </span>

            <h2 className="mt-4 text-xl font-extrabold tracking-tight text-(--foreground)">
              Password reset successful
            </h2>

            <p className="mt-3 text-sm leading-6 text-(--muted)">
              {successMessage}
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
      {/* Introduction */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/5 px-3 py-1.5 text-xs font-semibold text-(--secondary)">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-3.5"
          >
            <path
              d="M6 8V5.75a4 4 0 0 1 8 0V8m-9 0h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 15 16H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 8Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Secure password recovery
        </div>

        <p className="text-sm leading-6 text-(--muted)">
          Choose a new password for your account. Make sure it meets the
          security requirements below.
        </p>
      </div>

      {/* New password */}
      <div className="space-y-2">
        <label
          htmlFor="new_password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          New password
        </label>

        <div className="group relative">
          <input
            id="new_password"
            name="new_password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Enter your new password"
            value={credentials.new_password}
            onChange={(event) =>
              handleChange("new_password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.new_password)}
            aria-describedby={
              errors.new_password ? "reset-password-error" : undefined
            }
            className={`auth-field hms-input min-h-13 pr-20 transition-all duration-300 ${
              errors.new_password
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

        <PasswordStrengthIndicator password={credentials.new_password} />

        {errors.new_password && (
          <p
            id="reset-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
          >
            {errors.new_password}
          </p>
        )}
      </div>

      {/* Confirm password */}
      <div className="space-y-2">
        <label
          htmlFor="confirm_password"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Confirm new password
        </label>

        <div className="group relative">
          <input
            id="confirm_password"
            name="confirm_password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your new password"
            value={credentials.confirm_password}
            onChange={(event) =>
              handleChange("confirm_password", event.target.value)
            }
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.confirm_password)}
            aria-describedby={
              errors.confirm_password
                ? "confirm-password-error"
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
            onClick={() => setShowConfirmPassword((current) => !current)}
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
            id="confirm-password-error"
            role="alert"
            className="text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
          >
            {errors.confirm_password}
          </p>
        )}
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
            Resetting password...
          </>
        ) : (
          <>
            Reset password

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

      {/* Back to login */}
      <div className="border-t border-(--border) pt-5 text-center">
        <Link
          href="/auth/login"
          className="group inline-flex items-center gap-2 text-sm font-bold text-(--primary) transition-colors duration-200 hover:text-(--secondary)"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
          >
            <path
              d="M16 10H4m5 5-5-5 5-5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Return to sign in
        </Link>
      </div>
    </form>
  );
}
