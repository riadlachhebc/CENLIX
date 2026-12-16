import React from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Mail } from "lucide-react";
import Logo from "./Logo";

export const Footer: React.FC = () => {
  const currentYear = 2026;

  return (
    <footer className="w-full bg-[#101010] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Callout Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#1E1E1E] via-[#2A2438] to-[#1E1E1E] p-8 md:p-12 mb-16 border border-white/10 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange border border-brand-orange/30 text-xs font-condensed font-bold tracking-wider mb-3">
              READY FOR STRAIGHTFORWARD TELEVISION?
            </span>
            <p className="font-display uppercase text-3xl md:text-5xl text-white tracking-wide">
              YOUR ENTERTAINMENT. ONE SUBSCRIPTION.
            </p>
            <p className="text-white/60 text-sm md:text-base mt-2 font-sans">
              Choose your plan and explore available live television, sports, and on-demand entertainment on your compatible screens.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-xl hover:brightness-110 active:scale-95 transition-all"
            >
              <span>EXPLORE ALL PLANS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-purple/10 blur-3xl pointer-events-none" />
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="lg" />
            <p className="text-white/60 text-sm leading-relaxed max-w-sm font-sans">
              CENLIX is an IPTV subscription service providing customers in the United States with access to available live television programming, sports coverage, and on-demand video entertainment.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-white/50">
              <ShieldCheck className="w-4 h-4 text-brand-green" />
              <span>Dedicated service subscriptions for US viewers.</span>
            </div>
          </div>

          {/* Subscription Service Links */}
          <div className="space-y-3">
            <p className="font-condensed font-bold uppercase tracking-wider text-sm text-white/60">
              SUBSCRIPTIONS
            </p>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <Link href="/pricing" className="text-white/70 hover:text-white transition-colors">
                  Subscription Plans
                </Link>
              </li>
              <li>
                <Link href="/free-trial" className="text-white/70 hover:text-white transition-colors">
                  Free 24-Hour Trial
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-white/70 hover:text-white transition-colors">
                  What&apos;s Included
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-white/70 hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/devices" className="text-white/70 hover:text-white transition-colors">
                  Compatible Devices
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/70 hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Content */}
          <div className="space-y-3">
            <p className="font-condensed font-bold uppercase tracking-wider text-sm text-white/60">
              RESOURCES & GUIDES
            </p>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <Link href="/blog" className="text-white/70 hover:text-white transition-colors">
                  CENLIX Blog & Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-white transition-colors">
                  About CENLIX
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white transition-colors">
                  Contact Customer Support
                </Link>
              </li>
              <li>
                <Link href="/devices" className="text-white/70 hover:text-white transition-colors">
                  Device Setup Guides
                </Link>
              </li>
              <li>
                <Link href="/tools/iptv-speed-calculator" className="text-white/70 hover:text-white transition-colors">
                  IPTV Speed Calculator
                </Link>
              </li>
              <li>
                <Link href="/blog/iptv-troubleshooting" className="text-white/70 hover:text-white transition-colors">
                  Troubleshooting Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="space-y-3">
            <p className="font-condensed font-bold uppercase tracking-wider text-sm text-white/60">
              LEGAL & POLICIES
            </p>
            <ul className="space-y-2 text-sm font-sans">
              <li>
                <Link href="/privacy" className="text-white/70 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/70 hover:text-white transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-white/70 hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/cancellation-policy" className="text-white/70 hover:text-white transition-colors">
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory & Disclaimer Notice */}
        <div className="py-6 border-b border-white/5 text-xs text-white/60 font-sans leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> CENLIX is an IPTV subscription provider operating in the United States. CENLIX does not own or develop third-party media player applications. All third-party trademarks, product names, and company logos referenced are the property of their respective owners and used solely for compatibility and descriptive purposes. Service availability and broadcast feeds are subject to applicable licensing and distribution agreements.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-condensed tracking-wider">
          <p>© {currentYear} CENLIX. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <span>DESIGNED FOR US AUDIENCES</span>
            <span>•</span>
            <span>IPTV SUBSCRIPTION SERVICE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
