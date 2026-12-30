
"use client";

import { LandingHeader } from "@/features/landing/components/LandingHeader";

export function AuthHeader() {
  return (
    <LandingHeader
      activeIndex={-1}
      onNavigate={() => {}}
      variant="auth"
    />
  );
}
