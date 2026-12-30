
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

import type { LandingFeature } from "../data/landing.data";

interface LandingFeatureCardProps {
  feature: LandingFeature;
  index: number;
}

export function LandingFeatureCard({
  feature,
  index,
}: LandingFeatureCardProps) {
  return (
    <article className="hms-glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 hover:border-burgundy-400/40 hover:shadow-xl">
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sage-500/10 blur-2xl transition-all duration-500 group-hover:bg-burgundy-400/15" />

      <div className="relative flex flex-1 flex-col">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-burgundy-400/20 bg-burgundy-700/10 text-burgundy-400 transition-all duration-300 group-hover:scale-105 group-hover:bg-burgundy-700 group-hover:text-white">
          <DashboardIcon name={feature.icon} size={25} />
        </div>

        <p className="mt-7 text-xs font-bold tracking-widest text-sage-500">
          FEATURE {String(index + 1).padStart(2, "0")}
        </p>

        <h3 className="mt-2 text-lg font-extrabold">
          {feature.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-(--muted)">
          {feature.description}
        </p>
      </div>
    </article>
  );
}
