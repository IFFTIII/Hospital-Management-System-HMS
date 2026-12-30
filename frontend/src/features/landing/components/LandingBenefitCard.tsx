
import type { LandingBenefit } from "../data/landing.data";

interface LandingBenefitCardProps {
  benefit: LandingBenefit;
}

export function LandingBenefitCard({
  benefit,
}: LandingBenefitCardProps) {
  return (
    <article className="group relative flex min-w-0 gap-3 overflow-hidden rounded-2xl border border-white/20 bg-linear-to-br from-[#854057] via-[#79364d] to-[#572033] p-3 shadow-[0_5px_0_#451829,0_12px_24px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c3d1ae]/60 hover:shadow-[0_8px_0_#451829,0_18px_30px_rgba(0,0,0,0.3)] sm:gap-4 sm:rounded-3xl sm:p-4 lg:p-5">
      {/* Burgundy and sage lighting */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sage-400/20 blur-3xl transition-all duration-500 group-hover:bg-sage-400/35" />

      <div className="pointer-events-none absolute -bottom-12 -left-10 h-24 w-24 rounded-full bg-burgundy-400/25 blur-3xl transition-all duration-500 group-hover:bg-burgundy-400/40" />

      {/* Gloss reflection */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent" />

      {/* Benefit number */}
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dce8cc]/30 bg-sage-400/20 text-xs font-extrabold text-[#dce8cc] shadow-[0_4px_0_rgba(0,0,0,0.2),0_8px_14px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:border-[#dce8cc]/60 group-hover:bg-sage-400 group-hover:text-[#34202a] sm:h-12 sm:w-12 sm:rounded-2xl sm:text-sm">
        {benefit.number}
      </span>

      {/* Benefit content */}
      <div className="relative min-w-0 flex-1">
        <h3 className="text-sm leading-snug font-extrabold text-white sm:text-base">
          {benefit.title}
        </h3>

        <p className="mt-1.5 text-[11px] leading-relaxed text-white/80 sm:mt-2 sm:text-sm sm:leading-6">
          {benefit.description}
        </p>

        {/* Small accent */}
        <div className="mt-3 h-1 w-7 rounded-full bg-[#c3d1ae] transition-all duration-300 group-hover:w-12" />
      </div>
    </article>
  );
}
