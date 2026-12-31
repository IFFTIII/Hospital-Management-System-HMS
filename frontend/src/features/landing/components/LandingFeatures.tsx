
import { landingFeatures } from "../data/landing.data";
import { LandingFeatureCard } from "./LandingFeatureCard";

export function LandingFeatures() {
  return (
    <section className="relative flex h-full min-h-0 w-full overflow-hidden bg-transparent py-3 text-white sm:py-4">
      {/* Subtle section lighting that complements the shared card */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-burgundy-400/20 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sage-400/10 blur-[100px]" />

      <div className="relative mx-auto flex h-full min-h-0 w-full max-w-7xl flex-col px-4 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mx-auto mb-3 w-full max-w-2xl shrink-0 text-center sm:mb-4">
          <span className="inline-flex rounded-full border border-[#c3d1ae]/30 bg-[#c3d1ae]/10 px-3 py-1 text-[9px] font-extrabold tracking-[0.15em] text-[#dce8cc] sm:text-[10px]">
            PLATFORM FEATURES
          </span>

          <h2 className="mt-2 text-xl leading-tight font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
            One platform.
            <span className="block text-[#c3d1ae]">
              Multiple hospital workflows.
            </span>
          </h2>

          <p className="mx-auto mt-1.5 max-w-xl text-[10px] leading-4 text-white/75 sm:text-xs sm:leading-5">
            Bring essential hospital functions into a unified environment
            designed to support better coordination and management.
          </p>
        </div>

        {/* Responsive feature cards */}
        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-2 pb-1 sm:gap-3 lg:grid-cols-3 lg:grid-rows-2 lg:gap-4">
          {landingFeatures.map((feature, index) => (
            <LandingFeatureCard
              key={feature.id}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
