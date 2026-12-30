
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { landingDepartments } from "../data/landing.data";
import { LandingDepartmentCard } from "./LandingDepartmentCard";

export function LandingDepartments() {
  return (
    <section
      id="departments"
      className="relative isolate overflow-hidden bg-burgundy-700 py-24 text-white"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-burgundy-400/25 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10">
        <div>
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.15em] text-[#d4e0c1]">
            CONNECTED HOSPITAL SERVICES
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Designed around
            <span className="block text-[#c3d1ae]">
              hospital departments.
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-white/75">
            Hospital operations involve multiple teams and responsibilities.
            HMS provides a foundation for organizing workflows across
            departments within a common management environment.
          </p>

          <Link
            href="/auth/login"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-burgundy-700 transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5f0f1]"
          >
            Enter hospital workspace
            <DashboardIcon
              name="arrow"
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
