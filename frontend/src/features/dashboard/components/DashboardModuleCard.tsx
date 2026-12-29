
import Link from "next/link";

import type { DashboardNavigationItem } from "../types/dashboard-navigation.types";

import { DashboardIcon } from "./DashboardIcon";

interface DashboardModuleCardProps {
  module: DashboardNavigationItem;
}

export function DashboardModuleCard({
  module,
}: DashboardModuleCardProps) {
  return (
    <Link
      href={module.href}
      aria-label={`${module.title}: ${module.description}`}
      className="hms-glass group relative flex min-h-48 flex-col overflow-hidden rounded-2xl border border-(--glass-border) p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-(--primary)/30 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--primary)"
    >
      {/* Decorative ambient lighting */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-(--primary)/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Module icon */}
      <span className="relative flex size-12 items-center justify-center rounded-xl border border-(--primary)/15 bg-(--primary)/10 text-(--primary) transition-all duration-300 group-hover:rotate-[-4deg] group-hover:scale-105">
        <DashboardIcon name={module.icon} size={23} />
      </span>

      {/* Module information */}
      <div className="relative mt-5">
        <h3 className="text-sm font-bold text-(--foreground)">
          {module.title}
        </h3>

        <p className="mt-2 text-xs leading-6 text-(--muted)">
          {module.description}
        </p>
      </div>

      {/* Navigation indicator */}
      <span className="relative mt-auto flex items-center gap-2 pt-4 text-xs font-bold text-(--primary)">
        Open module

        <DashboardIcon
          name="arrow"
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
