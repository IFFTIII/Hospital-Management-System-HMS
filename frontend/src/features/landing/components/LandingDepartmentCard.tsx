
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
    <article className="group flex min-h-24 items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-xl transition-all duration-300 hover:translate-x-1 hover:border-[#c3d1ae]/40 hover:bg-white/12">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c3d1ae]/15 text-[#d4e0c1]">
        <DashboardIcon name={department.icon} size={21} />
      </span>

      <div className="min-w-0">
        <h3 className="text-sm font-bold text-white">
          {department.name}
        </h3>
        <p className="mt-1 text-xs leading-5 text-white/60">
          {department.description}
        </p>
      </div>

      <span className="ml-auto shrink-0 text-xs font-bold text-white/40">
        {String(index + 1).padStart(2, "0")}
      </span>
    </article>
  );
}
