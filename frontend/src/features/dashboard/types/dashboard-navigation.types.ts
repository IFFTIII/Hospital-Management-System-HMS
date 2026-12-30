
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
  staffOnly?: boolean;
}

export interface DashboardNavigationGroup {
  id: string;
  label: string;
  items: DashboardNavigationItem[];
  staffOnly?: boolean;
}

export interface DashboardNavigationProps {
  userPermissions: readonly string[];
  isStaff?: boolean;
}
