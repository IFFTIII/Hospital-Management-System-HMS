
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoutButton } from "@/features/auth/components/LogoutButton";
import type { AuthUser } from "@/features/auth/types/auth.types";

import { DashboardIcon } from "./DashboardIcon";

interface DashboardSidebarProps {
  user: AuthUser;
  isOpen: boolean;
  onClose: () => void;
}

interface NavigationItem {
  label: string;
  href: string;
  icon: "dashboard" | "shield" | "hospital" | "lock";
}

interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

const overviewNavigation: NavigationGroup[] = [
  {
    label: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard/dashboard",
        icon: "dashboard",
      },
    ],
  },
];

const administrationNavigation: NavigationGroup[] = [
  {
    label: "ADMINISTRATION",
    items: [
      {
        label: "Administration",
        href: "/dashboard/administration",
        icon: "shield",
      },
      {
        label: "Departments",
        href: "/dashboard/administration/departments",
        icon: "hospital",
      },
      {
        label: "User management",
        href: "/dashboard/administration/users",
        icon: "dashboard",
      },
      {
        label: "Roles & permissions",
        href: "/dashboard/administration/roles",
        icon: "shield",
      },
      {
        label: "Audit logs",
        href: "/dashboard/administration/audit-logs",
        icon: "dashboard",
      },
    ],
  },
];

