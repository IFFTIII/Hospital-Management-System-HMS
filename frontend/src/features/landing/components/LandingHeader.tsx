
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { landingNavigation } from "../data/landing.data";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--glass-border) bg-(--background)/90 shadow-sm backdrop-blur-2xl">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-burgundy-700 text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <DashboardIcon name="hospital" size={25} />
          </span>

          <span>
            <span className="block text-base font-extrabold text-(--foreground)">
              HMS
            </span>
            <span className="hidden text-[10px] font-semibold tracking-[0.13em] text-(--muted) sm:block">
              HOSPITAL MANAGEMENT
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {landingNavigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition-colors hover:text-(--primary) ${
                index === 0 ? "text-(--primary)" : "text-(--muted)"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/auth/login"
            className="rounded-xl px-3 py-2.5 text-sm font-bold text-(--foreground) transition-colors hover:bg-(--glass-surface) sm:px-4"
          >
            Sign in
          </Link>

          <Link
            href="/auth/signup"
            className="rounded-xl bg-burgundy-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7c304b] sm:px-5"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
