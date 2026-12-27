
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AuthProvider } from "@/features/auth/providers/AuthProvider";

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

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
