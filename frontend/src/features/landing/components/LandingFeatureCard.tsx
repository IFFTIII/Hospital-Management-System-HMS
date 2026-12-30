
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
    <article className="group relative flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#854057] via-[#79364d] to-[#572033] p-2.5 shadow-[0_5px_0_#451829,0_12px_25px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#c3d1ae]/70 hover:shadow-[0_8px_0_#451829,0_20px_35px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.3)] sm:rounded-3xl sm:p-3 lg:p-4">
      {/* Burgundy and sage lighting */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#96aa84]/20 blur-3xl transition-all duration-500 group-hover:bg-[#96aa84]/35" />

      <div className="pointer-events-none absolute -bottom-16 -left-12 h-32 w-32 rounded-full bg-[#ad657b]/25 blur-3xl transition-all duration-500 group-hover:bg-[#ad657b]/40" />

      {/* Gloss reflection */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

      {/* Subtle glass highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.06] via-transparent to-black/[0.08] opacity-80" />

      <div className="relative flex h-full min-h-0 min-w-0 flex-col">
        {/* Icon and feature number */}
        <div className="flex shrink-0 items-center justify-between gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#dce8cc]/30 bg-[#96aa84]/20 text-[#dce8cc] shadow-[0_4px_0_rgba(0,0,0,0.2),0_7px_14px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:border-[#dce8cc]/60 group-hover:bg-[#96aa84] group-hover:text-[#34202a] group-hover:shadow-[0_5px_0_#657a55,0_10px_18px_rgba(0,0,0,0.2)] sm:h-10 sm:w-10">
            <DashboardIcon name={feature.icon} size={19} />
          </div>

          <span className="rounded-full border border-white/20 bg-[#451829]/30 px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#dce8cc] shadow-sm sm:text-[9px]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Feature content */}
        <div className="mt-2 min-h-0">
          <h3 className="line-clamp-2 text-xs leading-snug font-extrabold tracking-tight text-white sm:text-sm lg:text-base">
            {feature.title}
          </h3>

          <p className="mt-1.5 line-clamp-3 text-[10px] leading-[1.45] text-white/80 sm:text-xs sm:leading-relaxed lg:mt-2">
            {feature.description}
          </p>
        </div>

        {/* Animated bottom accent */}
        <div className="mt-auto flex shrink-0 items-center gap-1.5 pt-2">
          <span className="h-1 w-5 rounded-full bg-[#c3d1ae] shadow-[0_0_8px_rgba(195,209,174,0.3)] transition-all duration-300 group-hover:w-9 group-hover:bg-white" />
          <span className="h-1 w-1 rounded-full bg-white/45" />
          <span className="h-1 w-1 rounded-full bg-white/25" />
        </div>
      </div>
    </article>
  );
}
