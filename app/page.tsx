import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HeroSection from "@/components/HeroSection";
import FeatureGrid from "@/components/FeatureGrid";
import ExperienceSection from "@/components/ExperienceSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DeviceSection from "@/components/DeviceSection";
import PricingSection from "@/components/PricingSection";
import TrustSection from "@/components/TrustSection";
import BlogSection from "@/components/BlogSection";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "CENLIX | Premium IPTV Subscription Service (USA)",
  description:
    "Premium IPTV subscription service for US viewers. Stream 27,000+ live channels, 150,000+ movies & 50,000+ TV series on Firestick, Smart TVs & mobile.",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Feature Showcase */}
      <FeatureGrid />

      {/* 3. Entertainment Discovery Experience */}
      <ExperienceSection />

      {/* 4. How It Works */}
      <HowItWorksSection />

      {/* 5. Device Compatibility */}
      <DeviceSection />

      {/* 6. Pricing Section (with purple mesh background) */}
      <PricingSection />

      {/* 7. Trust & Integrity Section */}
      <TrustSection />

      {/* 8. Editorial & Blog Highlights */}
      <BlogSection />

      {/* 9. Interactive FAQ Accordion */}
      <FaqSection />
    </>
  );
}
