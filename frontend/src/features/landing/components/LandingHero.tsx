
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { LandingHeroVisual } from "./LandingHeroVisual";

export function LandingHero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-burgundy-700 text-white"
    >
      <div className="pointer-events-none absolute -right-40 -top-48 h-130 w-130 rounded-full bg-burgundy-400/35 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-64 -left-32 h-130 w-130 rounded-full bg-burgundy-400/25 blur-[110px]" />

      <div className="relative mx-auto grid min-h-162.5 max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:py-24">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#a9c18e] shadow-[0_0_12px_#a9c18e]" />
            A connected hospital workspace
          </div>

          <h1 className="text-4xl leading-[1.12] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Better hospital
            <span className="block text-[#c3d1ae]">
              management starts
            </span>
            with better
            <span className="block">organization.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
            A centralized Hospital Management System designed to bring
            administrative, clinical and operational workflows together in one
            organized digital environment.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/auth/login"
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-burgundy-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5f0f1]"
            >
              Access your workspace
              <DashboardIcon
                name="arrow"
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#features"
              className="inline-flex min-h-13 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
            >
              Explore the platform
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/15 pt-7">
            <div className="flex items-center gap-2.5">
              <DashboardIcon name="shield" size={19} className="text-[#c3d1ae]" />
              <span className="text-xs font-semibold text-white/80">
                Access-controlled workspace
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <DashboardIcon name="hospital" size={19} className="text-[#c3d1ae]" />
              <span className="text-xs font-semibold text-white/80">
                Hospital-focused platform
              </span>
            </div>
          </div>
        </div>

        <LandingHeroVisual />
      </div>
    </section>
  );
}
