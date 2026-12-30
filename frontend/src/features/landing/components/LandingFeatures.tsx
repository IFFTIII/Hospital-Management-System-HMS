
import { landingFeatures } from "../data/landing.data";
import { LandingFeatureCard } from "./LandingFeatureCard";

export function LandingFeatures() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-sage-500/25 bg-sage-500/10 px-4 py-2 text-[11px] font-extrabold tracking-[0.15em] text-sage-500">
            PLATFORM FEATURES
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            One platform.
            <span className="block text-burgundy-400">
              Multiple hospital workflows.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-(--muted) sm:text-base">
            Bring essential hospital functions into a unified environment
            designed to support better coordination and management.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
