
"use client";

import Link from "next/link";

import { ThemeToggle } from "@/features/dashboard/components/ThemeToggle";
import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

interface LandingHeaderProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
  variant?: "landing" | "auth";
}

const navigationItems = [
  { label: "Home", index: 0 },
  { label: "Features", index: 1 },
  { label: "Departments", index: 2 },
  { label: "About", index: 3 },
];

export function LandingHeader({
  activeIndex,
  onNavigate,
  variant = "landing",
}: LandingHeaderProps) {
  const isAuthHeader = variant === "auth";

  return (
    <header className="relative z-50 flex h-20 w-full shrink-0 items-center px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl [perspective:1200px]">
        <div className="group relative flex h-[68px] items-center justify-between overflow-hidden rounded-2xl border border-[#d99aaa]/40 bg-gradient-to-br from-[#854057] via-[#68263d] to-[#451829] px-3 shadow-[0_12px_30px_rgba(0,0,0,0.35),0_5px_0_#351321,inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(0,0,0,0.42),0_6px_0_#351321,inset_0_1px_0_rgba(255,255,255,0.25)] sm:px-5 lg:px-7">
          {/* Glass reflections */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.13] via-transparent to-black/20" />
          <div className="pointer-events-none absolute -right-20 -top-24 h-48 w-48 rounded-full bg-[#d99aaa]/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-[10%] h-px w-[80%] bg-gradient-to-r from-transparent via-[#f0c4d0]/50 to-transparent" />

          {/* Brand */}
          <Link
            href="/"
            onClick={() => onNavigate(0)}
            className="relative z-10 flex min-w-0 shrink-0 items-center gap-2.5 rounded-xl outline-none transition-transform duration-300 hover:scale-[1.03] focus-visible:ring-2 focus-visible:ring-[#f0c4d0] sm:gap-3"
            aria-label="HMS Home"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-gradient-to-br from-[#d99aaa] to-[#ad657b] text-white shadow-[0_5px_12px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.45)] sm:h-11 sm:w-11">
              <DashboardIcon name="hospital" size={23} />
            </span>

            <span className="min-w-0">
              <span className="block truncate text-base font-black tracking-[0.08em] text-white sm:text-lg">
                HMS
              </span>
              <span className="hidden text-[8px] font-bold tracking-[0.16em] text-white/75 sm:block">
                HOSPITAL MANAGEMENT
              </span>
            </span>
          </Link>

          {/* Landing navigation */}
          {!isAuthHeader && (
            <nav
              aria-label="Main navigation"
              className="relative z-10 hidden items-center gap-1 lg:flex"
            >
              {navigationItems.map((item) => {
                const isActive = activeIndex === item.index;

                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => onNavigate(item.index)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative rounded-xl px-3.5 py-2.5 text-[12px] font-bold transition-all duration-300 xl:px-4 ${
                      isActive
                        ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                        : "text-white/75 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}

                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#f0c4d0] shadow-[0_0_9px_rgba(240,196,208,0.8)]" />
                    )}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Header actions */}
          <div className="relative z-10 flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Shared application theme toggle */}
            <div className="rounded-xl border border-white/20 bg-white/10 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <ThemeToggle />
            </div>

            {isAuthHeader ? (
              <Link
                href="/"
                className="rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-[10px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 sm:px-4 sm:text-xs"
              >
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true">←</span>
                  <span>Home</span>
                </span>
              </Link>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="rounded-xl px-2.5 py-2.5 text-[11px] font-bold text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0c4d0] sm:px-4 sm:text-xs"
                >
                  Sign in
                </Link>

                <button
                  type="button"
                  onClick={() => onNavigate(4)}
                  className="group/button relative overflow-hidden rounded-xl border border-white/35 bg-gradient-to-br from-[#f0c4d0] to-[#d99aaa] px-3 py-2.5 text-[10px] font-extrabold text-[#451829] shadow-[0_5px_12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.7)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4 sm:text-[11px]"
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    Get started
                    <span aria-hidden="true">→</span>
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/button:translate-x-full" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
