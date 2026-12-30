
import type { AuthUser } from "@/features/auth/types/auth.types";

import { dashboardNavigationGroups } from "../dashboard-navigation";
import { getAuthorizedDashboardGroups } from "../utils/dashboard-permissions";

import { DashboardModuleCard } from "./DashboardModuleCard";

interface DashboardModuleGridProps {
  user: AuthUser;
}

export function DashboardModuleGrid({ user }: DashboardModuleGridProps) {
  const authorizedGroups = getAuthorizedDashboardGroups(
    user,
    dashboardNavigationGroups.filter((group) => group.id !== "my-account"),
  );

  const totalModules = authorizedGroups.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  if (totalModules === 0) {
    return (
      <section
        aria-labelledby="dashboard-modules-heading"
        className="hms-glass-panel rounded-2xl p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-(--secondary)/20 bg-(--secondary)/10 text-(--secondary)"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="size-6"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21h18" />
              <path d="M5 21V7l8-4v18" />
              <path d="M19 21V11l-6-4" />
              <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
              <path d="M16 13v.01M16 16v.01M16 19v.01" />
            </svg>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
              HOSPITAL WORKSPACE
            </p>

            <h2
              id="dashboard-modules-heading"
              className="mt-2 text-xl font-bold text-(--foreground)"
            >
              Management modules
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted)">
              No management modules are currently available for your account.
              Contact your system administrator if you believe you should have
              access.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="dashboard-modules-heading"
      className="animate-in fade-in duration-500"
    >
      {/* Section heading */}
      <div className="mb-6">
        <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
          HOSPITAL WORKSPACE
        </p>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="dashboard-modules-heading"
              className="text-xl font-bold text-(--foreground)"
            >
              Management modules
            </h2>

            <p className="mt-2 text-sm leading-6 text-(--muted)">
              Access the hospital services and workspaces available to your
              account.
            </p>
          </div>

          <span
            className="inline-flex items-center gap-2 rounded-full border border-(--secondary)/20 bg-(--secondary)/10 px-3 py-1.5 text-xs font-semibold text-(--secondary)"
            aria-label={`${totalModules} available modules`}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-(--secondary)"
            />
            {totalModules} {totalModules === 1 ? "module" : "modules"} available
          </span>
        </div>
      </div>

      {/* Grouped module cards */}
      <div className="space-y-8">
        {authorizedGroups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`module-group-${group.id}`}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <h3
                id={`module-group-${group.id}`}
                className="shrink-0 text-xs font-bold tracking-[0.16em] text-(--muted)"
              >
                {group.label}
              </h3>

              <span className="h-px flex-1 bg-(--glass-border)" />

              <span className="shrink-0 text-[11px] font-medium tabular-nums text-(--muted)">
                {group.items.length}
              </span>
            </div>

            <div
              className="
                grid grid-cols-1 items-stretch gap-4
                sm:grid-cols-2
                xl:grid-cols-3
                2xl:grid-cols-4
              "
            >
              {group.items.map((module) => (
                <div key={module.id} className="flex min-w-0">
                  <DashboardModuleCard module={module} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
