
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

export function LandingCTA() {
  return (
    <section className="relative flex h-full min-h-0 w-full items-center justify-center overflow-hidden bg-transparent px-4 py-3 text-white sm:px-8 sm:py-4 lg:px-10">
      {/* Atmospheric lighting that blends into the shared card */}
      <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full g-sage-400/25 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full g-sage-400/15 blur-[110px]" />

      {/* Subtle decorative rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-85 w-85 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] sm:h-110 sm:w-110" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-65 w-65 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c3d1ae]/10 sm:h-87.5 sm:w-87.5" />

      <div className="relative mx-auto w-full max-w-3xl text-center">
        {/* Hospital icon */}
        <div className="group mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#dce8cc]/35 bg-linear-to-br from-[#854057] to-[#572033] text-[#dce8cc] shadow-[0_6px_0_#451829,0_14px_25px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-500 hover:-translate-y-2 hover:rotate-3 hover:shadow-[0_10px_0_#451829,0_22px_30px_rgba(0,0,0,0.3)] sm:h-16 sm:w-16">
          <DashboardIcon name="hospital" size={30} />
        </div>

        {/* Heading */}
        <span className="mt-5 inline-flex rounded-full border border-[#c3d1ae]/30 bg-[#c3d1ae]/10 px-4 py-1.5 text-[9px] font-extrabold tracking-[0.18em] text-[#dce8cc] sm:text-[10px]">
          YOUR HOSPITAL WORKSPACE
        </span>

        <h2 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl lg:text-5xl">
          Bring your hospital
          <span className="mt-1 block text-[#c3d1ae]">
            workspace together.
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">
          Access your HMS workspace and manage your responsibilities through
          one centralized platform.
        </p>

        {/* Sign-in action */}
        <Link
          href="/auth/login"
          className="group mt-7 inline-flex items-center gap-3 rounded-xl border border-white/70 bg-[#f5f0f1] px-6 py-3 text-xs font-extrabold text-burgundy-700] shadow-[0_5px_0_#451829,0_12px_24px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#dce8cc] hover:bg-[#dce8cc] hover:shadow-[0_7px_0_#451829,0_17px_28px_rgba(0,0,0,0.28)] active:translate-y-1 active:shadow-[0_2px_0_#451829] sm:px-7 sm:py-3.5 sm:text-sm"
        >
          Sign in to HMS

          <DashboardIcon
            name="arrow"
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        {/* Bottom accent */}
        <div className="mx-auto mt-8 flex items-center justify-center gap-2">
          <span className="h-1 w-8 rounded-full bg-[#c3d1ae]" />
          <span className="h-1 w-2 rounded-full bg-white/40" />
          <span className="h-1 w-2 rounded-full bg-white/20" />
        </div>
      </div>
    </section>
  );
}
