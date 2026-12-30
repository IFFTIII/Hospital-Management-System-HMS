
import { DashboardIcon } from "./DashboardIcon";

import type { DashboardIconName } from "./DashboardIcon";

interface DashboardPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: DashboardIconName;
}

export function DashboardPageHero({
  eyebrow,
  title,
  description,
  icon,
}: DashboardPageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-burgundy-700 text-white shadow-xl shadow-black/20">
      {/* Decorative background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 z-0 h-64 w-64 rounded-full bg-burgundy-400/40 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 z-0 h-56 w-56 rounded-full bg-sage-500/25 blur-3xl"
      />

      <div className="relative z-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white shadow-inner backdrop-blur-md">
          <DashboardIcon name={icon} size={30} />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-white/85">
            {eyebrow}
          </p>

          <h2 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {title}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
