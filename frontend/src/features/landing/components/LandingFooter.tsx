
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

interface LandingFooterProps {
  onNavigate: (index: number) => void;
}

export function LandingFooter({ onNavigate }: LandingFooterProps) {
  return (
    <footer className="relative flex h-full min-h-0 w-full items-center overflow-hidden bg-transparent text-white">
      {/* Subtle shared-card atmosphere */}
      <div className="pointer-events-none absolute -right-32 -top-28 h-72 w-72 rounded-full bg-burgundy-400/20 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-sage-400/10 blur-[100px]" />

      <div className="relative mx-auto flex h-full min-h-0 w-full max-w-7xl flex-col justify-center px-4 py-4 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <button
              type="button"
              onClick={() => onNavigate(0)}
              className="group inline-flex items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c3d1ae]"
              aria-label="Return to Home slide"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dce8cc]/30 bg-linear-to-br from-[#854057] to-[#572033] text-[#dce8cc] shadow-[0_4px_0_#451829,0_9px_16px_rgba(0,0,0,0.22)] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                <DashboardIcon name="hospital" size={23} />
              </span>

              <span className="text-lg font-extrabold tracking-wide text-white transition-colors group-hover:text-[#dce8cc]">
                HMS
              </span>
            </button>

            <p className="mt-3 max-w-sm text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
              A centralized digital workspace for hospital administration,
              departments and operational workflows.
            </p>
          </div>

          {/* Footer navigation */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 text-xs sm:grid-cols-3 sm:gap-x-10 sm:text-sm lg:gap-x-12">
            <div className="space-y-3">
              <p className="font-extrabold text-[#dce8cc]">
                Explore
              </p>

              <button
                type="button"
                onClick={() => onNavigate(1)}
                className="block text-left text-white/70 transition-colors duration-200 hover:text-[#dce8cc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3d1ae]"
              >
                Features
              </button>

              <button
                type="button"
                onClick={() => onNavigate(2)}
                className="block text-left text-white/70 transition-colors duration-200 hover:text-[#dce8cc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3d1ae]"
              >
                Departments
              </button>

              <button
                type="button"
                onClick={() => onNavigate(3)}
                className="block text-left text-white/70 transition-colors duration-200 hover:text-[#dce8cc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3d1ae]"
              >
                About HMS
              </button>
            </div>

            <div className="space-y-3">
              <p className="font-extrabold text-[#dce8cc]">
                Account
              </p>

              <Link
                href="/auth/login"
                className="block text-white/70 transition-colors duration-200 hover:text-[#dce8cc]"
              >
                Sign in
              </Link>

              <Link
                href="/auth/signup"
                className="block text-white/70 transition-colors duration-200 hover:text-[#dce8cc]"
              >
                Get started
              </Link>
            </div>

            <div className="space-y-3">
              <p className="font-extrabold text-[#dce8cc]">
                Workspace
              </p>

              <Link
                href="/dashboard/dashboard"
                className="block text-white/70 transition-colors duration-200 hover:text-[#dce8cc]"
              >
                Dashboard
              </Link>

              <Link
                href="/auth/login"
                className="block text-white/70 transition-colors duration-200 hover:text-[#dce8cc]"
              >
                Staff access
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 text-[10px] text-white/60 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <p>
            © {new Date().getFullYear()} Hospital Management System. All
            rights reserved.
          </p>

          <p className="text-[#c3d1ae]/80">
            Designed for connected hospital operations.
          </p>
        </div>
      </div>
    </footer>
  );
}
