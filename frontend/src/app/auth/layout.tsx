
import type { ReactNode } from "react";

import { AuthHeader } from "@/features/auth/components/AuthHeader";

import "./auth-motion.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="auth-motion-root flex min-h-screen flex-col">
      <AuthHeader />

      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
