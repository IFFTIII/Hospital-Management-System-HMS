"use client";

import Link from "next/link";

const actions = [
  {
    title: "Appointments",
    description: "View your appointments",
    href: "/dashboard/appointments",
  },
  {
    title: "Patient Queue",
    description: "Check waiting patients",
    href: "/dashboard/doctor#queue",
  },
  {
    title: "Patient Search",
    description: "Find a patient record",
    href: "/dashboard/doctor#patient-search",
  },
  {
    title: "Consultations",
    description: "Open clinical workspace",
    href: "/dashboard/doctor#consultation",
  },
];

export function DoctorQuickActions() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-(--foreground)">
        Quick actions
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="rounded-2xl border border-(--border) bg-(--surface) p-4 transition hover:bg-(--surface-hover)"
          >
            <h3 className="font-semibold text-(--foreground)">
              {action.title}
            </h3>

            <p className="mt-1 text-sm text-(--muted-foreground)">
              {action.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}