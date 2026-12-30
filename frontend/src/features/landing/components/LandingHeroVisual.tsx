
"use client";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import type { LandingScrollScene } from "@/features/landing/data/landing.data";

interface LandingHeroVisualProps {
  scene: LandingScrollScene;
}

export function LandingHeroVisual({ scene }: LandingHeroVisualProps) {
  return (
    <div className="relative z-20 mx-auto w-full max-w-[560px] px-2 [perspective:1500px] sm:px-4">
      {/* Burgundy ambient lighting */}
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#ad657b]/35 blur-[85px] motion-safe:animate-[hms-glow_7s_ease-in-out_infinite]" />

      <div className="pointer-events-none absolute -right-5 top-10 h-44 w-44 rounded-full bg-[#854057]/40 blur-[75px]" />

      {/* Medical orbit rings */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(76vw,370px)] w-[min(76vw,370px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20 motion-safe:animate-[hms-orbit_55s_linear_infinite] motion-reduce:animate-none" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(60vw,285px)] w-[min(60vw,285px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d99aaa]/35 motion-safe:animate-[hms-orbit-reverse_40s_linear_infinite] motion-reduce:animate-none" />

      {/* Main glass hospital workspace */}
      <div
        key={scene.id}
        className="hms-glass-strong relative z-10 overflow-hidden rounded-[1.6rem] border border-[#d99aaa]/40 bg-[#24131d]/95 p-3 text-white shadow-[0_30px_75px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] motion-safe:animate-[hms-scene-in_800ms_cubic-bezier(0.22,1,0.36,1)_both] sm:rounded-[2rem] sm:p-4"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-[#854057]/30" />

        {/* Workspace heading */}
        <div className="relative z-20 flex items-center justify-between border-b border-white/20 bg-[#170d13]/80 p-2 rounded-2xl">
          <div className="flex min-w-0 items-center  gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d99aaa]/40 bg-[#854057]/50 text-[#f5dce3] shadow-lg sm:h-11 sm:w-11">
              <DashboardIcon name="hospital" size={22} />
            </div>

            <div className="min-w-0 ">
              <p className="truncate text-xs font-extrabold text-white  sm:text-sm">
                Hospital Workspace
              </p>
              <p className="mt-0.5 truncate text-[9px] font-medium text-white/75 sm:text-[10px]">
                Connected healthcare environment
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-[#d99aaa]/45 bg-[#854057]/55 px-3 py-1.5 text-[9px] font-extrabold tracking-wider text-[#f5dce3] shadow-lg sm:text-[10px]">
            HMS
          </span>
        </div>

        {/* 3D medical stage */}
        <div className="relative flex h-[clamp(250px,36svh,320px)] items-center justify-center overflow-hidden">
          {/* Stage lighting and floor shadow */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 h-12 w-[68%] -translate-x-1/2 rounded-[50%] bg-[#ad657b]/35 blur-2xl" />

          <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#854057]/40 blur-3xl sm:h-56 sm:w-56" />

          <div className="pointer-events-none absolute h-[min(58vw,260px)] w-[min(58vw,260px)] rounded-full border border-dashed border-white/20 motion-safe:animate-[hms-orbit_50s_linear_infinite] motion-reduce:animate-none" />

          <div className="pointer-events-none absolute h-[min(45vw,210px)] w-[min(45vw,210px)] rounded-full border border-[#d99aaa]/35 motion-safe:animate-[hms-orbit-reverse_35s_linear_infinite] motion-reduce:animate-none" />

          {/* 3D doctor illustration */}
          <div
            key={`${scene.id}-doctor`}
            className="hms-doctor-stage relative z-20 h-[270px] w-[220px] origin-center scale-[0.88] motion-safe:animate-[hms-doctor-enter_900ms_cubic-bezier(0.22,1,0.36,1)_both] sm:scale-100"
            role="img"
            aria-label="Decorative 3D doctor illustration"
          >
            {/* Doctor shadow */}
            <div className="absolute bottom-2 left-1/2 h-7 w-40 -translate-x-1/2 rounded-full bg-black/45 blur-xl" />

            {/* Doctor body */}
            <div className="absolute bottom-4 left-1/2 h-[135px] w-[165px] -translate-x-1/2 rounded-t-[75px] rounded-b-[24px] border border-white/45 bg-gradient-to-br from-white via-[#f0eeed] to-[#b9b4b6] shadow-[0_22px_45px_rgba(0,0,0,0.45)]">
              {/* Coat lapels */}
              <div className="absolute left-[37px] top-0 h-[80px] w-[40px] -skew-x-12 border-r border-[#c3c0c1] bg-white/90" />

              <div className="absolute right-[37px] top-0 h-[80px] w-[40px] skew-x-12 border-l border-[#c3c0c1] bg-white/90" />

              {/* Burgundy shirt */}
              <div className="absolute left-1/2 top-0 h-[100px] w-[44px] -translate-x-1/2 bg-gradient-to-b from-[#854057] to-[#451829]" />

              {/* Burgundy stethoscope */}
              <div className="absolute left-1/2 top-[27px] h-[65px] w-[49px] -translate-x-1/2 rounded-b-[25px] border-x-[3px] border-b-[3px] border-[#854057]" />

              <div className="absolute left-1/2 top-[87px] h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#ad657b] bg-[#f0c4d0]" />

              {/* Coat pocket */}
              <div className="absolute right-[19px] top-[70px] h-9 w-8 rounded-b-lg border border-[#b9b4b6] bg-white/75" />

              {/* Coat buttons */}
              <div className="absolute left-1/2 top-[70px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#854057]" />

              <div className="absolute left-1/2 top-[91px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#ad657b]" />
            </div>

            {/* Neck */}
            <div className="absolute left-1/2 top-[89px] z-10 h-[29px] w-[37px] -translate-x-1/2 rounded-b-xl bg-[#c98f76]" />

            {/* Ears */}
            <div className="absolute left-[48px] top-[48px] z-20 h-7 w-4 rounded-full bg-[#c98f76]" />

            <div className="absolute right-[48px] top-[48px] z-20 h-7 w-4 rounded-full bg-[#c98f76]" />

            {/* Head */}
            <div className="absolute left-1/2 top-[20px] z-20 h-[91px] w-[76px] -translate-x-1/2 rounded-[42%_42%_45%_45%] border border-[#a96f5d]/40 bg-gradient-to-br from-[#e3b197] via-[#c98f76] to-[#a96f5d] shadow-[inset_-8px_-5px_15px_rgba(80,35,25,0.15)]">
              {/* Hair */}
              <div className="absolute -top-2 left-0 h-[32px] w-full rounded-t-[35px] rounded-b-[15px] bg-gradient-to-br from-[#373039] to-[#17151a]" />

              <div className="absolute -left-1 top-[10px] h-8 w-5 rounded-full bg-[#29252c]" />

              <div className="absolute -right-1 top-[10px] h-8 w-5 rounded-full bg-[#29252c]" />

              {/* Eyes */}
              <div className="absolute left-[17px] top-[43px] h-1.5 w-2 rounded-full bg-[#33262a]" />

              <div className="absolute right-[17px] top-[43px] h-1.5 w-2 rounded-full bg-[#33262a]" />

              {/* Smile */}
              <div className="absolute bottom-[17px] left-1/2 h-2 w-5 -translate-x-1/2 rounded-b-full border-b-2 border-[#824c46]" />
            </div>

            {/* Doctor ID badge */}
            <div className="absolute bottom-[65px] right-[34px] z-30 flex h-8 w-7 items-center justify-center rounded-md border border-[#d99aaa] bg-white text-[#68263d] shadow-lg">
              <DashboardIcon name="hospital" size={15} />
            </div>
          </div>

          {/* Floating appointment card */}
          <div className="absolute left-0 top-[12%] z-30 w-[112px] rounded-xl border border-white/25 bg-[#301c27]/95 p-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl motion-safe:animate-[hms-float_5s_ease-in-out_infinite] sm:left-1 sm:w-[135px] sm:p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#d99aaa]/30 bg-[#854057]/55 text-[#f5dce3] sm:h-7 sm:w-7">
                <DashboardIcon name="calendar" size={14} />
              </div>

              <span className="text-[8px] font-extrabold text-white sm:text-[9px]">
                Appointments
              </span>
            </div>

            <div className="mt-2.5 h-1.5 rounded-full bg-white/20">
              <div className="h-full w-3/4 rounded-full bg-[#d99aaa]" />
            </div>

            <p className="mt-1.5 text-[8px] font-medium text-white/75 sm:text-[9px]">
              Scheduling workspace
            </p>
          </div>

          {/* Floating departments card */}
          <div className="absolute right-0 top-[21%] z-30 w-[112px] rounded-xl border border-white/25 bg-[#301c27]/95 p-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl motion-safe:animate-[hms-float-reverse_6s_ease-in-out_infinite] sm:right-1 sm:w-[135px] sm:p-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#d99aaa]/30 bg-[#854057]/55 text-[#f5dce3] sm:h-7 sm:w-7">
                <DashboardIcon name="users" size={14} />
              </div>

              <span className="text-[8px] font-extrabold text-white sm:text-[9px]">
                Departments
              </span>
            </div>

            <div className="mt-2.5 flex gap-1.5">
              <span className="h-4 flex-1 rounded-md bg-[#854057]" />
              <span className="h-4 flex-1 rounded-md bg-[#ad657b]" />
              <span className="h-4 flex-1 rounded-md bg-white/25" />
            </div>

            <p className="mt-1.5 text-[8px] font-medium text-white/75 sm:text-[9px]">
              Connected services
            </p>
          </div>

          {/* Floating hospital marker */}
          <div className="absolute bottom-[10%] left-[5%] z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-[#854057] text-white shadow-xl backdrop-blur-xl motion-safe:animate-[hms-float_6s_ease-in-out_infinite] sm:h-11 sm:w-11">
            <DashboardIcon name="hospital" size={20} />
          </div>

          {/* Floating security card */}
          <div className="absolute bottom-[9%] right-[3%] z-30 flex items-center gap-1.5 rounded-lg border border-[#d99aaa]/40 bg-[#301c27]/95 px-2.5 py-2 text-white shadow-xl backdrop-blur-xl motion-safe:animate-[hms-float-reverse_7s_ease-in-out_infinite] sm:gap-2 sm:px-3">
            <DashboardIcon name="shield" size={15} className="text-[#f0c4d0]" />
            <span className="text-[8px] font-bold text-white sm:text-[9px]">
              Secure workspace
            </span>
          </div>
        </div>

        {/* Scene caption */}
        <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#170d13]/80 px-3 py-2.5 shadow-inner sm:px-4 sm:py-3">
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#f0c4d0] to-[#854057]" />

          <div className="pl-2">
            <p className="text-[8px] font-extrabold tracking-[0.18em] text-[#f0c4d0] sm:text-[9px]">
              {scene.eyebrow.toUpperCase()}
            </p>

            <h2 className="mt-1 text-sm font-extrabold text-white sm:text-base">
              {scene.visualTitle}
            </h2>

            <p className="mt-1 text-[10px] leading-4 font-medium text-white/80 sm:text-xs sm:leading-5">
              {scene.visualDescription}
            </p>
          </div>
        </div>
      </div>

      {/* Floating decorative Burgundy markers */}
      <div className="absolute -right-2 -top-3 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-[#854057] text-white shadow-xl motion-safe:animate-[hms-float_5s_ease-in-out_infinite] sm:-right-4 sm:-top-4 sm:h-12 sm:w-12">
        <DashboardIcon name="sparkles" size={21} />
      </div>

      <div className="absolute -bottom-2 -left-2 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-[#ad657b] text-white shadow-xl motion-safe:animate-[hms-float-reverse_6s_ease-in-out_infinite] sm:-bottom-3 sm:-left-4 sm:h-11 sm:w-11">
        <DashboardIcon name="activity" size={19} />
      </div>
    </div>
  );
}
