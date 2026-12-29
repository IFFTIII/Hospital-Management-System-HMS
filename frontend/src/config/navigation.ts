export interface AppNavigationItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

/**
 * Only confirmed frontend routes belong here.
 * Add departmental destinations when their route and backend permission contract exist.
 */
export const appNavigation: readonly AppNavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard/dashboard",
    description: "Your HMS workspace",
  },
];
