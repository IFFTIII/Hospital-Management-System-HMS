
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

import type { LandingDepartment } from "../data/landing.data";

interface LandingDepartmentCardProps {
  department: LandingDepartment;
  index: number;
}

export function LandingDepartmentCard({
  department,
  index,
}: LandingDepartmentCardProps) {
  return (
    <article className="group relative flex min-h-24 min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#854057] via-[#79364d] to-[#572033] p-3 shadow-[0_5px_0_#451829,0_12px_22px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c3d1ae]/60 hover:shadow-[0_8px_0_#451829,0_18px_30px_rgba(0,0,0,0.3)] sm:gap-4 sm:p-4 lg:p-5">
      {/* Atmospheric lighting */}
      <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-[#96aa84]/20 blur-3xl transition-all duration-500 group-hover:bg-[#96aa84]/35" />

      <div className="pointer-events-none absolute -bottom-12 -left-10 h-24 w-24 rounded-full bg-[#ad657b]/25 blur-3xl transition-all duration-500 group-hover:bg-[#ad657b]/40" />

      {/* Top reflection */}
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

      {/* Department icon */}
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dce8cc]/30 bg-[#96aa84]/20 text-[#dce8cc] shadow-[0_4px_0_rgba(0,0,0,0.2),0_8px_14px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:border-[#dce8cc]/60 group-hover:bg-[#96aa84] group-hover:text-[#34202a] sm:h-11 sm:w-11 sm:rounded-2xl">
        <DashboardIcon name={department.icon} size={21} />
      </span>

      {/* Department information */}
      <div className="relative min-w-0 flex-1">
        <h3 className="text-xs leading-snug font-extrabold text-white sm:text-sm">
          {department.name}
        </h3>

        <p className="mt-1 text-[10px] leading-relaxed text-white/75 sm:text-xs sm:leading-5">
          {department.description}
        </p>
      </div>

      {/* Department number */}
      <span className="relative ml-auto shrink-0 self-start rounded-full border border-white/15 bg-[#451829]/30 px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#dce8cc] sm:self-center sm:text-[9px]">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Bottom accent */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-0 rounded-full bg-gradient-to-r from-[#c3d1ae] to-[#96aa84] transition-all duration-500 group-hover:w-full" />
    </article>
  );
}
-