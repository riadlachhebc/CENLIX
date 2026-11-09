import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "CENLIX Terms and Conditions. Review our service agreement, IPTV subscription terms, user conduct expectations, and platform policies.",
  alternates: {
    canonical: "https://cenlix.com/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 hover:text-brand-orange uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            SERVICE TERMS
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none mb-4">
            TERMS AND CONDITIONS
          </h1>
          <p className="text-sm font-mono text-brand-gray">
            Last Updated: November 1, 2026 • Governing all CENLIX IPTV Subscriptions
          </p>
        </div>

        {/* Document Content Card */}
        <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card font-sans text-brand-black/90 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">1. ACCEPTANCE OF TERMS</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              By purchasing, activating, or using an IPTV subscription from CENLIX Entertainment LLC (&ldquo;CENLIX&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not order or use our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">2. NATURE OF THE SERVICE</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              CENLIX is an IPTV subscription provider selling access to available television and on-demand video entertainment. CENLIX does not manufacture or develop third-party media player applications. Customers utilize their service credentials in compatible playback software installed on supported hardware.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">3. SUBSCRIPTION CREDENTIALS & CONCURRENCY</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Upon purchase, you receive personalized subscription credentials (such as Xtream Codes login or M3U playlist URLs). Subscriptions are intended for personal household viewing. The number of simultaneous streams must not exceed the connection allowance specified in your selected subscription plan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">4. USER CONDUCT & PROHIBITED USES</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Subscribers agree not to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-brand-gray">
              <li>Re-stream, rebroadcast, or commercially redistribute subscription feeds.</li>
              <li>Share or resell individual account credentials to unauthorized third parties.</li>
              <li>Attempt to scrape, overload, or disrupt CENLIX server infrastructure.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">5. THIRD-PARTY TRADEMARKS & PLAYERS</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              All third-party trademarks, device names, and media player applications referenced on cenlix.com (such as Amazon Fire TV, Apple TV, TiviMate, or IPTV Smarters) are the property of their respective owners and are referenced solely for compatibility and setup purposes without implying endorsement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">6. LIMITATION OF LIABILITY</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              CENLIX is provided on an &ldquo;as is&rdquo; basis. Service availability may be subject to internet connectivity conditions, regional routing, and content licensing agreements.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
