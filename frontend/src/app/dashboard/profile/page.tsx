
"use client";

import Link from "next/link";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { DashboardPageHero } from "@/features/dashboard/components/DashboardPageHero";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const fullName =
    [user.first_name, user.last_name].filter(Boolean).join(" ") ||
    "Name not provided";

  const accountType = user.is_superuser
    ? "Super administrator"
    : user.is_staff
      ? "Staff account"
      : "Standard account";

  const initials =
    [user.first_name, user.last_name]
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || user.email.charAt(0).toUpperCase();

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-(--hms-sage)">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-(--foreground)">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-(--muted-foreground)">
          View your personal account information and security details.
        </p>
      </div>

      {/* Reusable Burgundy hero */}
      <DashboardPageHero
        eyebrow="Account profile"
        title={fullName}
        description="View your authenticated account identity, account type, and current account status."
        icon="user"
      />

      {/* Profile identity */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-burgundy-700 text-2xl font-bold text-white shadow-lg">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="wrap-break-words text-xl font-bold text-(--foreground)">
              {fullName}
            </h2>

            <p className="mt-1 break-all text-sm text-(--muted-foreground)">
              {user.email}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-burgundy-700/20 bg-burgundy-700/10 px-3 py-1 text-xs font-semibold text-burgundy-400">
                {accountType}
              </span>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  user.is_active
                    ? "bg-sage-500/15 text-sage-500"
                    : "bg-(--muted) text-(--muted-foreground)"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    user.is_active ? "bg-sage-500" : "bg-gray-400"
                  }`}
                />

                {user.is_active ? "Active account" : "Inactive account"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Account information */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-(--foreground)">
            Account information
          </h2>

          <p className="mt-1 text-sm text-(--muted-foreground)">
            Information associated with your authenticated account.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-(--border) bg-(--card) p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
                <DashboardIcon name="user" size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-(--muted-foreground)">
                  Full name
                </p>

                <p className="mt-1 wrap-break-words font-semibold text-(--foreground)">
                  {fullName}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-(--border) bg-(--card) p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
                <DashboardIcon name="hospital" size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-(--muted-foreground)">
                  Email address
                </p>

                <p className="mt-1 break-all font-semibold text-(--foreground)">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-(--border) bg-(--card) p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
                <DashboardIcon name="shield" size={20} />
              </div>

              <div>
                <p className="text-xs font-medium text-(--muted-foreground)">
                  Account type
                </p>

                <p className="mt-1 font-semibold text-(--foreground)">
                  {accountType}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-(--border) bg-(--card) p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-500/15 text-sage-500">
                <DashboardIcon name="check" size={20} />
              </div>

              <div>
                <p className="text-xs font-medium text-(--muted-foreground)">
                  Account status
                </p>

                <p className="mt-1 font-semibold text-(--foreground)">
                  {user.is_active ? "Active" : "Inactive"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assigned groups */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
            <DashboardIcon name="users" size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-(--foreground)">
              Assigned groups
            </h2>

            <p className="text-sm text-(--muted-foreground)">
              Groups associated with your account.
            </p>
          </div>
        </div>

        <div className="mt-5">
          {user.groups.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {user.groups.map((group) => (
                <span
                  key={group}
                  className="rounded-full border border-burgundy-700/20 bg-burgundy-700/10 px-3 py-2 text-sm font-medium text-(--foreground)"
                >
                  {group}
                </span>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-(--border) px-4 py-5 text-sm text-(--muted-foreground)">
              No groups are currently assigned to this account.
            </p>
          )}
        </div>
      </section>

      {/* Account security */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
              <DashboardIcon name="lock" size={21} />
            </div>

            <div>
              <h2 className="font-semibold text-(--foreground)">
                Account security
              </h2>

              <p className="mt-1 text-sm text-(--muted-foreground)">
                Keep your account secure by maintaining a strong password.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/change-password"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-burgundy-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7c304b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-400"
          >
            <DashboardIcon name="lock" size={16} />
            Change password
          </Link>
        </div>
      </section>

      <p className="text-xs leading-5 text-(--muted-foreground)">
        Profile information is currently displayed from your authenticated
        account. Profile editing will be available when the corresponding
        backend functionality is implemented.
      </p>
    </div>
  );
}
