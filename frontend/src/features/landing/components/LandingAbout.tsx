
import { landingBenefits } from "../data/landing.data";
import { LandingBenefitCard } from "./LandingBenefitCard";

export function LandingAbout() {
  return (
    <section className="relative flex h-full min-h-0 w-full items-center overflow-hidden bg-transparent py-3 text-white sm:py-4">
      {/* Shared Burgundy card atmosphere */}
      <div className="pointer-events-none absolute -right-40 -top-32 h-96 w-96 rounded-full bg-burgundy-400/20 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-burgundy-400/10 blur-[100px]" />

      <div className="relative mx-auto grid h-full min-h-0 w-full max-w-7xl grid-cols-1 items-center gap-4 overflow-hidden px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-10">
        {/* About introduction */}
        <div className="flex min-h-0 flex-col justify-center">
          <span className="inline-flex w-fit rounded-full border border-[#c3d1ae]/30 bg-[#c3d1ae]/10 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.15em] text-[#dce8cc] sm:px-4 sm:py-2 sm:text-[10px]">
            WHY HMS
          </span>

          <h2 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight text-white sm:mt-4 sm:text-3xl lg:text-4xl">
            A more organized
            <span className="block text-[#c3d1ae]">
              approach to healthcare management.
            </span>
          </h2>

          <p className="mt-3 max-w-lg text-xs leading-6 text-white/75 sm:mt-4 sm:text-sm sm:leading-7">
            From administration to everyday hospital operations, a
            consistent digital workspace can help teams work with clearer
            processes and better coordination.
          </p>

          {/* Decorative identity line */}
          <div className="mt-5 flex items-center gap-2">
            <span className="h-1 w-10 rounded-full bg-[#c3d1ae]" />
            <span className="h-1 w-2 rounded-full bg-white/50" />
            <span className="h-1 w-2 rounded-full bg-white/25" />
          </div>
        </div>

        {/* Benefits cards */}
        <div className="flex min-h-0 flex-col justify-center gap-2.5 sm:gap-3">
          {landingBenefits.map((benefit) => (
            <LandingBenefitCard
              key={benefit.id}
              benefit={benefit}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
