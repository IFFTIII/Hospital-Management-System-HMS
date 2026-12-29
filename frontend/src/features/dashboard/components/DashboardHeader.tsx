
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { LogoutButton } from "@/features/auth/components/LogoutButton";
import type { AuthUser } from "@/features/auth/types/auth.types";

import { DashboardIcon } from "./DashboardIcon";
import { ThemeToggle } from "./ThemeToggle";

interface DashboardHeaderProps {
  user: AuthUser;
  onMenuClick: () => void;
}

export function DashboardHeader({
  user,
  onMenuClick,
}: DashboardHeaderProps) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || user.email;

  const initials =
    fullName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "U";

  const accountType = user.is_superuser
    ? "System administrator"
    : user.is_staff
      ? "Staff account"
      : "Account user";

  useEffect(() => {
    if (!isProfileMenuOpen && !isNotificationsOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) {
        return;
      }

      if (!profileMenuRef.current?.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }

      if (!notificationsRef.current?.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsProfileMenuOpen(false);
        setIsNotificationsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProfileMenuOpen, isNotificationsOpen]);

  function closeProfileMenu() {
    setIsProfileMenuOpen(false);
  }

  function toggleProfileMenu() {
    setIsProfileMenuOpen((current) => !current);
    setIsNotificationsOpen(false);
  }

  function toggleNotifications() {
    setIsNotificationsOpen((current) => !current);
    setIsProfileMenuOpen(false);
  }

  return (
    <header className="hms-glass-header sticky top-0 z-30">
      <div className="flex min-h-20.5 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Page identity */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            aria-controls="hms-dashboard-sidebar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--glass-border) bg-(--glass-surface) text-(--foreground) shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-(--primary)/40 hover:shadow-lg lg:hidden"
          >
            <DashboardIcon name="menu" size={21} />
          </button>

          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.2em] text-(--muted)">
              HOSPITAL MANAGEMENT SYSTEM
            </p>

            <h1 className="mt-1 truncate text-base font-bold text-(--foreground) sm:text-lg">
              Hospital Workspace
            </h1>
          </div>
        </div>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />

          {/* Notifications */}
          <div ref={notificationsRef} className="relative">
            <button
              type="button"
              onClick={toggleNotifications}
              aria-label={
                isNotificationsOpen
                  ? "Close notifications"
                  : "Open notifications"
              }
              aria-expanded={isNotificationsOpen}
              aria-haspopup="true"
              aria-controls="hms-notifications-panel"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-(--glass-border) bg-(--glass-surface) text-(--foreground) shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-(--primary)/40 hover:text-(--primary) hover:shadow-lg"
            >
              <DashboardIcon name="bell" size={20} />
            </button>

            {isNotificationsOpen && (
              <section
                id="hms-notifications-panel"
                aria-label="Notifications"
                className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(340px,calc(100vw-32px))] origin-top-right rounded-2xl border border-(--glass-border) bg-(--surface) p-4 shadow-[0_24px_65px_rgba(20,15,20,0.22)] backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between border-b border-(--glass-border) pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-(--foreground)">
                      Notifications
                    </h2>

                    <p className="mt-0.5 text-xs text-(--muted)">
                      Hospital alerts and updates
                    </p>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-(--glass-border) bg-(--glass-surface) text-(--primary)">
                    <DashboardIcon name="bell" size={17} />
                  </span>
                </div>

                <div className="flex flex-col items-center px-3 py-7 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-(--glass-border) bg-(--glass-surface) text-(--muted)">
                    <DashboardIcon name="bell" size={23} />
                  </span>

                  <p className="mt-3 text-sm font-semibold text-(--foreground)">
                    Notification feed unavailable
                  </p>

                  <p className="mt-1 max-w-60 text-xs leading-5 text-(--muted)">
                    A notification service is not currently connected to this
                    workspace. No alerts or reminders are being displayed.
                  </p>
                </div>
              </section>
            )}
          </div>

          {/* Profile menu */}
          <div
            ref={profileMenuRef}
            className="relative border-l border-(--glass-border) pl-2 sm:pl-4"
          >
            <button
              type="button"
              onClick={toggleProfileMenu}
              aria-expanded={isProfileMenuOpen}
              aria-haspopup="true"
              aria-controls="hms-profile-menu"
              aria-label="Open account menu"
              className="group flex items-center gap-2 rounded-xl border border-transparent p-1.5 text-left transition-all duration-300 hover:border-(--glass-border) hover:bg-(--glass-surface) hover:shadow-lg sm:gap-3 sm:px-2.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--glass-border) bg-linear-to-br from-(--primary)/20 to-(--secondary)/20 text-sm font-extrabold text-(--primary) shadow-[0_5px_18px_var(--glass-shadow)] backdrop-blur-xl transition-transform duration-300 group-hover:scale-105">
                {initials}
              </span>

              <span className="hidden min-w-0 text-left sm:block">
                <span className="block max-w-40 truncate text-sm font-bold text-(--foreground)">
                  {fullName}
                </span>

                <span className="mt-0.5 block text-[11px] text-(--muted)">
                  {accountType}
                </span>
              </span>

              <DashboardIcon
                name="chevron"
                size={16}
                className={`hidden text-(--muted) transition-transform duration-300 sm:block ${
                  isProfileMenuOpen ? "-rotate-90" : "rotate-90"
                }`}
              />
            </button>

            {/* Profile dropdown */}
            {isProfileMenuOpen && (
              <div
                id="hms-profile-menu"
                aria-label="Account menu"
                className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(320px,calc(100vw-32px))] origin-top-right rounded-2xl border border-(--glass-border) bg-(--surface) p-2 shadow-[0_24px_65px_rgba(20,15,20,0.22)] backdrop-blur-2xl"
              >
                {/* Profile summary */}
                <div className="rounded-xl border border-(--glass-border) bg-(--glass-surface) p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-(--glass-border) bg-linear-to-br from-(--primary)/20 to-(--secondary)/20 text-sm font-extrabold text-(--primary)">
                      {initials}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-(--foreground)">
                        {fullName}
                      </p>

                      <p className="mt-0.5 truncate text-xs text-(--muted)">
                        {user.email}
                      </p>

                      <p className="mt-1 text-[10px] font-semibold text-(--secondary)">
                        {accountType}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Account navigation */}
                <nav
                  aria-label="Account navigation"
                  className="px-2 pb-1 pt-3"
                >
                  <p className="px-2 pb-2 text-[10px] font-bold tracking-[0.16em] text-(--muted)">
                    ACCOUNT
                  </p>

                  <Link
                    href="/dashboard/dashboard"
                    onClick={closeProfileMenu}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-(--foreground) transition-colors hover:bg-(--glass-surface)"
                  >
                    <DashboardIcon
                      name="dashboard"
                      size={18}
                      className="text-(--muted)"
                    />
                    Dashboard
                  </Link>

                  <Link
                    href="/dashboard/change-password"
                    onClick={closeProfileMenu}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-(--foreground) transition-colors hover:bg-(--glass-surface)"
                  >
                    <DashboardIcon
                      name="lock"
                      size={18}
                      className="text-(--muted)"
                    />
                    Change password
                  </Link>
                </nav>

                {/* Sign out */}
                <div className="mt-1 border-t border-(--glass-border) p-2">
                  <div className="rounded-xl border border-red-500/10 bg-red-500/5 p-2 transition-colors hover:bg-red-500/10">
                    <LogoutButton />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
