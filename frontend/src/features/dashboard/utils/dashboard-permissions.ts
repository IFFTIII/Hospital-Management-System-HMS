
import type { AuthUser } from "@/features/auth/types/auth.types";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";

/**
 * Determines whether an authenticated user has the permissions
 * required by a dashboard navigation item.
 *
 * Items without required permissions are available to authenticated
 * users. This function controls UI visibility only; the backend must
 * enforce authorization on every protected endpoint.
 */
export function hasDashboardAccess(
  user: AuthUser,
  item: DashboardNavigationItem,
): boolean {
  const requiredPermissions = item.requiredPermissions ?? [];

  if (requiredPermissions.length === 0) {
    return true;
  }

  const userPermissions = new Set(user.permissions);

  if (item.permissionMode === "any") {
    return requiredPermissions.some((permission) =>
      userPermissions.has(permission),
    );
  }

  return requiredPermissions.every((permission) =>
    userPermissions.has(permission),
  );
}

export function getAuthorizedDashboardItems(
  user: AuthUser,
  items: readonly DashboardNavigationItem[],
): DashboardNavigationItem[] {
  return items.filter((item) => hasDashboardAccess(user, item));
}
