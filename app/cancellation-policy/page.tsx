import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Cancellation Policy | CENLIX",
  },
  description:
    "CENLIX Cancellation Policy. Enjoy complete subscription freedom with no long-term contracts, zero exit penalties, and simple non-renewal.",
  alternates: {
    canonical: "https://cenlix.com/cancellation-policy",
  },
};

export default function CancellationPolicyPage() {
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
            SUBSCRIPTION MANAGEMENT
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none mb-4">
            CANCELLATION POLICY
          </h1>
          <p className="text-sm font-mono text-brand-gray">
            Last Updated: November 1, 2026 • Contract-Free IPTV Subscriptions
          </p>
        </div>

        {/* Document Content Card */}
        <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card font-sans text-brand-black/90 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">1. SUBSCRIPTION TERM FREEDOM</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              CENLIX subscriptions do not require long-term annual contracts. You choose your preferred plan duration (1, 3, 6, or 12 months) and have complete freedom to continue or discontinue service at the conclusion of each billing period.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">2. HOW TO CANCEL OR OPT OUT OF RENEWAL</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              If your plan is set to automatic renewal, you can cancel renewal anytime:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-brand-black">
              <li>Log into your account or check your subscription receipt.</li>
              <li>Select &ldquo;Manage Subscription&rdquo; or email our support desk at <strong>support@cenlix.com</strong> with your order reference.</li>
              <li>Your cancellation will be confirmed promptly with no retention calls or obstacle questions.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">3. SERVICE CONTINUITY</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Upon cancellation of recurring billing, your subscription credentials remain active until the final day of your currently paid duration. No additional charges will occur.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">4. ZERO EXIT FEES</h2>
            <div className="p-5 rounded-2xl bg-brand-green/20 border border-brand-green/40 text-brand-black">
              <strong className="block font-condensed font-bold tracking-wider uppercase text-brand-black text-sm mb-1">
                NO PENALTIES OR EARLY TERMINATION CHARGES
              </strong>
              <p className="text-xs sm:text-sm text-brand-black/90">
                CENLIX never charges cancellation fees, termination penalties, or equipment restocking fees.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
