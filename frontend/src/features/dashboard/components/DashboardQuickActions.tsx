
import type { AuthUser } from "@/features/auth/types/auth.types";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";
import { getAuthorizedDashboardItems } from "../utils/dashboard-permissions";

import { DashboardQuickActionCard } from "./DashboardQuickActionCard";

interface DashboardQuickActionsProps {
  user: AuthUser;
  actions: readonly DashboardNavigationItem[];
}

export function DashboardQuickActions({
  user,
  actions,
}: DashboardQuickActionsProps) {
  const authorizedActions = getAuthorizedDashboardItems(user, actions);

  if (authorizedActions.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="dashboard-quick-actions-heading"
      className="relative"
    >
      {/* Section heading */}
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-5 w-1 rounded-full bg-linear-to-b from-(--primary) to-(--secondary)"
          />

          <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
            SHORTCUTS
          </p>
        </div>

        <h2
          id="dashboard-quick-actions-heading"
          className="mt-2 text-xl font-bold tracking-tight text-(--foreground)"
        >
          Quick actions
        </h2>

        <p className="mt-2 text-sm leading-6 text-(--muted)">
          Quickly access the tasks and workspace areas available to your
          account.
        </p>
      </div>

      {/* Authorized quick actions */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {authorizedActions.map((action) => (
          <DashboardQuickActionCard key={action.id} item={action} />
        ))}
      </div>
    </section>
  );
}
