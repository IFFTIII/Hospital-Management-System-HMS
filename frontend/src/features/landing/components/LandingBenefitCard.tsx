
import type { LandingBenefit } from "../data/landing.data";

interface LandingBenefitCardProps {
  benefit: LandingBenefit;
}

export function LandingBenefitCard({
  benefit,
}: LandingBenefitCardProps) {
  return (
    <article className="hms-glass group flex gap-5 rounded-2xl p-6 transition-all duration-300 hover:border-burgundy-400/35 hover:shadow-lg">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-burgundy-700 text-sm font-extrabold text-white shadow-lg shadow-burgundy-700/20 transition-transform duration-300 group-hover:scale-105">
        {benefit.number}
      </span>

      <div>
        <h3 className="text-base font-extrabold">
          {benefit.title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-(--muted)">
          {benefit.description}
        </p>
      </div>
    </article>
  );
}
