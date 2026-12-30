
import { landingBenefits } from "../data/landing.data";
import { LandingBenefitCard } from "./LandingBenefitCard";

export function LandingAbout() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span className="inline-flex rounded-full border border--sage-500/25 bg--sage-500/10 px-4 py-2 text-[11px] font-extrabold tracking-[0.15em] text-sage-500">
              WHY HMS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              A more organized
              <span className="block text-burgundy-400">
                approach to healthcare management.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-(--muted)">
              From administration to everyday hospital operations, a
              consistent digital workspace can help teams work with clearer
              processes and better coordination.
            </p>
          </div>

          <div className="space-y-4">
            {landingBenefits.map((benefit) => (
              <LandingBenefitCard
                key={benefit.id}
                benefit={benefit}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
