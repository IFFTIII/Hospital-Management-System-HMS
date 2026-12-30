
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

export function LandingCTA() {
  return (
    <section className="px-5 pb-24 sm:px-8 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-burgundy-700 px-6 py-16 text-center text-white shadow-2xl shadow-burgundy/15 sm:px-12">
        <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full text-burgundy-400/30 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full text-burgundy-500/25 blur-[90px]" />

        <div className="relative mx-auto max-w-2xl">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#d4e0c1]">
            <DashboardIcon name="hospital" size={27} />
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Bring your hospital
            <span className="block text-burgundy-400">
              workspace together.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/75 sm:text-base">
            Access your HMS workspace and manage your responsibilities through
            one centralized platform.
          </p>

          <Link
            href="/auth/login"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-burgundy-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5f0f1]"
          >
            Sign in to HMS
            <DashboardIcon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
