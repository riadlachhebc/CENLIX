import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Refund Policy | CENLIX",
  },
  description:
    "CENLIX Refund Policy. Understand our digital subscription activation policy, support-first assistance, and refund eligibility criteria.",
  alternates: {
    canonical: "https://cenlix.com/refund-policy",
  },
};

export default function RefundPolicyPage() {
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
            CONSUMER POLICIES
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none mb-4">
            REFUND POLICY
          </h1>
          <p className="text-sm font-mono text-brand-gray">
            Last Updated: November 1, 2026 • Governing all CENLIX IPTV Subscriptions
          </p>
        </div>

        {/* Document Content Card */}
        <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card font-sans text-brand-black/90 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">1. SUBSCRIPTION ACTIVATION POLICY</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              CENLIX sells digital IPTV subscriptions. Because access credentials and server resources are provisioned upon purchase confirmation, subscribers are encouraged to verify device compatibility before completing an order.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">2. TECHNICAL ASSISTANCE FIRST</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              If you experience difficulty connecting your credentials to your compatible playback application, our customer support team is available to help verify your server settings, login details, and player configuration.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">3. REFUND CONSIDERATION CRITERIA</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Refunds may be considered under specific verified conditions:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-brand-gray">
              <li>Duplicate accidental charges for the same subscription period.</li>
              <li>Documented service provisioning failures that cannot be resolved by support within 72 hours of purchase.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">4. SUBMITTING A REQUEST</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              To request assistance or inquire about billing, contact{" "}
              <a href="mailto:support@cenlix.com" className="text-brand-orange underline font-semibold">
                support@cenlix.com
              </a>{" "}
              with your order reference and account email address.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
