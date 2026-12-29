
import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import { AuthProvider } from "@/features/auth/providers/AuthProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hospital Management System",
    template: "%s | Hospital Management System",
  },
  description:
    "Hospital Management System — Integrated hospital administration and management.",
  applicationName: "Hospital Management System",
};

interface RootLayoutProps {
  children: ReactNode;
}

const themeInitializationScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem("hms-theme");
      var theme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : "dark";

      var root = document.documentElement;

      root.classList.toggle("dark", theme === "dark");
      root.style.colorScheme = theme;
    } catch (error) {
      document.documentElement.classList.add("dark");
      document.documentElement.style.colorScheme = "dark";
    }
  })();
`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Script
        id="hms-theme-initialization"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: themeInitializationScript,
        }}
      />

      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
