
"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";

import { useAuth } from "@/features/auth/hooks/useAuth";

import { DashboardHeader } from "./DashboardHeader";
import { DashboardSidebar } from "./DashboardSidebar";

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  useEffect(() => {
    if (!isSidebarOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen]);

  if (!user) {
    return null;
  }

  return (
    <div className="hms-dashboard-atmosphere relative min-h-screen text-(--foreground)">
      {/* Keyboard accessibility */}
      <a
        href="#hms-dashboard-main"
        className="fixed left-4 top-4 z-100 -translate-y-20 rounded-xl bg-(--primary) px-4 py-3 text-sm font-bold text-white shadow-xl transition-transform duration-200 focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-white"
      >
        Skip to main content
      </a>

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="hms-glass-orb hms-glass-orb-burgundy absolute left-[8%] top-[15%] h-64 w-64" />

        <div className="hms-glass-orb hms-glass-orb-sage absolute right-[8%] top-[48%] h-72 w-72" />
      </div>

      {/* Sidebar */}
      <DashboardSidebar
        user={user}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main workspace */}
      <div className="relative flex min-h-screen flex-col transition-[padding] duration-300 lg:pl-68">
        <DashboardHeader user={user} onMenuClick={openSidebar} />

        {/* Page content */}
        <main
          id="hms-dashboard-main"
          tabIndex={-1}
          className="mx-auto min-h-[calc(100vh-150px)] w-full max-w-[1800px] flex-1 scroll-mt-20 p-4 focus:outline-none sm:p-6 lg:p-8"
        >
          <div className="hms-animate-fade-in">{children}</div>
        </main>

        {/* Footer */}
        <footer className="border-t border-(--glass-border) bg-(--glass-surface)/40 px-6 py-5 backdrop-blur-xl lg:px-8">
          <div className="mx-auto flex max-w-[1800px] flex-col items-center justify-between gap-2 text-center text-[11px] text-(--muted) sm:flex-row sm:text-left">
            <p>Hospital Management System</p>

            <p>Secure hospital workspace</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
