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
import HomeIntro from "@/components/HomeIntro";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "IPTV Service & Subscription for the USA | CENLIX",
  description:
    "IPTV service for US viewers: live TV, movies and series on Fire TV, smart TVs and phones. Free 24-hour trial, then plans from $33.99 with 1–4 connections.",
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 1b. Plain-language introduction */}
      <HomeIntro />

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
      <FaqSection title="IPTV SERVICE QUESTIONS." />
    </>
  );
}
