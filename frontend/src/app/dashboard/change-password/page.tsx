"use client";

import { ChangePasswordForm } from "@/features/auth/components/ChangePasswordForm";
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

const securityTips = [
  "Use a unique password for your HMS account.",
  "Avoid sharing your login credentials.",
  "Keep your password private.",
  "Sign out when using a shared device.",
];

export default function ChangePasswordPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-7">
      {/* Page heading */}
      <header className="hms-animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-(--primary)/10 text-(--primary)">
            <DashboardIcon name="lock" size={24} />
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-(--muted)">
              ACCOUNT MANAGEMENT
            </p>

            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
              Change password
            </h1>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-(--muted)">
          Manage your account security by updating the password
          associated with your Hospital Management System account.
        </p>
      </header>

      {/* Main content */}
      <div className="hms-animate-fade-in grid gap-6 lg:grid-cols-[1fr_0.65fr]">
        {/* Password form */}
        <section
          aria-labelledby="change-password-form-heading"
          className="rounded-3xl border border-(--border) bg-(--surface) p-5 shadow-[0_12px_35px_rgba(30,30,30,0.04)] sm:p-8"
        >
          <div className="mb-7">
            <h2
              id="change-password-form-heading"
              className="text-lg font-bold text-(--foreground)"
            >
              Update your password
            </h2>

            <p className="mt-2 text-sm leading-6 text-(--muted)">
              Enter your current password and choose a new password
              to secure your account.
            </p>
          </div>

          <ChangePasswordForm />
        </section>

        {/* Security information */}
        <aside
          aria-labelledby="account-security-heading"
          className="relative h-fit overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-6 shadow-[0_12px_35px_rgba(30,30,30,0.04)] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-(--secondary)/10 blur-3xl"
          />

          <div className="relative">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-(--secondary)/15 text-(--secondary)">
              <DashboardIcon name="shield" size={25} />
            </div>

            <h2
              id="account-security-heading"
              className="mt-5 text-lg font-bold text-(--foreground)"
            >
              Account security
            </h2>

            <p className="mt-2 text-sm leading-7 text-(--muted)">
              Protect your HMS account by following these password
              security practices.
            </p>

            <ul className="mt-7 space-y-4">
              {securityTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-(--secondary)/15 text-(--secondary)"
                  >
                    <DashboardIcon name="check" size={13} />
                  </span>

                  <span className="text-xs leading-6 text-(--muted)">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
