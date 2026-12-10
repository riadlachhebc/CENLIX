import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Tv, ShieldCheck } from "lucide-react";
import WaveMesh from "@/components/WaveMesh";

export default function NotFound() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto text-center">
        {/* Main 404 Container */}
        <div className="relative rounded-[40px] overflow-hidden p-8 sm:p-14 bg-[#0E0E0E] text-white shadow-2xl border border-white/10">
          <div className="absolute inset-0 z-0 opacity-30">
            <WaveMesh theme="dark" showDots={true} intensity="medium" />
          </div>

          <div className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange border border-brand-orange/30 text-xs font-condensed font-bold tracking-wider mb-4 uppercase">
              STATUS CODE 404
            </span>
            <h1 className="font-display uppercase text-7xl sm:text-9xl text-white tracking-tight leading-none mb-2">
              404
            </h1>
            <h2 className="font-display uppercase text-2xl sm:text-4xl text-brand-orange tracking-wide mb-4">
              PAGE NOT FOUND
            </h2>
            <p className="text-white/70 text-sm sm:text-base font-sans max-w-lg mx-auto mb-10 leading-relaxed">
              The page you are looking for does not exist or may have been relocated. Choose an option below to find subscription plans, setup guides, and support.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-sm text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all"
              >
                <span>EXPLORE SUBSCRIPTION PLANS</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-sm bg-white/10 text-white hover:bg-white/20 border border-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>RETURN TO HOMEPAGE</span>
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/50 font-condensed uppercase tracking-wider">
              <Link href="/devices" className="hover:text-brand-orange transition-colors">
                Device Compatibility Guides
              </Link>
              <span>•</span>
              <Link href="/faq" className="hover:text-brand-orange transition-colors">
                Help & FAQ
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-brand-orange transition-colors">
                Customer Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}