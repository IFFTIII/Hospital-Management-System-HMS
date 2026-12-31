
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { landingDepartments } from "../data/landing.data";
import { LandingDepartmentCard } from "./LandingDepartmentCard";

export function LandingDepartments() {
  return (
    <section className="relative isolate flex h-full min-h-0 w-full items-center overflow-hidden bg-transparent py-3 text-white sm:py-4">
      {/* Shared-card-compatible atmospheric lighting */}
      <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-burgundy-400/20 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-sage-400//10 blur-[100px]" />

      <div className="relative mx-auto grid h-full min-h-0 w-full max-w-7xl grid-cols-1 gap-4 overflow-hidden px-4 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10 lg:px-10">
        {/* Department introduction */}
        <div className="flex min-h-0 flex-col justify-center">
          <span className="inline-flex w-fit items-center rounded-full border border-[#c3d1ae]/30 bg-[#c3d1ae]/10 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.15em] text-[#dce8cc] sm:px-4 sm:py-2 sm:text-[10px]">
            CONNECTED HOSPITAL SERVICES
          </span>

          <h2 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight text-white sm:mt-4 sm:text-3xl lg:text-4xl">
            Designed around
            <span className="block text-[#c3d1ae]">
              hospital departments.
            </span>
          </h2>

          <p className="mt-3 max-w-lg text-xs leading-6 text-white/75 sm:mt-4 sm:text-sm sm:leading-7">
            Hospital operations involve multiple teams and responsibilities.
            HMS provides a foundation for organizing workflows across
            departments within a common management environment.
          </p>

          <Link
            href="/auth/login"
            className="group mt-4 inline-flex min-h-11 w-fit items-center gap-3 rounded-xl border border-white/20 bg-[#f5f0f1] px-4 py-2.5 text-xs font-extrabold text-burgundy-700 shadow-[0_5px_0_#451829,0_10px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_7px_0_#451829,0_14px_25px_rgba(0,0,0,0.25)] sm:mt-6 sm:px-5 sm:text-sm"
          >
            Enter hospital workspace

            <DashboardIcon
              name="arrow"
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Department cards */}
        <div className="grid min-h-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
          {landingDepartments.map((department, index) => (
            <LandingDepartmentCard
              key={department.id}
              department={department}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
