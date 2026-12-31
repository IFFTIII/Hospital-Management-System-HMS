import Link from "next/link";

const actions = [
  { href: "/dashboard/appointments/new", label: "Book appointment", description: "Register a new consultation appointment." },
  { href: "/dashboard/reception/check-in", label: "Patient check-in", description: "Find an appointment and confirm arrival." },
  { href: "/dashboard/reception/queue", label: "Waiting queue", description: "View patients waiting for doctors." },
  { href: "/dashboard/reception/tokens", label: "Token desk", description: "View and print issued consultation tokens." },
];

export function ReceptionQuickActions() {
  return <div className="grid gap-3 sm:grid-cols-2">{actions.map((action) =>
    <Link key={action.href} href={action.href} className="rounded-2xl border border-(--border) bg-(--surface) p-5 transition hover:border-burgundy-500/50">
      <h3 className="font-semibold text-(--foreground)">{action.label}</h3><p className="mt-1 text-sm text-(--muted)">{action.description}</p>
    </Link>)}</div>;
}
