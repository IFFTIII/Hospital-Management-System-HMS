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
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="auth-shell grid w-full max-w-6xl overflow-hidden rounded-4xl border border-(--border) bg-(--surface) shadow-[0_28px_90px_rgba(35,15,25,0.14)] lg:min-h-180 lg:grid-cols-[0.95fr_1.05fr]">
        <AuthBrandPanel />

        <section className="auth-form-panel flex min-w-0 flex-col justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8">
              <div className="mb-7 flex items-center gap-3 lg:hidden">
                <div className="flex size-10 items-center justify-center rounded-xl bg-(--primary) text-white shadow-md">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    className="size-6"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 5h8v11h11v8H24v11h-8V24H5v-8h11V5Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-(--foreground)">
                    HMS
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-(--muted)">
                    Hospital Management System
                  </p>
                </div>
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--secondary)">
                {eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-(--foreground) sm:text-4xl">
                {title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-(--muted)">
                {description}
              </p>
            </div>

            <div className="auth-stagger">
              {children}
            </div>

            <div className="mt-8 border-t border-(--border) pt-5 text-center">
              <p className="text-xs leading-5 text-(--muted)">
                Protected access to the Hospital Management System.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}