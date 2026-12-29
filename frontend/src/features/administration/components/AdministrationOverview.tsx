
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface AdministrationArea {
  title: string;
  description: string;
  href: string;
  status: "Available" | "API required";
}

const areas: AdministrationArea[] = [
  {
    title: "Departments",
    description:
      "Create, view and manage hospital departments and their staff memberships.",
    href: "/dashboard/administration/departments",
    status: "Available",
  },
  {
    title: "Users",
    description:
      "Manage staff accounts, user details and account administration.",
    href: "/dashboard/administration/users",
    status: "API required",
  },
  {
    title: "Roles & permissions",
    description:
      "Review role definitions and manage permission assignments.",
    href: "/dashboard/administration/roles",
    status: "API required",
  },
  {
    title: "Audit logs",
    description:
      "Review administrative activity and maintain an audit history.",
    href: "/dashboard/administration/audit-logs",
    status: "API required",
  },
];

export function AdministrationOverview() {
  return (
    <section
      aria-label="Administration sections"
      className="grid gap-4 sm:grid-cols-2"
    >
      {areas.map((area) => {
        const isAvailable = area.status === "Available";

        return (
          <Link
            key={area.href}
            href={area.href}
            className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2"
          >
            <Card
              className="h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:border-(--primary) group-hover:shadow-lg"
              title={area.title}
              description={area.description}
              action={
                <Badge variant={isAvailable ? "success" : "warning"}>
                  {area.status}
                </Badge>
              }
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-(--primary)">
                Open section
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Card>
          </Link>
        );
      })}
    </section>
  );
}
