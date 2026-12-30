
"use client";

import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { DashboardPageHero } from "@/features/dashboard/components/DashboardPageHero";

interface NotificationCategory {
  id: string;
  title: string;
  description: string;
  icon: "bell" | "calendar" | "users" | "shield";
}

const notificationCategories: NotificationCategory[] = [
  {
    id: "appointments",
    title: "Appointment notifications",
    description:
      "Updates related to appointment bookings, changes, and cancellations.",
    icon: "calendar",
  },
  {
    id: "department",
    title: "Department updates",
    description:
      "Updates related to department activities and staff assignments.",
    icon: "users",
  },
  {
    id: "system",
    title: "System notifications",
    description:
      "Important announcements, maintenance information, and system updates.",
    icon: "bell",
  },
  {
    id: "security",
    title: "Security notifications",
    description:
      "Important account security and authentication-related alerts.",
    icon: "shield",
  },
];

export default function NotificationPreferencesPage() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-(--hms-sage)">
          My Account
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-(--foreground)">
          Notification Preferences
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-(--muted-foreground)">
          Review the notification categories planned for your HMS account.
          Individual delivery preferences will become configurable when
          notification services are connected.
        </p>
      </div>

      {/* Reusable page hero */}
      <DashboardPageHero
        eyebrow="HMS notification center"
        title="Stay informed about important updates"
        description="Notification preferences will allow you to manage how important hospital and account updates are delivered."
        icon="bell"
      />

      {/* Notification categories */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-(--foreground)">
            Notification categories
          </h2>

          <p className="mt-1 text-sm text-(--muted-foreground)">
            These are the notification categories planned for HMS.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {notificationCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col gap-4 rounded-2xl border border-(--border) bg-(--card) p-5 transition hover:border-burgundy-700/30 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700/15 text-burgundy-400">
                <DashboardIcon name={category.icon} size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-(--foreground)">
                  {category.title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-(--muted-foreground)">
                  {category.description}
                </p>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs font-medium text-(--muted-foreground)">
                Not configured
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Delivery channels */}
      <section className="rounded-2xl border border-(--border) bg-(--card) p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-500/15 text-sage-500">
            <DashboardIcon name="settings" size={21} />
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold text-(--foreground)">
              Notification delivery channels
            </h2>

            <p className="mt-2 text-sm leading-6 text-(--muted-foreground)">
              Email, in-app, push, and SMS notification preferences will
              be configured when their respective delivery services and
              backend endpoints are available.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["In-app", "Email", "Push", "SMS"].map((channel) => (
                <span
                  key={channel}
                  className="rounded-full border border-(--border) bg-(--background) px-3 py-1.5 text-xs font-medium text-(--muted-foreground)"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Account settings navigation */}
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/dashboard/settings"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-(--border) bg-(--card) px-4 py-2.5 text-sm font-semibold text-(--foreground) transition hover:border-burgundy-700/40 hover:shadow-md"
        >
          <DashboardIcon name="settings" size={17} />
          Account settings
        </Link>

        <Link
          href="/dashboard/profile"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-burgundy-600"
        >
          <DashboardIcon name="user" size={17} />
          My profile
        </Link>
      </div>

      <p className="text-xs leading-5 text-(--muted-foreground)">
        Notification preferences are currently informational. No notification
        settings are being changed or saved on this page.
      </p>
    </div>
  );
}
