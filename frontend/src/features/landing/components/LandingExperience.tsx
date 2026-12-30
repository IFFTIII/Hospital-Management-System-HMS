
"use client";

import { useCallback, useState } from "react";

import { LandingHeader } from "@/features/landing/components/LandingHeader";
import { LandingScrollExperience } from "@/features/landing/components/LandingScrollExperience";

const TOTAL_SLIDES = 6;

export function LandingExperience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const navigateToSlide = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, TOTAL_SLIDES - 1));

    setActiveIndex(nextIndex);
  }, []);

  return (
    <main className="relative flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-(--background)">
      {/* Header occupies its own 80px of viewport height */}
      <LandingHeader
        activeIndex={activeIndex}
        onNavigate={navigateToSlide}
      />

      {/* Slide experience fills all remaining available height */}
      <LandingScrollExperience
        activeIndex={activeIndex}
        onNavigate={navigateToSlide}
      />
    </main>
  );
}
