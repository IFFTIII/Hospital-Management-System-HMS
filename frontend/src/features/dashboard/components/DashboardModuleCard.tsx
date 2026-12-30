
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
      className="
        hms-glass group relative flex h-64 w-full min-w-0 flex-col
        overflow-hidden rounded-2xl border border-(--glass-border)
        p-5 shadow-sm
        transition-all duration-300
        hover:-translate-y-1 hover:border-burgundy-400/60
        hover:bg-linear-to-br hover:from-burgundy-700 hover:via-burgundy-800 hover:to-burgundy-950
        hover:shadow-[0_14px_35px_rgba(104,38,61,0.32)]
        focus-visible:outline-2 focus-visible:outline-offset-4
        focus-visible:outline-(--primary)
      "
    >
      {/* Decorative ambient lighting */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-8 -top-8 size-28
          rounded-full bg-(--primary)/15 opacity-0 blur-2xl
          transition-opacity duration-300 group-hover:opacity-100
        "
      />

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-16 -left-12 size-36
          rounded-full bg-sage-400/10 opacity-0 blur-3xl
          transition-opacity duration-300 group-hover:opacity-100
        "
      />

      {/* Module icon */}
      <span
        className="
          relative flex size-12 shrink-0 items-center justify-center
          rounded-xl border border-(--primary)/15
          bg-(--primary)/10 text-(--primary)
          transition-all duration-300
          group-hover:rotate-[-4deg] group-hover:scale-105
          group-hover:border-white/25 group-hover:bg-white/15
          group-hover:text-white
        "
      >
        <DashboardIcon name={module.icon} size={23} />
      </span>

      {/* Module information */}
      <div className="relative mt-5 min-h-0 flex-1">
        <h3
          className="
            line-clamp-2 text-sm font-bold leading-6
            text-(--foreground)
            transition-colors duration-300
            group-hover:text-white
          "
        >
          {module.title}
        </h3>

        <p
          className="
            mt-2 line-clamp-3 text-xs leading-5
            text-(--muted)
            transition-colors duration-300
            group-hover:text-white/80
          "
        >
          {module.description}
        </p>
      </div>

      {/* Navigation indicator */}
      <span
        className="
          relative mt-auto flex shrink-0 items-center gap-2
          border-t border-(--glass-border) pt-4
          text-xs font-bold text-(--primary)
          transition-colors duration-300
          group-hover:border-white/20 group-hover:text-white
        "
      >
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
