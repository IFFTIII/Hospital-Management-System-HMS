
import type { AuthUser } from "@/features/auth/types/auth.types";

import { DashboardIcon } from "./DashboardIcon";

interface DashboardWelcomeProps {
  user: AuthUser;
}

export function DashboardWelcome({ user }: DashboardWelcomeProps) {
  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  const firstName = user.first_name.trim() || fullName;

  const accountType = user.is_superuser
    ? "System administrator"
    : user.is_staff
      ? "Staff account"
      : "Account user";

  const initials =
    fullName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U";

  return (
    <section
      aria-labelledby="dashboard-welcome-heading"
      className="group relative isolate overflow-hidden rounded-3xl border border-[#9c526a]/40 bg-linear-to-br from-[#4b192c] via-burgundy-700 to-[#873d57] p-6 text-white shadow-[0_20px_55px_rgba(104,38,61,0.3)] transition-all duration-500 hover:shadow-[0_25px_65px_rgba(104,38,61,0.4)] sm:p-8 lg:p-10"
    >
      {/* Decorative background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 size-96 rounded-full bg-[#d99aaa]/20 blur-[100px] transition-all duration-700 group-hover:bg-[#d99aaa]/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 size-96 rounded-full bg-burgundy-400/25 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-black/10 via-transparent to-white/5"
      />

      <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        {/* Welcome content */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
              <DashboardIcon name="sparkles" size={14} />
              HOSPITAL MANAGEMENT SYSTEM
            </span>

            <span className="rounded-full border border-white/20 bg-black/10 px-3 py-2 text-[10px] font-bold tracking-wide text-white/90 backdrop-blur-md">
              {accountType}
            </span>
          </div>

          <h1
            id="dashboard-welcome-heading"
            className="mt-6 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Welcome back,
            <span className="mt-1 block text-[#f0c5d1]">
              {firstName}
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Your hospital workspace is ready. Access your management tools,
            account information, and the resources available to your role
            from one central dashboard.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white backdrop-blur-md">
              <span
                className={`size-2.5 rounded-full ${
                  user.is_active
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]"
                    : "bg-red-400"
                }`}
              />
              {user.is_active ? "Account active" : "Account inactive"}
            </span>

            <span className="inline-flex max-w-full items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white/80 backdrop-blur-md">
              <DashboardIcon name="user" size={14} />
              <span className="truncate">{user.email}</span>
            </span>
          </div>
        </div>

        {/* User identity card */}
        <div className="relative flex shrink-0 items-center gap-4 overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_12px_35px_rgba(35,5,17,0.2)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:bg-white/15 lg:min-w-64 lg:flex-col lg:items-center lg:justify-center lg:p-7 lg:text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-[#f0c5d1]/20 blur-2xl"
          />

          <div className="relative flex size-20 shrink-0 items-center justify-center rounded-3xl border border-white/30 bg-linear-to-br from-[#f0c5d1] to-[#c17b91] text-2xl font-black tracking-wide text-[#4b192c] shadow-[0_12px_30px_rgba(35,5,17,0.25)] ring-4 ring-white/10 transition-transform duration-500 group-hover:scale-105">
            {initials}
          </div>

          <div className="relative min-w-0 lg:w-full">
            <p className="truncate text-base font-extrabold text-white">
              {fullName}
            </p>

            <p className="mt-1.5 text-xs font-semibold text-[#f0c5d1]">
              {accountType}
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/65 lg:justify-center">
              <span className="size-1.5 rounded-full bg-[#f0c5d1]" />
              HMS Workspace
            </div>
          </div>
        </div>
      </div>

      {/* Bottom highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 bg-linear-to-r from-[#c17b91] via-[#f0c5d1] to-[#c17b91]"
      />
    </section>
  );
}
