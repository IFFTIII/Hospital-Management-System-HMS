
"use client";

import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { DashboardPageHero } from "@/features/dashboard/components/DashboardPageHero";
import { useTheme } from "@/providers/ThemeProvider";

export default function AccountSettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-(--hms-sage)">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-(--foreground)">
          Account Settings
        </h1>

        <p className="mt-2 text-sm text-(--muted-foreground)">
          Manage your account preferences, appearance, and security.
        </p>
      </div>

      {/* Reusable Burgundy hero */}
      <DashboardPageHero
        eyebrow="Personalize your workspace"
        title="Appearance preferences"
        description="Choose the appearance that works best for your hospital workspace. Your selection is saved automatically."
        icon="settings"
      />

      {/* Theme selection */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-(--foreground)">
            Workspace appearance
          </h2>

          <p className="mt-1 text-sm text-(--muted-foreground)">
            Select your preferred dashboard theme.
          </p>
        </div>

        <div
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
          role="group"
          aria-label="Theme preference"
        >
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-pressed={theme === "light"}
            className={`flex min-h-28 items-center gap-4 rounded-2xl border p-5 text-left transition ${
              theme === "light"
                ? "border-burgundy-700 bg-burgundy-700/10 shadow-md"
                : "border-(--border) bg-(--background) hover:border-burgundy-700/40"
            }`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-burgundy-700 shadow-sm">
              <svg
                viewBox="0 0 24 24"
                width="23"
                height="23"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-(--foreground)">
                Light mode
              </span>

              <span className="mt-1 block text-xs text-(--muted-foreground)">
                Bright workspace appearance
              </span>
            </span>

            {theme === "light" && (
              <span className="text-burgundy-500">
                <DashboardIcon name="check" size={20} />
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-pressed={theme === "dark"}
            className={`flex min-h-28 items-center gap-4 rounded-2xl border p-5 text-left transition ${
              theme === "dark"
                ? "border-burgundy-700 bg-burgundy-700/10 shadow-md"
                : "border-(--border) bg-(--background) hover:border-burgundy-700/40"
            }`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700 text-white shadow-sm">
              <DashboardIcon name="sparkles" size={23} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-(--foreground)">
                Dark mode
              </span>

              <span className="mt-1 block text-xs text-(--muted-foreground)">
                Comfortable low-light appearance
              </span>
            </span>

            {theme === "dark" && (
              <span className="text-burgundy-500">
                <DashboardIcon name="check" size={20} />
              </span>
            )}
          </button>
        </div>

        <p className="mt-4 text-xs font-medium text-(--muted-foreground)">
          Current preference:{" "}
          <span className="text-(--foreground)">
            {theme === "dark" ? "Dark mode" : "Light mode"}
          </span>
        </p>
      </section>

      {/* Account management */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-(--foreground)">
            Account management
          </h2>

          <p className="mt-1 text-sm text-(--muted-foreground)">
            Manage your personal information and account access.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Link
            href="/dashboard/profile"
            className="group flex min-h-28 items-center gap-4 rounded-2xl border border-(--border) bg-(--card) p-5 transition hover:-translate-y-0.5 hover:border-burgundy-700/40 hover:shadow-lg"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
              <DashboardIcon name="user" size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-(--foreground)">
                Personal profile
              </span>

              <span className="mt-1 block text-sm text-(--muted-foreground)">
                View your name, email, account type, and assigned groups.
              </span>
            </span>

            <DashboardIcon name="arrow" size={19} />
          </Link>

          <Link
            href="/dashboard/change-password"
            className="group flex min-h-28 items-center gap-4 rounded-2xl border border-(--border) bg-(--card) p-5 transition hover:-translate-y-0.5 hover:border-burgundy-700/40 hover:shadow-lg"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
              <DashboardIcon name="lock" size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-(--foreground)">
                Password and security
              </span>

              <span className="mt-1 block text-sm text-(--muted-foreground)">
                Change your password and protect your account.
              </span>
            </span>

            <DashboardIcon name="arrow" size={19} />
          </Link>

          <Link
            href="/dashboard/settings/notifications"
            className="group flex min-h-28 items-center gap-4 rounded-2xl border border-(--border) bg-(--card) p-5 transition hover:-translate-y-0.5 hover:border-burgundy-700/40 hover:shadow-lg"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
              <DashboardIcon name="bell" size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-(--foreground)">
                Notification preferences
              </span>

              <span className="mt-1 block text-sm text-(--muted-foreground)">
                Review planned notification categories and delivery channels.
              </span>
            </span>

            <DashboardIcon name="arrow" size={19} />
          </Link>
        </div>
      </section>

      {/* Preference information */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-500/15 text-sage-500">
            <DashboardIcon name="check" size={20} />
          </span>

          <div>
            <h2 className="font-semibold text-(--foreground)">
              Preference synchronization
            </h2>

            <p className="mt-1 text-sm leading-6 text-(--muted-foreground)">
              Your appearance preference is maintained by the existing HMS
              theme provider and shared across dashboard components. Other
              account preferences will be added when their corresponding
              backend support is available.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
