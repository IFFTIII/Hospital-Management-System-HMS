import { LandingHeader } from "@/features/landing/components/LandingHeader";
import { LandingHero } from "@/features/landing/components/LandingHero";
import { LandingFeatures } from "@/features/landing/components/LandingFeatures";
import { LandingDepartments } from "@/features/landing/components/LandingDepartments";
import { LandingAbout } from "@/features/landing/components/LandingAbout";
import { LandingCTA } from "@/features/landing/components/LandingCTA";
import { LandingFooter } from "@/features/landing/components/LandingFooter";

export default function HomePage() {
  return (
    <main>
      <LandingHeader />
      <LandingHero />
      <LandingFeatures />
      <LandingDepartments />
      <LandingAbout />
      <LandingCTA />
      <LandingFooter />
    </main>
  );
}