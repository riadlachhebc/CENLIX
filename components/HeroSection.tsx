"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Tv, Film, Clapperboard } from "lucide-react";
import EntertainmentScreenMockup from "./EntertainmentScreenMockup";
import DeviceMockup from "./DeviceMockup";
import { SERVICE_CATALOG } from "@/lib/pricingData";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-bg">
      {/* Background Halftone / Dotted Texture */}
      <div className="absolute inset-0 bg-dots opacity-60 pointer-events-none" />

      {/* Decorative Gradient ambient glows */}
      <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-40 left-1/4 w-96 h-96 rounded-full bg-brand-orange/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider uppercase mb-6 sm:mb-8 border border-white/10 shadow-sm animate-in fade-in slide-in-from-top-3 duration-500">
          <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
          <span>PREMIUM IPTV SUBSCRIPTION SERVICE • UNITED STATES</span>
        </div>

        {/* Oversized Anton Condensed Headline */}
        <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-tight text-brand-black max-w-5xl">
          YOUR FAVORITE ENTERTAINMENT.
          <br />
          <span className="text-brand-orange">ONE SUBSCRIPTION.</span>
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-brand-gray max-w-2xl font-sans leading-relaxed">
          Discover CENLIX, your destination for premium IPTV subscriptions. Explore available live television and on-demand entertainment through a straightforward subscription designed around your viewing preferences.
        </p>

        {/* Catalog Metrics Highlights Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-condensed font-bold uppercase tracking-wider">
          <span className="px-3.5 py-1.5 rounded-full bg-white text-brand-black border border-brand-black/10 shadow-sm flex items-center gap-1.5">
            <Tv className="w-3.5 h-3.5 text-brand-orange" />
            {SERVICE_CATALOG.labelLiveChannels}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white text-brand-black border border-brand-black/10 shadow-sm flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 text-brand-purple" />
            {SERVICE_CATALOG.labelMovies}
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white text-brand-black border border-brand-black/10 shadow-sm flex items-center gap-1.5">
            <Clapperboard className="w-3.5 h-3.5 text-brand-green" />
            {SERVICE_CATALOG.labelSeries}
          </span>
        </div>

        {/* CTA Button Group */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            href="/pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all"
          >
            <span>EXPLORE SUBSCRIPTION PLANS</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-base text-brand-black bg-white hover:bg-white/80 border border-brand-black/10 shadow-sm active:scale-95 transition-all"
          >
            <span>HOW IT WORKS</span>
          </Link>
        </div>

        {/* Hero Trust Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-condensed font-bold tracking-wider text-brand-black/70">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>1 TO 4 SIMULTANEOUS CONNECTIONS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>FLEXIBLE SUBSCRIPTION DURATIONS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>COMPATIBLE PLAYBACK DEVICES</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>CUSTOMER SUPPORT</span>
          </div>
        </div>

        {/* Cinematic Television Viewing Mockup */}
        <div className="mt-14 sm:mt-18 w-full max-w-6xl relative">
          <div className="relative z-10 w-full transform hover:scale-[1.005] transition-transform duration-500">
            <EntertainmentScreenMockup className="w-full" />
          </div>

          <div className="hidden lg:block absolute -right-6 -bottom-10 z-20 transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300">
            <DeviceMockup />
          </div>

          <div className="absolute -bottom-8 left-10 right-10 h-16 bg-brand-black/10 blur-2xl -z-10 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
