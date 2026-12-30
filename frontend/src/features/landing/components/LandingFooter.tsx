
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";

export function LandingFooter() {
  return (
    <footer className="border-t border-(--glass-border) bg-(--glass-surface)">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-9 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy-700 text-white">
                <DashboardIcon name="hospital" size={23} />
              </span>
              <span className="text-lg font-extrabold text-(--foreground)">
                HMS
              </span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-(--muted)">
              A centralized digital workspace for hospital administration,
              departments and operational workflows.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm sm:grid-cols-3">
            <div className="space-y-3">
              <p className="font-extrabold text-(--foreground)">Explore</p>
              <a href="#features" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Features
              </a>
              <a href="#departments" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Departments
              </a>
              <a href="#about" className="block text-(--muted) transition-colors hover:text-(--primary)">
                About HMS
              </a>
            </div>

            <div className="space-y-3">
              <p className="font-extrabold text-(--foreground)">Account</p>
              <Link href="/auth/login" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Sign in
              </Link>
              <Link href="/auth/signup" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Get started
              </Link>
            </div>

            <div className="space-y-3">
              <p className="font-extrabold text-(--foreground)">Workspace</p>
              <Link href="/dashboard/dashboard" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Dashboard
              </Link>
              <Link href="/auth/login" className="block text-(--muted) transition-colors hover:text-(--primary)">
                Staff access
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-(--glass-border) pt-6 text-xs text-(--muted) sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Hospital Management System. All
            rights reserved.
          </p>
          <p>Designed for connected hospital operations.</p>
        </div>
      </div>
    </footer>
  );
}
