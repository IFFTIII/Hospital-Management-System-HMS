
"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { DashboardQuickActions } from "@/features/dashboard/components/DashboardQuickActions";
import { DashboardModuleGrid } from "@/features/dashboard/components/DashboardModuleGrid";
import type { DashboardNavigationItem } from "@/features/dashboard/types/dashboard-navigation.types";

const dashboardActions: DashboardNavigationItem[] = [
  {
    id: "change-password",
    title: "Change password",
    description: "Update your account password and security credentials.",
    href: "/dashboard/change-password",
    icon: "lock",
  },
];

const administrationModules: DashboardNavigationItem[] = [
  {
    id: "administration",
    title: "Administration",
    description:
      "Access hospital administration and organization management.",
    href: "/dashboard/administration",
    icon: "shield",
  },
  {
    id: "departments",
    title: "Departments",
    description:
      "Create and manage hospital departments and their staff memberships.",
    href: "/dashboard/administration/departments",
    icon: "hospital",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  const assignedGroups = user.groups ?? [];

  const canAccessAdministration = user.is_staff || user.is_superuser;

  const availableModules = canAccessAdministration
    ? administrationModules
    : [];

  return (
    <main className="space-y-8">
      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-3xl border border-(--glass-border) bg-(--card) p-6 shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-(--primary)/10 blur-3xl"
        />

        <div className="relative">
          <p className="text-xs font-bold tracking-[0.18em] text-(--secondary)">
            HOSPITAL MANAGEMENT SYSTEM
          </p>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
            Welcome back, {fullName}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-(--muted)">
            Welcome to your hospital workspace. Access your available
            management modules, manage your account and continue your
            authorized work.
          </p>
        </div>
      </section>

      {/* Management modules */}
      <DashboardModuleGrid user={user} modules={availableModules} />

      {/* Quick actions */}
      <DashboardQuickActions user={user} actions={dashboardActions} />

      {/* Account information */}
      <section
        aria-labelledby="dashboard-account-heading"
        className="hms-glass rounded-2xl border border-(--glass-border) p-5 sm:p-6"
      >
        <header className="mb-5">
          <p className="text-xs font-bold tracking-[0.16em] text-(--muted)">
            ACCOUNT
          </p>

          <h2
            id="dashboard-account-heading"
            className="mt-2 text-xl font-bold text-(--foreground)"
          >
            Account information
          </h2>
        </header>

        <dl className="grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-(--muted)">
              Full name
            </dt>
            <dd className="mt-1 text-sm font-semibold text-(--foreground)">
              {fullName}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold text-(--muted)">
              Email address
            </dt>
            <dd className="mt-1 break-all text-sm font-semibold text-(--foreground)">
              {user.email}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold text-(--muted)">
              Account status
            </dt>
            <dd className="mt-1 text-sm font-semibold text-(--foreground)">
              {user.is_active ? "Active" : "Inactive"}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold text-(--muted)">
              Assigned groups
            </dt>
            <dd className="mt-1 text-sm font-semibold text-(--foreground)">
              {assignedGroups.length > 0
                ? assignedGroups.join(", ")
                : "No groups assigned"}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
