
import Link from "next/link";

import { DashboardIcon } from "./DashboardIcon";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";

interface DashboardQuickActionCardProps {
  item: DashboardNavigationItem;
}

export function DashboardQuickActionCard({
  item,
}: DashboardQuickActionCardProps) {
  return (
    <Link
      href={item.href}
      className="hms-glass group flex min-h-28 items-center gap-4 rounded-2xl border border-(--glass-border) p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-(--primary)/30 hover:bg-(--primary)/5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary) sm:p-5"
      aria-label={`${item.title}: ${item.description}`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-(--primary)/15 bg-(--primary)/10 text-(--primary) transition-transform duration-300 group-hover:scale-105">
        <DashboardIcon name={item.icon} size={22} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-(--foreground)">
          {item.title}
        </span>

        <span className="mt-1 block text-xs leading-5 text-(--muted)">
          {item.description}
        </span>
      </span>

      <span
        className="shrink-0 text-(--muted) transition-transform duration-300 group-hover:translate-x-1 group-hover:text-(--primary)"
        aria-hidden="true"
      >
        <DashboardIcon name="arrow" size={17} />
      </span>
    </Link>
  );
}
