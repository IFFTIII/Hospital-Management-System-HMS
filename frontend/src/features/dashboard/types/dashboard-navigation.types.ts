
import type { DashboardIconName } from "../components/DashboardIcon";

export type DashboardPermissionMode = "all" | "any";

export interface DashboardNavigationItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: DashboardIconName;
  requiredPermissions?: string[];
  permissionMode?: DashboardPermissionMode;
}

export interface DashboardNavigationProps {
  userPermissions: readonly string[];
}
