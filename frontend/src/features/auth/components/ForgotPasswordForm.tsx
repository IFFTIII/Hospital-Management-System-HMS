"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import { ApiError } from "@/lib/api/api-error";

import { validateForgotPasswordCredentials } from "../schemas/auth.schema";
import type { ForgotPasswordValidationErrors } from "../schemas/auth.schema";
import { AuthService } from "../services/auth.service";
import type { ForgotPasswordCredentials } from "../types/auth.types";

export function ForgotPasswordForm() {
  const [credentials, setCredentials] = useState<ForgotPasswordCredentials>({
    email: "",
  });

  const [errors, setErrors] = useState<ForgotPasswordValidationErrors>({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(value: string): void {
    setCredentials({ email: value });

    setErrors((current) => ({
      ...current,
      email: undefined,
    }));

    setServerError("");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    const validationErrors =
      validateForgotPasswordCredentials(credentials);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await AuthService.forgotPassword({
        email: credentials.email.trim().toLowerCase(),
      });

      setSuccessMessage(response.detail);
    } catch (error: unknown) {
      setServerError(
        error instanceof ApiError
          ? error.message
          : "Unable to process your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (successMessage) {
    return (
      <div className="space-y-6 motion-safe:animate-[fade-in-scale_500ms_ease-out_both]">
        {/* Success surface */}
        <div
          role="status"
          aria-live="polite"
          className="relative overflow-hidden rounded-2xl border border-(--secondary)/30 bg-(--secondary)/5 px-5 py-6 shadow-[0_15px_35px_rgba(104,38,61,0.06),inset_0_1px_0_rgba(255,255,255,0.25)]"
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
                  d="M4 7.5 12 13l8-5.5M5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11A1.5 1.5 0 0 1 5.5 5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m8.5 14 2.2 2.2 4.8-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/10 px-3 py-1.5 text-xs font-semibold text-(--secondary)">
              <span className="size-1.5 rounded-full bg-(--secondary)" />
              Request processed
            </span>

            <h2 className="mt-4 text-xl font-extrabold tracking-tight text-(--foreground)">
              Check your email
            </h2>

            <p className="mt-3 text-sm leading-6 text-(--muted)">
              {successMessage}
            </p>

            <div className="mt-4 rounded-xl border border-(--border) bg-(--background)/60 px-4 py-3">
              <p className="text-sm leading-6 text-(--muted)">
                If an account exists for this address, follow the
                instructions in the password-reset email.
              </p>
            </div>
          </div>
        </div>

        {/* Return to login */}
        <Link
          href="/auth/login"
          className="auth-action hms-button-primary group relative flex min-h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(104,38,61,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(104,38,61,0.25)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          Return to sign in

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
          Account recovery
        </div>

        <p className="text-sm leading-6 text-(--muted)">
          Enter the email address associated with your account. If an
          account exists, we&apos;ll send instructions to reset your password.
        </p>
      </div>

      {/* Email field */}
      <div className="space-y-2">
        <label
          htmlFor="forgot-password-email"
          className="block text-sm font-semibold text-(--foreground)"
        >
          Email address
        </label>

        <div className="group relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-(--muted) transition-colors duration-300 group-focus-within:text-(--secondary)"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="size-5"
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
                d="m3.5 5.5 6.5 5 6.5-5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <input
            id="forgot-password-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            placeholder="you@hospital.com"
            value={credentials.email}
            onChange={(event) => handleChange(event.target.value)}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "forgot-password-email-error" : undefined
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
            id="forgot-password-email-error"
            role="alert"
            className="flex items-center gap-2 text-sm font-medium text-(--danger) motion-safe:animate-[fade-in_200ms_ease-out_both]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="size-4 shrink-0"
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
            {errors.email}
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

      {/* Submit button */}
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
            Sending request...
          </>
        ) : (
          <>
            Send password-reset link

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

          Back to sign in
        </Link>
      </div>
    </form>
  );
}