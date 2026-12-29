
"use client";

import { useTheme } from "@/providers/ThemeProvider";

import { DashboardIcon } from "./DashboardIcon";

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const targetTheme = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${targetTheme} mode`}
      aria-pressed={isDark}
      title={`Switch to ${targetTheme} mode`}
      className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-(--glass-border) bg-(--glass-surface) text-(--foreground) shadow-[0_5px_18px_var(--glass-shadow)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-(--primary)/40 hover:shadow-lg active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <span
        aria-hidden="true"
        className={`relative transition-all duration-500 ${
          isDark ? "rotate-0 scale-100" : "rotate-180 scale-100"
        }`}
      >
        {isDark ? (
          <DashboardIcon name="sparkles" size={20} />
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        )}
      </span>
    </button>
  );
}
