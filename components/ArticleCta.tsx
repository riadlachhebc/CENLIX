import React from "react";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { BUSINESS, trialRequestHref } from "@/lib/businessFacts";
import { getSubscriptionPrice } from "@/lib/pricingData";

/**
 * Call to action at the end of every article: compare plans, or ask for the
 * free trial (opens WhatsApp with the request pre-filled, or email).
 */
export function ArticleCta() {
  const fromPrice = getSubscriptionPrice(3, 1).priceFormatted;
  const trialHref = trialRequestHref();
  const external = trialHref.startsWith("http");

  return (
    <section
      aria-labelledby="article-cta"
      className="relative overflow-hidden rounded-3xl bg-brand-black text-white p-7 sm:p-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "14px 14px" }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-orange/30 blur-3xl"
      />
      <div className="relative">
        <h2 id="article-cta" className="font-display uppercase text-3xl sm:text-4xl tracking-wide leading-tight">
          READY TO WATCH WITH CENLIX?
        </h2>
        <p className="mt-3 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
          Try the service free for {BUSINESS.freeTrial.hours} hours on your own TV, or choose a 3, 6 or 12-month plan
          from {fromPrice} with 1 to 4 connections.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange hover:bg-brand-orange-dark px-7 py-3.5 font-condensed font-bold tracking-wider text-sm text-white transition-colors active:scale-95"
          >
            <span>SEE SUBSCRIPTIONS</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </Link>
          <a
            href={trialHref}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-green/60 bg-brand-green/15 hover:bg-brand-green hover:text-brand-black px-7 py-3.5 font-condensed font-bold tracking-wider text-sm text-white transition-colors active:scale-95"
          >
            <Gift aria-hidden="true" className="w-4 h-4" />
            <span>GET FREE TRIAL</span>
            <span className="sr-only">: request a free {BUSINESS.freeTrial.hours}-hour trial</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ArticleCta;
