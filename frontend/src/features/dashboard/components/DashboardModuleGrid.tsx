
import type { AuthUser } from "@/features/auth/types/auth.types";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";
import { getAuthorizedDashboardItems } from "../utils/dashboard-permissions";

import { DashboardModuleCard } from "./DashboardModuleCard";

interface DashboardModuleGridProps {
  user: AuthUser;
  modules: readonly DashboardNavigationItem[];
}

export function DashboardModuleGrid({
  user,
  modules,
}: DashboardModuleGridProps) {
  const authorizedModules = getAuthorizedDashboardItems(user, modules);

  if (authorizedModules.length === 0) {
    return (
      <section
        aria-labelledby="dashboard-modules-heading"
        className="hms-glass-panel rounded-2xl p-6"
      >
        <h2
          id="dashboard-modules-heading"
          className="text-xl font-bold text-(--foreground)"
        >
          Management modules
        </h2>

        <p className="mt-2 text-sm leading-6 text-(--muted)">
          No management modules are currently available for your account.
          Contact your system administrator if you believe you should have
          access.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="dashboard-modules-heading">
      <div className="mb-5">
        <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
          HOSPITAL WORKSPACE
        </p>

        <h2
          id="dashboard-modules-heading"
          className="mt-2 text-xl font-bold text-(--foreground)"
        >
          Management modules
        </h2>

        <p className="mt-2 text-sm leading-6 text-(--muted)">
          Access the hospital services and workspaces available to your
          account.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {authorizedModules.map((module) => (
          <DashboardModuleCard key={module.id} module={module} />
        ))}
      </div>
    </section>
  );
}
