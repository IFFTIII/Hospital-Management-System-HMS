
"use client";

import { useEffect } from "react";
import Link from "next/link";

import { DashboardIcon } from "@/features/dashboard/components/DashboardIcon";
import { landingScrollScenes } from "@/features/landing/data/landing.data";

import { LandingHeroVisual } from "./LandingHeroVisual";
import { LandingFeatures } from "./LandingFeatures";
import { LandingDepartments } from "./LandingDepartments";
import { LandingAbout } from "./LandingAbout";
import { LandingCTA } from "./LandingCTA";
import { LandingFooter } from "./LandingFooter";

const LANDING_SLIDES = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "departments", label: "Departments" },
  { id: "about", label: "About" },
  { id: "get-started", label: "Get Started" },
  { id: "footer", label: "More" },
];

interface LandingScrollExperienceProps {
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function LandingScrollExperience({
  activeIndex,
  onNavigate,
}: LandingScrollExperienceProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(Math.min(activeIndex + 1, LANDING_SLIDES.length - 1));
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(Math.max(activeIndex - 1, 0));
      }

      if (event.key === "Home") {
        event.preventDefault();
        onNavigate(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        onNavigate(LANDING_SLIDES.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, onNavigate]);

  const heroScene = landingScrollScenes[0];

  const slides = [
    {
      id: "home",
      content: (
        <section
          aria-label="Home"
          className="relative h-full min-h-0 w-full overflow-hidden bg-transparent text-white"
        >
          {/* Burgundy atmospheric lighting */}
          <div className="pointer-events-none absolute -right-48 -top-48 h-[35rem] w-[35rem] rounded-full bg-[#ad657b]/30 blur-[110px] motion-safe:animate-[hms-glow_8s_ease-in-out_infinite]" />

          <div className="pointer-events-none absolute -bottom-56 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#854057]/35 blur-[110px] motion-safe:animate-[hms-glow_10s_ease-in-out_infinite_reverse]" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ad657b]/15 blur-[120px]" />

          {/* Decorative grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
              backgroundSize: "55px 55px",
              maskImage:
                "radial-gradient(ellipse at center, black, transparent 75%)",
            }}
          />

          <div className="relative mx-auto grid h-full min-h-0 w-full max-w-7xl grid-cols-1 items-center gap-2 px-8 py-3 sm:px-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:px-12 xl:gap-10">
            {/* Hero copy */}
            <div className="relative z-10 flex min-h-0 min-w-0 flex-col justify-center py-2 lg:py-0">
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#d99aaa]/35 bg-[#854057]/40 px-3.5 py-2 text-[9px] font-bold tracking-[0.15em] text-[#f0c4d0] shadow-lg backdrop-blur-xl motion-safe:animate-[hms-slide-copy_800ms_ease_both] sm:text-[10px]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d99aaa] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f0c4d0] shadow-[0_0_12px_#d99aaa]" />
                </span>
                CONNECTED HEALTHCARE WORKSPACE
              </div>

              <h1 className="max-w-2xl text-[clamp(2rem,4.2vw,4.25rem)] leading-[1.04] font-extrabold tracking-tight text-white motion-safe:animate-[hms-slide-copy_900ms_ease_both]">
                Better hospital management
                <span className="mt-2 block bg-gradient-to-r from-white via-[#f0c4d0] to-[#d99aaa] bg-clip-text text-transparent">
                  starts with organization.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-xs leading-6 text-white/85 motion-safe:animate-[hms-slide-copy_1100ms_ease_both] sm:text-sm sm:leading-7 lg:text-base">
                Bring hospital administration, patient services, departments
                and operational workflows into one connected digital workspace.
              </p>

              {/* Hero actions */}
              <div className="mt-5 flex flex-wrap items-center gap-3 motion-safe:animate-[hms-slide-copy_1200ms_ease_both]">
                <Link
                  href="/auth/login"
                  className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#68263d] shadow-[0_10px_28px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#f5e9ed] hover:shadow-[0_16px_35px_rgba(0,0,0,0.3)] sm:px-5 sm:text-sm"
                >
                  Access your workspace
                  <DashboardIcon
                    name="arrow"
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/30 bg-[#854057]/45 px-4 py-2.5 text-xs font-bold text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#d99aaa]/70 hover:bg-[#9b4d67] sm:px-5 sm:text-sm"
                >
                  Explore HMS
                </button>
              </div>

              {/* Healthcare identity indicators */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/20 pt-4 motion-safe:animate-[hms-slide-copy_1300ms_ease_both]">
                <div className="flex items-center gap-2 text-[10px] text-white/85 sm:text-xs">
                  <DashboardIcon name="hospital" size={16} />
                  <span>Hospital operations</span>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-white/85 sm:text-xs">
                  <DashboardIcon name="users" size={16} />
                  <span>Healthcare teams</span>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-white/85 sm:text-xs">
                  <DashboardIcon name="shield" size={16} />
                  <span>Access control</span>
                </div>
              </div>
            </div>

            {/* 3D medical visual */}
            <div className="relative z-20 flex min-h-0 min-w-0 items-center justify-center overflow-visible px-2 py-2 sm:px-5 lg:px-0">
              {heroScene ? <LandingHeroVisual scene={heroScene} /> : null}
            </div>
          </div>
        </section>
      ),
    },
    {
      id: "features",
      content: (
        <div className="h-full min-h-0 w-full overflow-hidden bg-transparent text-white">
          <LandingFeatures />
        </div>
      ),
    },
    {
      id: "departments",
      content: (
        <div className="h-full min-h-0 w-full overflow-hidden bg-transparent text-white">
          <LandingDepartments />
        </div>
      ),
    },
    {
      id: "about",
      content: (
        <div className="h-full min-h-0 w-full overflow-hidden bg-transparent text-white">
          <LandingAbout />
        </div>
      ),
    },
    {
      id: "get-started",
      content: (
        <div className="flex h-full min-h-0 w-full items-center justify-center overflow-hidden bg-transparent text-white">
          <LandingCTA />
        </div>
      ),
    },
    {
      id: "footer",
      content: (
        <div className="flex h-full min-h-0 w-full items-center overflow-hidden bg-transparent text-white">
          <LandingFooter onNavigate={onNavigate} />
        </div>
      ),
    },
  ];

  return (
    <section
      aria-label="Landing page slides"
      className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden p-2 sm:p-3 lg:p-4"
    >
      {/* One shared 3D landing card */}
      <div className="relative isolate h-full w-full max-w-[1600px] overflow-hidden rounded-[24px] border border-[#bd8798]/40 bg-burgundy-700 text-white shadow-[0_12px_0_rgba(69,24,41,0.75),0_28px_65px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] [perspective:1600px] sm:rounded-[30px] lg:rounded-[36px]">
        {/* Shared Burgundy background lighting */}
        <div className="pointer-events-none absolute -right-40 -top-40 z-0 h-[32rem] w-[32rem] rounded-full bg-[#ad657b]/25 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 z-0 h-[30rem] w-[30rem] rounded-full bg-[#9b6577]/20 blur-[110px]" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#854057]/20 blur-[120px]" />

        {/* Shared card texture */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Slide viewport */}
        <div className="absolute inset-x-0 top-0 bottom-14 z-10 overflow-hidden sm:bottom-16">
          {slides.map((slide, index) => {
            const isActive = activeIndex === index;
            const isBefore = index < activeIndex;

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full transform-gpu transition-[transform,opacity,visibility] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "visible translate-x-0 scale-100 opacity-100"
                    : isBefore
                      ? "invisible -translate-x-[85%] scale-[0.92] opacity-0"
                      : "invisible translate-x-[85%] scale-[0.92] opacity-0"
                }`}
                style={{
                  transform: isActive
                    ? "perspective(1600px) rotateY(0deg) scale(1)"
                    : isBefore
                      ? "perspective(1600px) rotateY(-8deg) scale(.92) translateX(-85%)"
                      : "perspective(1600px) rotateY(8deg) scale(.92) translateX(85%)",
                }}
              >
                {slide.content}
              </div>
            );
          })}
        </div>

        {/* Card navigation */}
        <div className="pointer-events-none absolute inset-0 z-40">
          {/* Previous */}
          <button
            type="button"
            onClick={() => onNavigate(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            className="pointer-events-auto absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/25 bg-[#79364d]/95 text-white shadow-[0_4px_0_#451829,0_9px_20px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-[#d99aaa] hover:bg-[#9b4d67] hover:shadow-[0_6px_0_#451829,0_13px_25px_rgba(0,0,0,0.3)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-25 sm:left-4 sm:h-11 sm:w-11 lg:left-5"
          >
            <DashboardIcon name="arrow" size={17} className="rotate-180" />
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={() => onNavigate(activeIndex + 1)}
            disabled={activeIndex === LANDING_SLIDES.length - 1}
            aria-label="Next slide"
            className="pointer-events-auto absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/25 bg-[#79364d]/95 text-white shadow-[0_4px_0_#451829,0_9px_20px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-[#d99aaa] hover:bg-[#9b4d67] hover:shadow-[0_6px_0_#451829,0_13px_25px_rgba(0,0,0,0.3)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-25 sm:right-4 sm:h-11 sm:w-11 lg:right-5"
          >
            <DashboardIcon name="arrow" size={17} />
          </button>

          {/* Slide indicators */}
          <div className="pointer-events-auto absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-[#572033]/95 px-3 py-2 shadow-[0_4px_0_#451829,0_8px_20px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:bottom-3 sm:gap-2 sm:px-4 sm:py-2.5">
            {LANDING_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => onNavigate(index)}
                aria-label={`Go to ${slide.label} slide`}
                aria-current={activeIndex === index ? "step" : undefined}
                className={`h-2 rounded-full transition-all duration-500 ${
                  activeIndex === index
                    ? "w-7 bg-[#e5b0bf] shadow-[0_0_12px_rgba(217,154,170,0.75)] sm:w-8"
                    : "w-2 bg-white/45 hover:bg-[#d99aaa]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
