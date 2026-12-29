
import type { AuthUser } from "@/features/auth/types/auth.types";

import { getAuthorizedDashboardItems } from "../utils/dashboard-permissions";
import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";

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
    <section aria-labelledby="dashboard-quick-actions-heading">
      <div className="mb-5">
        <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
          SHORTCUTS
        </p>

        <h2
          id="dashboard-quick-actions-heading"
          className="mt-2 text-xl font-bold text-(--foreground)"
        >
          Quick actions
        </h2>

        <p className="mt-2 text-sm leading-6 text-(--muted)">
          Quickly access the tasks available to your account.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {authorizedActions.map((action) => (
          <DashboardQuickActionCard key={action.id} item={action} />
        ))}
      </div>
    </section>
  );
}
