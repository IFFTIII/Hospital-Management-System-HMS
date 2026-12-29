
import type { ReactNode } from "react";

import { AuthBrandPanel } from "./AuthBrandPanel";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-(--background) px-4 py-8 transition-colors duration-300 sm:px-6 lg:px-8">
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 -z-10 size-120 rounded-full bg-(--primary)/10 blur-[100px] motion-safe:animate-pulse"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-40 -z-10 size-140 rounded-full bg-(--secondary)/15 blur-[110px] motion-safe:animate-pulse"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-(--secondary)/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[14%] -z-10 size-44 rounded-full border border-(--primary)/10 motion-safe:animate-[float_8s_ease-in-out_infinite]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[14%] -z-10 size-56 rounded-full border border-(--secondary)/10 motion-safe:animate-[float-slow_10s_ease-in-out_infinite]"
      />

      {/* Main 3D authentication container */}
      <div className="auth-shell relative grid w-full max-w-7xl overflow-hidden rounded-4xl border border-(--border) bg-(--surface) shadow-[0_35px_100px_rgba(35,15,25,0.18),0_8px_25px_rgba(35,15,25,0.06)] transition-all duration-700 hover:shadow-[0_45px_120px_rgba(35,15,25,0.22)] motion-safe:animate-[fade-in_0.7s_ease-out_both] lg:min-h-180 lg:grid-cols-[0.95fr_1.05fr] dark:shadow-[0_35px_100px_rgba(0,0,0,0.35),0_8px_25px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_45px_120px_rgba(0,0,0,0.45)]">
        {/* Top highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-linear-to-r from-transparent via-(--secondary)/60 to-transparent"
        />

        {/* Brand and visual panel */}
        <div className="relative z-0 min-w-0 transform-3d">
          <AuthBrandPanel />
        </div>

        {/* Authentication form panel */}
        <section className="auth-form-panel relative z-10 flex min-w-0 flex-col justify-center overflow-hidden border-t border-(--border)/70 px-5 py-10 sm:px-10 lg:border-l lg:border-t-0 lg:px-12 lg:py-14 xl:px-16">
          {/* Decorative depth elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-10 size-48 rounded-full border border-(--secondary)/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-18 size-32 rounded-full border border-(--primary)/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-(--secondary)/5 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/3 size-2 rounded-full bg-(--secondary)/30 shadow-[0_0_15px_var(--secondary)] motion-safe:animate-pulse"
          />

          <div className="relative z-10 mx-auto w-full max-w-md perspective-[1400px]">
            {/* Mobile brand identity */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="group relative flex size-12 items-center justify-center rounded-2xl bg-(--primary) text-white shadow-[0_10px_25px_-8px_var(--primary)] transition-transform duration-500 hover:-translate-y-1 hover:rotate-3">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-linear-to-br from-white/20 to-transparent"
                />

                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="relative size-7"
                  aria-hidden="true"
                >
                  <path
                    d="M16 5h8v11h11v8H24v11h-8V24H5v-8h11V5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div>
                <p className="text-base font-extrabold tracking-tight text-(--foreground)">
                  HMS
                </p>

                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-(--muted)">
                  Hospital Management System
                </p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 motion-safe:animate-[fade-in_0.8s_ease-out_0.1s_both]">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-px w-7 bg-(--secondary)" />

                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-(--secondary)">
                  {eyebrow}
                </p>
              </div>

              <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-(--foreground) sm:text-4xl lg:text-[2.7rem]">
                {title}
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-7 text-(--muted)">
                {description}
              </p>
            </div>

            {/* Form surface */}
            <div className="relative rounded-3xl border border-(--border) bg-(--surface)/85 p-4 shadow-[0_18px_45px_rgba(35,15,25,0.07),0_5px_15px_rgba(35,15,25,0.03)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-0.5 hover:border-(--secondary)/25 hover:shadow-[0_25px_55px_rgba(35,15,25,0.12)] sm:p-6 dark:shadow-[0_18px_45px_rgba(0,0,0,0.22)] dark:hover:shadow-[0_25px_55px_rgba(0,0,0,0.32)] motion-safe:animate-[fade-in-scale_0.7s_ease-out_0.15s_both]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-(--secondary)/40 to-transparent"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-(--secondary)/5 blur-2xl"
              />

              <div className="relative z-10">
                {children}
              </div>
            </div>

            {/* Security footer */}
            <div className="mt-8 border-t border-(--border) pt-5">
              <div className="flex items-center justify-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-4 shrink-0 text-(--secondary)"
                  aria-hidden="true"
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

                <p className="text-center text-xs leading-5 text-(--muted)">
                  Protected access to the Hospital Management System.
                </p>
              </div>

              <p className="mt-2 text-center text-[10px] tracking-wide text-(--muted)/70">
                Secure healthcare workspace
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Background decorative floating elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[18%] hidden size-3 rounded-full bg-(--secondary)/40 shadow-[0_0_25px_var(--secondary)] motion-safe:animate-bounce lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[17%] right-[9%] hidden size-2 rounded-full bg-(--primary)/40 shadow-[0_0_20px_var(--primary)] motion-safe:animate-pulse lg:block"
      />
    </main>
  );
}
