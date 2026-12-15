"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Info,
  Tv,
  Film,
  Clapperboard,
  Lock,
  Star,
  Zap,
  Sparkles,
  MessageCircle,
  Gift,
} from "lucide-react";
import WaveMesh from "./WaveMesh";
import {
  subscriptionPricing,
  DURATION_OPTIONS,
  CONNECTION_OPTIONS,
  DurationMonths,
  ConnectionCount,
  getSubscriptionPrice,
  savingsVsQuarterly,
  SERVICE_CATALOG,
} from "@/lib/pricingData";
import {
  BUSINESS,
  paymentMethodsSentence,
  whatsappLink,
  trialRequestHref,
} from "@/lib/businessFacts";

/** The WhatsApp message a plan button pre-fills; the customer can edit it before sending. */
function planOrderMessage(months: DurationMonths, connections: ConnectionCount, price: string): string {
  return [
    "Hi CENLIX, I'd like to order a subscription:",
    `Plan: ${months} months`,
    `Connections: ${connections}`,
    `Price: ${price}`,
    "",
    "My device:",
    "How I'd like to pay:",
  ].join("\n");
}

interface PricingSectionProps {
  isStandalonePage?: boolean;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  isStandalonePage = false,
}) => {
  // Default to 1 Connection (confirmed live base pricing active across all 4 plans)
  const [selectedConnections, setSelectedConnections] = useState<ConnectionCount>(1);
  // On /pricing the section owns the H1, so plan names are H2s; on the homepage
  // the section title is an H2, so plan names are H3s.
  const PlanHeading = isStandalonePage ? "h2" : "h3";

  return (
    <section
      className={`relative px-4 sm:px-6 lg:px-8 bg-brand-bg overflow-hidden ${
        isStandalonePage ? "py-16 sm:py-20" : "py-20 sm:py-28"
      }`}
      id="plans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Dark Container inspired by Image 2 with CENLIX Editorial Identity */}
        <div className="relative rounded-[40px] sm:rounded-[50px] overflow-hidden p-6 sm:p-10 md:p-14 bg-[#0E0E0E] text-white shadow-2xl border border-white/10">
          
          {/* Subtle Topological Wave Mesh Background */}
          <div className="absolute inset-0 z-0 opacity-40">
            <WaveMesh theme="dark" showDots={true} intensity="medium" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            {/* Section Headline */}
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-white border border-white/15 text-xs font-condensed font-bold tracking-wider mb-4 uppercase">
                CONFIRMED SUBSCRIPTION PLANS
              </span>
              {isStandalonePage ? (
                <h1 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none">
                  IPTV SUBSCRIPTION{" "}
                  <br />
                  <span className="text-brand-orange">PLANS & PRICING.</span>
                </h1>
              ) : (
                <h2 className="font-display uppercase text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none">
                  IPTV PLANS{" "}
                  <br />
                  <span className="text-brand-orange">AND PRICES.</span>
                </h2>
              )}
              <p className="mt-4 text-white/70 text-sm sm:text-base font-sans max-w-2xl mx-auto leading-relaxed">
                Choose how many simultaneous connections you need, then pick your subscription duration. Every plan includes the same catalog access; only the duration and number of connections change the price.
              </p>
            </div>

            {/* Connection Switcher Pill Tabs (Top bar inspired by Image 2) */}
            <div className="flex flex-col items-center justify-center mb-12 sm:mb-16">
              <div className="p-1.5 rounded-full bg-[#1A1A1A] border border-white/15 shadow-xl inline-flex flex-wrap items-center justify-center gap-1 sm:gap-2 max-w-full">
                {CONNECTION_OPTIONS.map((conn) => {
                  const isActive = selectedConnections === conn.count;
                  return (
                    <button
                      key={conn.count}
                      type="button"
                      onClick={() => setSelectedConnections(conn.count)}
                      className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-condensed font-bold tracking-wider uppercase transition-all duration-200 select-none flex items-center gap-2 ${
                        isActive
                          ? "bg-brand-orange text-white shadow-glow scale-[1.02]"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span>{conn.label}</span>
                      {conn.badge && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-condensed font-bold tracking-wider uppercase ${
                            isActive
                              ? "bg-white text-brand-black"
                              : "bg-white/15 text-white/90"
                          }`}
                        >
                          {conn.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Simultaneous Connections Explanatory Pill */}
              <div className="mt-4 flex items-center gap-2 text-xs text-white/60 font-sans text-center max-w-xl px-2">
                <Info className="w-4 h-4 text-brand-orange shrink-0" />
                <span>
                  <strong>Simultaneous Connections:</strong> Determines how many devices can stream video concurrently. You can install your player on multiple devices, while active playback is bounded by your plan.
                </span>
              </div>
            </div>

            {/* Free trial card + 3 plan cards (the 1-month plan was replaced by the trial) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {/* Free trial card. Only owner-confirmed trial facts belong here. */}
              <div className="relative rounded-[30px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 bg-[#141414] text-white border border-dashed border-brand-green/50 hover:border-brand-green hover:shadow-2xl hover:-translate-y-1">
                <div>
                  <div className="text-center mb-4">
                    <PlanHeading className="font-display uppercase text-2xl sm:text-3xl text-white tracking-wide">
                      Free Trial
                    </PlanHeading>
                    <span className="text-xs font-condensed uppercase tracking-wider text-white/50 block mt-0.5">
                      Try before you buy
                    </span>
                    <div className="mt-2.5 min-h-[24px] flex items-center justify-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-condensed font-bold uppercase tracking-wider bg-brand-green/20 text-brand-green border border-brand-green/40">
                        No payment needed
                      </span>
                    </div>
                  </div>

                  <div className="text-center my-4 py-2">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="font-display text-4xl sm:text-5xl text-white leading-none">$0</span>
                      <span className="text-xs font-condensed uppercase tracking-wider text-white/50">
                        / {BUSINESS.freeTrial.hours} hours
                      </span>
                    </div>
                    <span className="block text-xs font-sans text-brand-green font-semibold mt-1.5">
                      Ends on its own, nothing to cancel
                    </span>
                  </div>

                  <div className="my-5">
                    <a
                      href={trialRequestHref()}
                      {...(BUSINESS.whatsappNumber ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="w-full py-3.5 rounded-full font-condensed font-bold tracking-wider text-sm transition-all text-center flex items-center justify-center gap-2 bg-brand-green/15 hover:bg-brand-green hover:text-brand-black text-white border border-brand-green/50 active:scale-95"
                    >
                      <Gift aria-hidden="true" className="w-4 h-4" />
                      <span>GET FREE TRIAL</span>
                      <span className="sr-only">: request a free {BUSINESS.freeTrial.hours}-hour trial on WhatsApp</span>
                    </a>
                  </div>

                  <div className="pt-5 border-t border-white/10 space-y-3">
                    {[
                      `Test CENLIX free for ${BUSINESS.freeTrial.hours} hours`,
                      "On your own TV, player app and internet",
                      "Request it in one WhatsApp message",
                      "No payment and no automatic upgrade",
                      "Then choose a 3, 6 or 12-month plan if you like it",
                    ].map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-xs font-sans text-white/80 leading-snug">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-brand-green" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-center gap-1.5 text-[11px] font-sans text-white/50">
                  <Link href="/free-trial" className="underline underline-offset-2 hover:text-white">
                    How the free trial works
                  </Link>
                </div>
              </div>

              {DURATION_OPTIONS.map((plan) => {
                const isHero = plan.highlight; // 12-Month plan
                const priceData = getSubscriptionPrice(plan.months, selectedConnections);
                const savings = savingsVsQuarterly(plan.months, selectedConnections);
                const checkoutUrl = `/checkout?duration=${plan.months}&connections=${selectedConnections}`;
                // Plan buttons open WhatsApp with the order written out. With no
                // number configured they fall back to the order page.
                const whatsappHref = priceData.isAvailable
                  ? whatsappLink(planOrderMessage(plan.months, selectedConnections, priceData.priceFormatted))
                  : "";
                const ctaClass = `w-full py-3.5 rounded-full font-condensed font-bold tracking-wider text-sm transition-all text-center flex items-center justify-center gap-2 group ${
                  isHero
                    ? "gradient-orange-cta text-white shadow-glow hover:brightness-110 active:scale-95"
                    : "bg-white/10 hover:bg-brand-orange hover:text-white text-white border border-white/20 active:scale-95"
                }`;

                return (
                  <div
                    key={plan.months}
                    className={`relative rounded-[30px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                      isHero
                        ? "bg-[#181818] text-white border-2 border-brand-orange shadow-[0_0_35px_rgba(255,74,39,0.3)] hover:shadow-[0_0_50px_rgba(255,74,39,0.45)] hover:-translate-y-1.5 scale-[1.01] lg:scale-[1.02]"
                        : "bg-[#141414] text-white border border-white/10 hover:border-white/25 hover:shadow-2xl hover:-translate-y-1"
                    }`}
                  >
                    {/* Floating Hero Badge for 12 Months */}
                    {isHero && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-orange text-white text-[11px] font-condensed font-bold uppercase tracking-wider shadow-glow flex items-center gap-1.5 whitespace-nowrap z-10">
                        <Star className="w-3 h-3 fill-white" />
                        <span>BEST VALUE</span>
                      </div>
                    )}

                    <div>
                      {/* Plan Header */}
                      <div className="text-center mb-4">
                        <PlanHeading className="font-display uppercase text-2xl sm:text-3xl text-white tracking-wide">
                          {plan.planName}
                        </PlanHeading>
                        <span className="text-xs font-condensed uppercase tracking-wider text-white/50 block mt-0.5">
                          {selectedConnections}{" "}
                          {selectedConnections === 1 ? "Connection" : "Connections"}
                        </span>

                        {/* Savings Badge */}
                        <div className="mt-2.5 min-h-[24px] flex items-center justify-center">
                          {savings ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-condensed font-bold uppercase tracking-wider bg-brand-green/20 text-brand-green border border-brand-green/40">
                              Save {savings}% vs 3 months
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-condensed font-bold uppercase tracking-wider bg-white/10 text-white/70">
                              Shortest plan
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price Display */}
                      <div className="text-center my-4 py-2">
                        {priceData.isAvailable ? (
                          <div>
                            <div className="flex items-baseline justify-center gap-1">
                              <span className="font-display text-4xl sm:text-5xl text-white leading-none">
                                {priceData.priceFormatted}
                              </span>
                              <span className="text-xs font-condensed uppercase tracking-wider text-white/50">
                                {plan.termSuffix}
                              </span>
                            </div>
                            <span className="block text-xs font-sans text-brand-orange font-semibold mt-1.5">
                              Equivalent to {priceData.pricePerMonth}
                            </span>
                          </div>
                        ) : (
                          <div className="py-1">
                            <span className="inline-block px-3 py-1.5 rounded-xl bg-brand-orange/15 text-brand-orange font-display text-xl sm:text-2xl tracking-wider uppercase border border-brand-orange/30">
                              PRICE COMING SOON
                            </span>
                            <span className="block text-[11px] font-sans text-white/50 mt-1">
                              Rates for {selectedConnections} connections finalizing
                            </span>
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="my-5">
                        {whatsappHref ? (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={ctaClass}
                          >
                            <MessageCircle aria-hidden="true" className="w-4 h-4" />
                            <span>ORDER ON WHATSAPP</span>
                            <span className="sr-only">: {plan.months} months, {selectedConnections} {selectedConnections === 1 ? "connection" : "connections"} (opens WhatsApp)</span>
                          </a>
                        ) : priceData.isAvailable ? (
                          <Link href={checkoutUrl} className={ctaClass}>
                            <span>{isHero ? "GET STARTED NOW" : "CHOOSE PLAN"}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="w-full py-3.5 rounded-full font-condensed font-bold tracking-wider text-xs text-white/60 bg-white/5 border border-white/10 cursor-not-allowed select-none"
                          >
                            PRICE COMING SOON
                          </button>
                        )}
                      </div>

                      {/* Features Checklist */}
                      <div className="pt-5 border-t border-white/10 space-y-3">
                        {plan.features.map((feat, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs font-sans text-white/80 leading-snug"
                          >
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isHero ? "text-brand-orange" : "text-brand-green"
                              }`}
                            />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Card Note */}
                    <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-center gap-1.5 text-[11px] font-sans text-white/50">
                      <Zap className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span>Credentials by email, typically within {BUSINESS.credentialDeliveryMinutes} minutes of payment</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Reassurance & Catalog Verification Strip */}
            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-condensed uppercase tracking-wider text-white/70">
                <span className="flex items-center gap-1.5">
                  <Tv className="w-4 h-4 text-brand-orange" />
                  {SERVICE_CATALOG.liveChannels} Live Channels
                </span>
                <span className="flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-brand-purple" />
                  {SERVICE_CATALOG.movies} Movies
                </span>
                <span className="flex items-center gap-1.5">
                  <Clapperboard className="w-4 h-4 text-brand-green" />
                  {SERVICE_CATALOG.series} Series
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-orange" />
                  M3U & Xtream Codes API Included
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-brand-green" />
                  No Contracts • No Auto-Renewal
                </span>
              </div>
              <p className="mt-4 text-[11px] text-white/60 font-sans max-w-2xl mx-auto">
                * All CENLIX subscriptions include personal credentials for use on compatible third-party players (TiviMate, IPTV Smarters, etc.). Billed in USD. We accept {paymentMethodsSentence()}. Credentials are emailed to you, typically within {BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation.
              </p>
              <p className="mt-3 text-xs text-white/80 font-sans">
                Not sure yet?{" "}
                <Link
                  href="/free-trial"
                  className="text-brand-orange font-semibold underline underline-offset-2 hover:text-white"
                >
                  Request a free {BUSINESS.freeTrial.hours}-hour trial
                </Link>{" "}
                before you choose a plan.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
