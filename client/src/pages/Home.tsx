import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PainPointsSection } from "@/components/PainPointsSection";
import { SpreadsheetsShowcase } from "@/components/SpreadsheetsShowcase";
import { PhysicalAndLiveSection } from "@/components/PhysicalAndLiveSection";
import { JourneyAndAboutSection } from "@/components/JourneyAndAboutSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { OfferAndFaqSection } from "@/components/OfferAndFaqSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ECE7DF] text-[#221E1C]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PainPointsSection />
        <SpreadsheetsShowcase />
        <PhysicalAndLiveSection />
        <JourneyAndAboutSection />
        <TestimonialsSection />
        <OfferAndFaqSection />
      </main>
    </div>
  );
}