export function DashboardSidebar({
  user,
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  const initials = fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const accountType = user.is_superuser
    ? "System administrator"
    : user.is_staff
      ? "Staff account"
      : "Account user";

  const canAccessAdministration = user.is_staff || user.is_superuser;

  const navigation = [
    ...overviewNavigation,
    ...(canAccessAdministration ? administrationNavigation : []),
  ];

  /**
   * Determines whether a sidebar item matches the current route.
   *
   * Dashboard and Administration overview use exact matching.
   * Other sections also match their nested routes.
   */
  const isItemActive = (href: string) => {
    if (
      href === "/dashboard/dashboard" ||
      href === "/dashboard/administration"
    ) {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile navigation backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-md transition-opacity duration-300 lg:hidden"
        />
      )}

      <aside
        id="hms-dashboard-sidebar"
        aria-label="Main sidebar"
        className={`hms-glass-sidebar fixed inset-y-0 left-0 z-50 flex w-68 flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Ambient glass lighting */}
        <div className="pointer-events-none absolute -left-24 -top-20 h-64 w-64 rounded-full bg-(--primary)/20 blur-[90px]" />

        <div className="pointer-events-none absolute -bottom-20 -right-24 h-64 w-64 rounded-full bg-(--secondary)/15 blur-[90px]" />

        {/* Brand */}
        <div className="relative flex h-22 shrink-0 items-center justify-between border-b border-(--glass-border) px-6">
          <Link
            href="/dashboard/dashboard"
            onClick={onClose}
            className="group flex items-center gap-3"
          >
            <div className="hms-perspective">
              <div className="hms-preserve-3d relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-linear-to-br from-burgundy-500 via-burgundy-700 to-burgundy-950 text-white shadow-[0_12px_25px_rgba(104,38,61,0.38),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <DashboardIcon name="hospital" size={27} />

                <span className="absolute inset-0 rounded-2xl bg-linear-to-br from-white/20 to-transparent" />
              </div>
            </div>

            <div>
              <p className="text-lg font-extrabold tracking-tight text-(--foreground)">
                HMS
              </p>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-(--muted)">
                HOSPITAL SYSTEM
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-xl border border-transparent p-2 text-(--muted) transition-all duration-300 hover:rotate-90 hover:border-(--glass-border) hover:bg-(--glass-surface) hover:text-(--foreground) lg:hidden"
          >
            <DashboardIcon name="close" size={20} />
          </button>
        </div>

        {/* Workspace identity */}
        <div className="relative px-5 pt-7">
          <div className="hms-glass-panel relative overflow-hidden rounded-2xl p-4">
            <div className="pointer-events-none absolute -right-5 -top-7 h-24 w-24 rounded-full bg-(--secondary)/20 blur-2xl" />

            <div className="relative flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--glass-border) bg-linear-to-br from-(--primary)/25 to-(--secondary)/15 text-(--primary) shadow-inner">
                <DashboardIcon name="shield" size={21} />
              </div>

              <div>
                <p className="text-xs font-bold text-(--foreground)">
                  Hospital workspace
                </p>

                <p className="mt-1 text-[11px] text-(--muted)">
                  Management portal
                </p>
              </div>
            </div>

            <div className="relative mt-4 h-px overflow-hidden bg-(--glass-border)">
              <div className="h-full w-1/2 animate-[shimmer_4s_linear_infinite] bg-linear-to-r from-transparent via-(--secondary) to-transparent" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Dashboard navigation"
          className="relative flex-1 space-y-8 overflow-y-auto px-5 py-8"
        >
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-(--muted)">
                {group.label}
              </p>

              <div className="space-y-2">
                {group.items.map((item) => {
                  const isActive = isItemActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "border-(--primary)/30 bg-linear-to-r from-(--primary) to-burgundy-600 text-white shadow-[0_10px_25px_rgba(104,38,61,0.3),inset_0_1px_0_rgba(255,255,255,0.2)]"
                          : "border-transparent text-(--muted) hover:translate-x-1 hover:border-(--glass-border) hover:bg-(--glass-surface) hover:text-(--foreground) hover:shadow-lg"
                      }`}
                    >
                      {isActive && (
                        <>
                          <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-sage-300 shadow-[0_0_12px_rgba(181,196,167,0.8)]" />

                          <span className="pointer-events-none absolute inset-0 bg-linear-to-r from-white/10 to-transparent" />
                        </>
                      )}

                      <span
                        className={`relative flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-(--glass-surface) text-(--muted) group-hover:rotate-6 group-hover:scale-110 group-hover:text-(--primary)"
                        }`}
                      >
                        <DashboardIcon name={item.icon} size={19} />
                      </span>

                      <span className="relative">{item.label}</span>

                      {isActive && (
                        <span className="relative ml-auto h-2 w-2 rounded-full bg-sage-200 shadow-[0_0_10px_rgba(181,196,167,0.9)]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Account */}
          <div>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-(--muted)">
              ACCOUNT
            </p>

            <Link
              href="/dashboard/change-password"
              onClick={onClose}
              aria-current={
                pathname === "/dashboard/change-password" ? "page" : undefined
              }
              className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all duration-300 ${
                pathname === "/dashboard/change-password"
                  ? "border-(--primary)/30 bg-linear-to-r from-(--primary) to-burgundy-600 text-white shadow-[0_10px_25px_rgba(104,38,61,0.3)]"
                  : "border-transparent text-(--muted) hover:translate-x-1 hover:border-(--glass-border) hover:bg-(--glass-surface) hover:text-(--foreground) hover:shadow-lg"
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--glass-surface) transition-transform duration-300 group-hover:rotate-6">
                <DashboardIcon name="lock" size={19} />
              </span>

              <span>Change password</span>
            </Link>
          </div>
        </nav>

        {/* Account identity and sign out */}
        <div className="relative shrink-0 border-t border-(--glass-border) p-5">
          <div className="hms-glass-panel rounded-2xl p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--glass-border) bg-linear-to-br from-(--primary)/25 to-(--secondary)/15 text-sm font-extrabold text-(--primary) shadow-inner">
                {initials || "U"}
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-(--foreground)">
                  {fullName}
                </p>

                <p className="mt-1 truncate text-[10px] text-(--muted)">
                  {accountType}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-(--glass-border) pt-3">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--secondary) opacity-40" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-(--secondary)" />
              </span>

              <span className="text-[11px] font-medium text-(--muted)">
                Authenticated session
              </span>
            </div>
          </div>

          <div className="mt-4">
            <LogoutButton />
          </div>

          <p className="mt-4 text-center text-[10px] text-(--muted)">
            Hospital Management System
          </p>
        </div>
      </aside>
    </>
  );
}
