import React from "react";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import Link from "next/link";
import { Check, ShieldCheck, ArrowRight, Tv, Film, Clapperboard } from "lucide-react";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import { allCategorizedFaqs } from "@/lib/faqData";
import {
  SERVICE_CATALOG,
  DURATION_OPTIONS,
  CONNECTION_OPTIONS,
  getSubscriptionPrice,
} from "@/lib/pricingData";
import {
  BUSINESS,
  capitalize,
  paymentMethodsSentence,
} from "@/lib/businessFacts";
import RichText from "@/components/RichText";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "IPTV Subscription Plans & Prices: From $14.99 | CENLIX",
  description:
    "IPTV subscription prices for 1, 3, 6 or 12 months with 1 to 4 connections. One-time payment, no auto-renewal, and a free 24-hour trial before you buy.",
});

export default function PricingPage() {
  // Offers are generated from the same data the plan cards render, so the
  // structured data always matches the visible 1-connection prices.
  // Orders are taken by WhatsApp/email with payment instructions from support,
  // so the subscription can be bought today ("InStock").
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

  const beforeYouBuy = [
    {
      title: "Try it free for 24 hours",
      text: `Request a free ${BUSINESS.freeTrial.hours}-hour trial on ${BUSINESS.freeTrial.channel} and test CENLIX on your own TV, player app and internet connection before you pay. [Request a free trial](/free-trial).`,
    },
    {
      title: "Check your device",
      text: "CENLIX works through third-party player apps on Fire TV, Android TV, Apple TV, Samsung and LG TVs, phones and computers. [Check your device is supported](/devices).",
    },
    {
      title: "Check your internet speed",
      text: "Each simultaneous stream needs its own bandwidth, so a 4-connection household needs more than a single TV. [Check with the IPTV speed calculator](/tools/iptv-speed-calculator).",
    },
    {
      title: "You'll need a player app",
      text: "CENLIX is a subscription, not an app. You enter your login into a player such as TiviMate or IPTV Smarters. [Compare M3U and Xtream Codes logins](/blog/m3u-vs-xtream-codes).",
    },
    {
      title: "How you can pay",
      text: `${capitalize(paymentMethodsSentence())}. Send your order on WhatsApp or by email and our team replies with payment instructions. You pay once per plan: plans don't renew automatically.`,
    },
    {
      title: "What happens after you pay",
      text: `Your credentials are emailed to you, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation. [See what happens after you order](/how-it-works).`,
    },
    {
      title: "Refunds and cancellation",
      text: "Read the terms before you choose a longer plan. [Refund policy](/refund-policy) · [Cancellation policy](/cancellation-policy).",
    },
  ];

  const planLengthGuide = [
    {
      months: 1,
      text: "Lowest upfront cost and the shortest commitment. A good choice after your free trial if you want a full month on your own devices first.",
    },
    {
      months: 3,
      text: "A lower monthly cost than paying month to month, without committing to a full year.",
    },
    {
      months: 6,
      text: "Covers half a year in one payment, at a lower monthly cost than the 3-month plan.",
    },
    {
      months: 12,
      text: "The lowest cost per month. You pay for the full year upfront, so read the refund policy first.",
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

      {/* Before you buy */}
      <section
        aria-labelledby="before-you-buy"
        className="pt-20 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
            NO SURPRISES
          </span>
          <h2
            id="before-you-buy"
            className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none"
          >
            BEFORE YOU BUY
          </h2>
          <p className="mt-4 text-brand-gray text-base font-sans max-w-2xl mx-auto">
            Everything worth knowing before you choose a plan, in one place.
          </p>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {beforeYouBuy.map((item) => (
            <li
              key={item.title}
              className="rounded-3xl bg-white border border-brand-black/5 shadow-card p-6 flex items-start gap-4"
            >
              <Check aria-hidden="true" className="w-5 h-5 text-brand-orange-dark shrink-0 mt-1" />
              <div>
                <h3 className="font-condensed font-bold uppercase tracking-wider text-brand-black text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-brand-gray font-sans leading-relaxed">
                  <RichText text={item.text} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Full price grid: every duration x connection count */}
      <section
        aria-labelledby="price-grid"
        className="pt-20 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-3">
            ALL PRICES
          </span>
          <h2
            id="price-grid"
            className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none"
          >
            PRICES BY CONNECTIONS
          </h2>
          <p className="mt-4 text-brand-gray text-base font-sans max-w-2xl mx-auto">
            A connection is one stream playing at a time. You can install your player on as many devices as you like; the connection count limits how many play at once.{" "}
            <Link href="/blog/simultaneous-connections-explained" className="text-brand-orange-dark underline underline-offset-2 hover:text-brand-black">
              How many connections do you need?
            </Link>
          </p>
        </div>
        <div className="rounded-4xl bg-white border border-brand-black/5 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-sans border-collapse">
              <caption className="sr-only">
                CENLIX subscription prices in US dollars by plan length and number of simultaneous connections
              </caption>
              <thead>
                <tr className="border-b border-brand-black/10 bg-brand-bg font-condensed tracking-wider text-xs uppercase text-brand-black/70">
                  <th scope="col" className="py-5 px-6 font-bold">PLAN LENGTH</th>
                  {CONNECTION_OPTIONS.map((c) => (
                    <th key={c.count} scope="col" className="py-5 px-4 font-bold text-center">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-black/5">
                {DURATION_OPTIONS.map((plan) => (
                  <tr key={plan.months}>
                    <th scope="row" className="py-4 px-6 font-medium text-brand-black">
                      {plan.months} {plan.months === 1 ? "month" : "months"}
                    </th>
                    {CONNECTION_OPTIONS.map((c) => {
                      const price = getSubscriptionPrice(plan.months, c.count);
                      return (
                        <td key={c.count} className="py-4 px-4 text-center">
                          <span className="block font-mono font-bold text-brand-black">
                            {price.priceFormatted}
                          </span>
                          {plan.months > 1 && price.pricePerMonth && (
                            <span className="block text-xs text-brand-gray">
                              {price.pricePerMonth}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Which plan length? (absorbs the former monthly-vs-annual article) */}
      <section
        id="which-plan-length"
        aria-labelledby="plan-length"
        className="pt-20 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2
            id="plan-length"
            className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none"
          >
            WHICH PLAN LENGTH?
          </h2>
          <p className="mt-4 text-brand-gray text-base font-sans max-w-2xl mx-auto">
            Every plan length includes the same catalog and features. Longer plans cost less per month but are paid upfront.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {planLengthGuide.map((g) => {
            const price = getSubscriptionPrice(g.months as 1 | 3 | 6 | 12, 1);
            return (
              <div
                key={g.months}
                className="rounded-3xl bg-white border border-brand-black/5 shadow-card p-6"
              >
                <h3 className="font-display uppercase text-2xl text-brand-black">
                  {g.months} {g.months === 1 ? "MONTH" : "MONTHS"}
                </h3>
                <p className="mt-1 font-mono text-sm font-bold text-brand-orange-dark">
                  {price.priceFormatted}
                  {g.months > 1 ? ` · ${price.pricePerMonth}` : " /mo"}
                </p>
                <p className="mt-3 text-sm text-brand-gray font-sans leading-relaxed">{g.text}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-brand-gray font-sans text-center">
          Prices shown for 1 connection. See the table above for 2 to 4 connections.
        </p>
      </section>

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
