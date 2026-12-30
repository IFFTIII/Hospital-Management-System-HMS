
import type { AuthUser } from "@/features/auth/types/auth.types";

import type {
  DashboardNavigationGroup,
  DashboardNavigationItem,
} from "../types/dashboard-navigation.types";

/**
 * Determines whether a user can access a navigation item.
 *
 * Navigation visibility is a UI convenience only.
 * The backend must enforce authorization on protected endpoints.
 */
export function hasDashboardAccess(
  user: AuthUser,
  item: DashboardNavigationItem,
): boolean {
  const isStaff = user.is_staff || user.is_superuser;

  if (item.staffOnly && !isStaff) {
    return false;
  }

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

/**
 * Returns only navigation items available to the authenticated user.
 */
export function getAuthorizedDashboardItems(
  user: AuthUser,
  items: readonly DashboardNavigationItem[],
): DashboardNavigationItem[] {
  return items.filter((item) => hasDashboardAccess(user, item));
}

/**
 * Filters navigation groups and their items using the same
 * authorization rules used by individual dashboard modules.
 */
export function getAuthorizedDashboardGroups(
  user: AuthUser,
  groups: readonly DashboardNavigationGroup[],
): DashboardNavigationGroup[] {
  const isStaff = user.is_staff || user.is_superuser;

  return groups
    .filter((group) => !group.staffOnly || isStaff)
    .map((group) => ({
      ...group,
      items: getAuthorizedDashboardItems(user, group.items),
    }))
    .filter((group) => group.items.length > 0);
}
