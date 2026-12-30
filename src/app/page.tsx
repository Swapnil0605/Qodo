"use client";

import { Footer } from "@/components/Footer";
import { MentalEdgeHero } from "@/components/MentalEdgeHero";
import { NeedsSection } from "@/components/NeedsSection";
import { PurposeSection } from "@/components/PurposeSection";
import { ForestShowcaseSection } from "@/components/ForestShowcaseSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f3ea]">
      {/* Section 1: Frame-by-Frame Hero Campus Sequence with Inline & Floating Navbar */}
      <MentalEdgeHero />

      {/* Section 2: "what is it that you need?" Crowd + Horizontal Card Track */}
      <NeedsSection />

      {/* Section 3: "lead every campus with clarity." Stacked Mountain Cards */}
      <PurposeSection />

      {/* Section 4: Forest Backdrop with Qodo Demo Video & Message from Qodo */}
      <ForestShowcaseSection />

      {/* Section 5: Scenic Canyon Footer */}
      <Footer />
    </div>
  );
}
