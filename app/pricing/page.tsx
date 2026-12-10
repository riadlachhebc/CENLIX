import React from "react";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, Tv, Film, Clapperboard } from "lucide-react";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import { allCategorizedFaqs } from "@/lib/faqData";
import { SERVICE_CATALOG, DURATION_OPTIONS } from "@/lib/pricingData";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "IPTV Subscription Plans & Pricing — From $14.99 | CENLIX",
  description:
    "Compare CENLIX IPTV subscription plans: 1, 3, 6 or 12 months from $14.99, with 1 to 4 simultaneous connections. See what's included before you buy.",
});

export default function PricingPage() {
  // Offers are generated from the same data the plan cards render, so the
  // structured data always matches the visible 1-connection prices.
  // NOTE: "InStock" is only accurate once checkout can take real payments.
  const pricingJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${SITE_URL}/pricing#product`,
    name: "CENLIX IPTV Subscription",
    description:
      "IPTV subscription for United States customers with access to 27,000+ live channels, 150,000+ movies, and 50,000+ TV series. Available in 1, 3, 6 and 12 month durations with 1 to 4 simultaneous connections.",
    brand: {
      "@type": "Brand",
      name: "CENLIX",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...DURATION_OPTIONS.map((p) => p.basePrice)),
      highPrice: Math.max(...DURATION_OPTIONS.map((p) => p.basePrice)),
      offerCount: DURATION_OPTIONS.length,
      offers: DURATION_OPTIONS.map((plan) => ({
        "@type": "Offer",
        name: `${plan.months} ${plan.months === 1 ? "Month" : "Months"} IPTV Subscription (1 Connection)`,
        price: plan.basePrice,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/pricing#plans`,
      })),
    },
  };
  const comparisonMatrix = [
    {
      feature: "International Live TV Channels",
      m1: "27,000+ Channels",
      m3: "27,000+ Channels",
      m6: "27,000+ Channels",
      m12: "27,000+ Channels",
    },
    {
      feature: "On-Demand Movies Catalog",
      m1: "150,000+ Movies",
      m3: "150,000+ Movies",
      m6: "150,000+ Movies",
      m12: "150,000+ Movies",
    },
    {
      feature: "On-Demand TV Series Catalog",
      m1: "50,000+ Series",
      m3: "50,000+ Series",
      m6: "50,000+ Series",
      m12: "50,000+ Series",
    },
    {
      feature: "Simultaneous Connections",
      m1: "1 to 4 Selectable",
      m3: "1 to 4 Selectable",
      m6: "1 to 4 Selectable",
      m12: "1 to 4 Selectable",
    },
    {
      feature: "Electronic Program Guide (EPG)",
      m1: "Included",
      m3: "Included",
      m6: "Included",
      m12: "Included",
    },
    {
      feature: "Supported Playback Protocols",
      m1: "Xtream Codes & M3U",
      m3: "Xtream Codes & M3U",
      m6: "Xtream Codes & M3U",
      m12: "Xtream Codes & M3U",
    },
    {
      feature: "Customer Support Assistance",
      m1: "Standard Support",
      m3: "Standard Support",
      m6: "Priority Assistance",
      m12: "Priority Assistance",
    },
  ];

  return (
    <div className="pt-24 bg-brand-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      {/* Interactive Subscription Calculator */}
      <PricingSection isStandalonePage={true} />

      {/* Complete Feature Comparison Table */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
            DETAILED SPECIFICATIONS
          </span>
          <h2 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none">
            SUBSCRIPTION MATRIX
          </h2>
          <p className="mt-4 text-brand-gray text-base font-sans">
            Review the catalog and service features included with every subscription duration.
          </p>
        </div>

        <div className="rounded-4xl bg-white border border-brand-black/5 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-sans border-collapse">
              <thead>
                <tr className="border-b border-brand-black/10 bg-brand-bg font-condensed tracking-wider text-xs uppercase text-brand-black/70">
                  <th className="py-5 px-6 font-bold">SERVICE CAPABILITY</th>
                  <th className="py-5 px-4 font-bold text-center">1 MONTH</th>
                  <th className="py-5 px-4 font-bold text-center">3 MONTHS</th>
                  <th className="py-5 px-4 font-bold text-center">
                    6 MONTHS
                  </th>
                  <th className="py-5 px-4 font-bold text-center bg-brand-orange/10 text-brand-orange">
                    12 MONTHS (BEST VALUE)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-black/5">
                {comparisonMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-brand-bg/50 transition-colors">
                    <td className="py-4 px-6 font-medium text-brand-black">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-brand-gray font-mono text-xs sm:text-sm">
                      {row.m1}
                    </td>
                    <td className="py-4 px-4 text-center text-brand-gray font-mono text-xs sm:text-sm">
                      {row.m3}
                    </td>
                    <td className="py-4 px-4 text-center text-brand-gray font-mono text-xs sm:text-sm">
                      {row.m6}
                    </td>
                    <td className="py-4 px-4 text-center font-bold text-brand-black bg-brand-orange/5 font-mono text-xs sm:text-sm">
                      {row.m12}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Commercial Pricing Integrity Callout */}
        <div className="mt-8 p-6 rounded-3xl bg-white border border-brand-black/5 flex items-start gap-4 text-xs text-brand-gray font-sans leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
          <div>
            <strong className="text-brand-black block font-condensed text-sm tracking-wider uppercase mb-1">
              SUBSCRIPTION PRICING & SIMULTANEOUS CONNECTION POLICY
            </strong>
            <p>
              Subscription pricing is determined by your chosen duration and number of simultaneous connections. Simultaneous connections define how many active screens can stream concurrently under a single account. Catalog access includes {SERVICE_CATALOG.liveChannels} live channels, {SERVICE_CATALOG.movies} movies, and {SERVICE_CATALOG.series} TV series, subject to ongoing distribution rights.
            </p>
          </div>
        </div>
      </section>

      {/* Billing FAQ */}
      <FaqSection
        title="SUBSCRIPTION & BILLING FAQS."
        subtitle="Common questions concerning IPTV subscription durations, connections, and activation."
        items={allCategorizedFaqs.BILLING}
        showAllLink={false}
      />
    </div>
  );
}
