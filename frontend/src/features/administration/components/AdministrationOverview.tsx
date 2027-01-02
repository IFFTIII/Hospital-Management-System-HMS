
"use client";

import Link from "next/link";
import { useAdministrationAvailability } from "../hooks/useAdministrationAvailability";

const administrationSections = [
  {
    key: "users",
    title: "User Management",
    description: "Create, manage, activate, and deactivate HMS user accounts.",
    href: "/dashboard/administration/users",
  },
  {
    key: "roles",
    title: "Role Management",
    description: "Manage roles and assign permissions to users.",
    href: "/dashboard/administration/roles",
  },
  {
    key: "permissions",
    title: "Permission Management",
    description: "Review and manage system-level access permissions.",
    href: "/dashboard/administration/permissions",
  },
  {
    key: "auditLogs",
    title: "Audit Logs",
    description: "Review administrative actions and system activity.",
    href: "/dashboard/administration/audit-logs",
  },
] as const;

export function AdministrationOverview() {
  const availability = useAdministrationAvailability();

  const stats = [
    {
      label: "Available modules",
      value: availability.availableCount,
    },
    {
      label: "Unavailable modules",
      value: availability.unavailableCount,
    },
    {
      label: "Total modules",
      value: availability.totalCount,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overview statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="hms-glass rounded-2xl border border-(--border) p-5"
          >
            <p className="text-sm text-(--muted-foreground)">
              {stat.label}
            </p>

            <p className="mt-2 text-3xl font-semibold text-(--foreground)">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Module availability */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-(--foreground)">
            Administration modules
          </h2>

          <p className="mt-1 text-sm text-(--muted-foreground)">
            Module availability is based on the configured backend API
            contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {administrationSections.map((section) => {
            const status = availability[section.key];
            const isAvailable = status === "available";

            return (
              <article
                key={section.key}
                className="hms-glass rounded-2xl border border-(--border) p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-(--foreground)">
                    {section.title}
                  </h3>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                      isAvailable
                        ? "bg-sage-500/15 text-sage-500"
                        : "bg-amber-500/10 text-amber-600"
                    }`}
                  >
                    {isAvailable ? "Available" : "Unavailable"}
                  </span>
                </div>

                <p className="mt-3 min-h-10 text-sm leading-6 text-(--muted-foreground)">
                  {section.description}
                </p>

                <div className="mt-5">
                  {isAvailable ? (
                    <Link
                      href={section.href}
                      className="inline-flex items-center rounded-lg bg-burgundy-700 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      Open module
                      <span className="ml-2" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  ) : (
                    <span className="inline-flex cursor-not-allowed rounded-lg border border-(--border) px-4 py-2 text-sm text-(--muted-foreground)">
                      Backend API unavailable
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
