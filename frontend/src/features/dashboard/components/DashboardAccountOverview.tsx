
import Link from "next/link";

import type { AuthUser } from "@/features/auth/types/auth.types";

import { DashboardIcon } from "./DashboardIcon";

interface DashboardAccountOverviewProps {
  user: AuthUser;
}

export function DashboardAccountOverview({
  user,
}: DashboardAccountOverviewProps) {
  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  const accountType = user.is_superuser
    ? "System administrator"
    : user.is_staff
      ? "Staff account"
      : "Account user";

  const assignedGroups = user.groups ?? [];

  return (
    <section
      aria-labelledby="dashboard-account-heading"
      className="hms-glass relative overflow-hidden rounded-2xl border border-(--glass-border) p-5 shadow-sm sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-(--secondary)/10 blur-3xl"
      />

      <header className="relative mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-(--secondary)">
            ACCOUNT OVERVIEW
          </p>

          <h2
            id="dashboard-account-heading"
            className="mt-2 text-xl font-bold text-(--foreground)"
          >
            Account information
          </h2>

          <p className="mt-2 text-sm leading-6 text-(--muted)">
            Your current account details and access information.
          </p>
        </div>

        <Link
          href="/dashboard/change-password"
          className="group inline-flex items-center gap-2 rounded-xl border border-(--primary)/20 bg-(--primary)/10 px-3 py-2.5 text-xs font-bold text-(--primary) transition-all duration-300 hover:-translate-y-0.5 hover:border-(--primary)/40 hover:bg-(--primary) hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
        >
          <DashboardIcon name="lock" size={15} />
          Change password
          <DashboardIcon
            name="arrow"
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </header>

      <dl className="relative grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-4">
          <dt className="text-xs font-semibold text-(--muted)">
            Full name
          </dt>

          <dd className="mt-2 wrap-break-words text-sm font-bold text-(--foreground)">
            {fullName}
          </dd>
        </div>

        <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-4">
          <dt className="text-xs font-semibold text-(--muted)">
            Email address
          </dt>

          <dd className="mt-2 break-all text-sm font-bold text-(--foreground)">
            {user.email}
          </dd>
        </div>

        <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-4">
          <dt className="text-xs font-semibold text-(--muted)">
            Account type
          </dt>

          <dd className="mt-2 text-sm font-bold text-(--foreground)">
            {accountType}
          </dd>
        </div>

        <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-4">
          <dt className="text-xs font-semibold text-(--muted)">
            Account status
          </dt>

          <dd className="mt-2 flex items-center gap-2 text-sm font-bold text-(--foreground)">
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${
                user.is_active ? "bg-(--secondary)" : "bg-red-500"
              }`}
            />
            {user.is_active ? "Active" : "Inactive"}
          </dd>
        </div>

        <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-4 sm:col-span-2">
          <dt className="text-xs font-semibold text-(--muted)">
            Assigned groups
          </dt>

          <dd className="mt-3">
            {assignedGroups.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {assignedGroups.map((group) => (
                  <li
                    key={group}
                    className="rounded-lg border border-(--primary)/20 bg-(--primary)/10 px-3 py-1.5 text-xs font-semibold text-(--primary)"
                  >
                    {group}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm font-medium text-(--muted)">
                No groups assigned
              </p>
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
}
