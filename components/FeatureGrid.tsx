import React from "react";
import Link from "next/link";
import {
  Tv,
  Film,
  Trophy,
  Layers,
  CheckCircle2,
  Headphones,
  ArrowRight,
} from "lucide-react";
import WaveMesh from "./WaveMesh";

export const FeatureGrid: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-purple/15 text-brand-purple text-xs font-condensed font-bold tracking-wider mb-3">
              SUBSCRIPTION BENEFITS
            </span>
            <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
              WHAT&apos;S IN A CENLIX
              {" "}<br />
              <span className="text-brand-orange">IPTV SUBSCRIPTION.</span>
            </h2>
          </div>
          <p className="text-brand-gray text-base max-w-md font-sans">
            A reliable IPTV subscription gives you access to a wide spectrum of entertainment without bloated cable bills or restrictive hardware leases.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: LIVE TV ENTERTAINMENT (Large 7 cols) */}
          <div className="md:col-span-7 rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative min-h-[380px]">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mb-6">
                <Tv className="w-6 h-6" />
              </div>
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase">
                FEATURE 01 • LIVE BROADCASTS
              </span>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mt-1">
                LIVE TV ENTERTAINMENT
              </h3>
              <p className="mt-3 text-brand-gray text-sm sm:text-base font-sans max-w-md">
                Explore available live television programming through your CENLIX subscription, with access depending on your selected plan and content availability.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-brand-black/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-brand-bg text-brand-black font-condensed font-bold text-xs">
                  HIGH DEFINITION FEEDS
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-bg text-brand-black font-condensed font-bold text-xs">
                  EPG TIMELINE INCLUDED
                </span>
              </div>
              <Link
                href="/pricing"
                aria-label="View subscription plans for live TV"
                className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center group-hover:bg-brand-orange transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="absolute right-0 bottom-0 w-1/2 h-44 opacity-20 pointer-events-none">
              <WaveMesh theme="orange" showDots={false} />
            </div>
          </div>

          {/* Card 2: ON-DEMAND CONTENT (5 cols with purple accent) */}
          <div className="md:col-span-5 rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative min-h-[380px]">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-6">
                <Film className="w-6 h-6" />
              </div>
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-purple uppercase">
                FEATURE 02 • ON-DEMAND CATALOG
              </span>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mt-1">
                ON-DEMAND CONTENT
              </h3>
              <p className="mt-3 text-brand-gray text-sm sm:text-base font-sans">
                Discover available movies and television programming from the on-demand catalog included with your subscription.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-brand-black/5 flex items-center justify-between">
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-purple">
                MOVIES & SERIES SELECTION
              </span>
              <Link
                href="/pricing"
                aria-label="View subscription plans for on-demand content"
                className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center group-hover:bg-brand-purple transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="absolute right-0 bottom-0 w-1/2 h-44 opacity-20 pointer-events-none">
              <WaveMesh theme="purple" showDots={false} />
            </div>
          </div>

          {/* Card 3: SPORTS ENTERTAINMENT (5 cols with Green mesh) */}
          <div className="md:col-span-5 rounded-4xl bg-[#101010] text-white p-8 sm:p-10 border border-white/10 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative min-h-[380px]">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-green/20 text-brand-green flex items-center justify-center mb-6">
                <Trophy className="w-6 h-6" />
              </div>
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-green uppercase">
                FEATURE 03 • SPORTS COVERAGE
              </span>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-white mt-1">
                SPORTS PROGRAMMING
              </h3>
              <p className="mt-3 text-white/70 text-sm sm:text-base font-sans">
                Explore available sports programming included in the service, subject to applicable broadcasting and distribution rights.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-green">
                LIVE SPORTS CHANNELS
              </span>
              <Link
                href="/pricing"
                aria-label="View subscription plans"
                className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center group-hover:bg-brand-green group-hover:text-black transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="absolute right-0 bottom-0 w-1/2 h-44 opacity-25 pointer-events-none">
              <WaveMesh theme="green" showDots={false} />
            </div>
          </div>

          {/* Card 4: DEVICE COMPATIBILITY (4 cols) */}
          <div className="md:col-span-4 rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative min-h-[380px]">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase">
                FEATURE 04 • HARDWARE FREEDOM
              </span>
              <h3 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mt-1">
                WATCH ON YOUR DEVICES
              </h3>
              <p className="mt-3 text-brand-gray text-sm sm:text-base font-sans">
                Enjoy your subscription using compatible streaming devices, Smart TVs, smartphones, tablets, or other supported playback platforms.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-brand-black/5 flex items-center justify-between">
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-black/60">
                FIRE TV • ANDROID • APPLE • SMART TV
              </span>
              <Link
                href="/devices"
                aria-label="See compatible devices"
                className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center group-hover:bg-brand-orange transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 5: STRAIGHTFORWARD ACTIVATION (3 cols) */}
          <div className="md:col-span-3 rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative min-h-[380px]">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-purple uppercase">
                FEATURE 05 • SIMPLE STEPS
              </span>
              <h3 className="font-display uppercase text-2xl sm:text-3xl text-brand-black mt-1">
                STRAIGHTFORWARD ACTIVATION
              </h3>
              <p className="mt-3 text-brand-gray text-xs sm:text-sm font-sans">
                Choose your subscription, complete your order, and follow the instructions provided to activate your service.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-brand-black/5 flex items-center justify-between">
              <span className="text-xs font-condensed font-bold tracking-wider text-brand-purple">
                EMAIL DELIVERY
              </span>
              <Link
                href="/how-it-works"
                aria-label="See how activation works"
                className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center group-hover:bg-brand-purple transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 6: CUSTOMER SUPPORT (12 cols banner) */}
          <div className="md:col-span-12 rounded-4xl bg-gradient-to-r from-[#171717] via-[#241F30] to-[#171717] text-white p-8 sm:p-10 border border-white/10 shadow-card flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="relative z-10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0">
                <Headphones className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange uppercase">
                  FEATURE 06 • ASSISTANCE
                </span>
                <h3 className="font-display uppercase text-2xl sm:text-3xl text-white">
                  HELP WHEN YOU NEED IT
                </h3>
                <p className="text-white/60 text-sm font-sans mt-1">
                  Our customer support team can assist with subscription questions, activation instructions, and supported device setup.
                </p>
              </div>
            </div>

            <div className="relative z-10 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-black font-condensed font-bold tracking-wider hover:bg-brand-orange hover:text-white transition-colors"
              >
                <span>CONTACT CUSTOMER SUPPORT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
