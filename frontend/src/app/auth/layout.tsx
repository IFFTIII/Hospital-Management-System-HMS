import type { ReactNode } from "react";

import "./auth-motion.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="auth-motion-root min-h-screen">
      {children}
    </div>
  );
}