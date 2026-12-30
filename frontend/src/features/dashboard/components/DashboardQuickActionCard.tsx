
import Link from "next/link";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";

import { DashboardIcon } from "./DashboardIcon";

interface DashboardQuickActionCardProps {
  item: DashboardNavigationItem;
}

export function DashboardQuickActionCard({
  item,
}: DashboardQuickActionCardProps) {
  return (
    <Link
      href={item.href}
      aria-label={`${item.title}: ${item.description}`}
      className="hms-glass group relative flex min-h-28 items-center gap-4 overflow-hidden rounded-2xl border border-(--glass-border) p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-(--primary)/50 hover:bg-linear-to-r hover:from-(--primary)/15 hover:to-burgundy-600/10 hover:shadow-[0_12px_30px_rgba(104,38,61,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary) sm:p-5"
    >
      {/* Decorative hover lighting */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-8 size-24 rounded-full bg-(--primary)/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Action icon */}
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-(--primary)/15 bg-(--primary)/10 text-(--primary) transition-all duration-300 group-hover:scale-105 group-hover:rotate-[-4deg] group-hover:border-white/20 group-hover:bg-(--primary) group-hover:text-white">
        <DashboardIcon name={item.icon} size={22} />
      </span>

      {/* Action information */}
      <span className="relative min-w-0 flex-1">
        <span className="block text-sm font-bold text-(--foreground) transition-colors duration-300 group-hover:text-(--primary)">
          {item.title}
        </span>

        <span className="mt-1 block text-xs leading-5 text-(--muted)">
          {item.description}
        </span>
      </span>

      {/* Navigation indicator */}
      <span
        className="relative shrink-0 text-(--muted) transition-all duration-300 group-hover:translate-x-1 group-hover:text-(--primary)"
        aria-hidden="true"
      >
        <DashboardIcon name="arrow" size={17} />
      </span>
    </Link>
  );
}
