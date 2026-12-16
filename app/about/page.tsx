import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import RichText from "@/components/RichText";
import {
  BUSINESS,
  capitalize,
  paymentMethodsSentence,
  trialRequestHref,
  whatsappLink,
} from "@/lib/businessFacts";
import { getSubscriptionPrice, SERVICE_CATALOG } from "@/lib/pricingData";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About CENLIX | IPTV Subscription Service for US Viewers",
  description:
    "Who CENLIX is and how it works: what the subscription includes, the free 24-hour trial, how ordering, delivery and support work, and how our guides are written.",
});

/*
 * Every statement on this page comes from lib/businessFacts.ts,
 * lib/pricingData.ts or the published policies. Don't add history, team,
 * location, customer numbers or awards unless the owner confirms them.
 */
export default function AboutPage() {
  const fromPrice = getSubscriptionPrice(3, 1).priceFormatted;
  const trialHref = trialRequestHref();
  const whatsapp = whatsappLink();

  const sections: { heading: string; paras: string[]; list?: string[] }[] = [
    {
      heading: "WHAT CENLIX IS",
      paras: [
        `CENLIX is an IPTV subscription service for viewers in the United States. A subscription gives you a login for live TV channels and on-demand video delivered over your internet connection: ${SERVICE_CATALOG.liveChannels} live channels, ${SERVICE_CATALOG.movies} movies and ${SERVICE_CATALOG.series} TV series.`,
        "CENLIX is a subscription, not an app or a device. You watch through a third-party IPTV player app on the TV, streaming stick, phone or computer you already own. We aren't affiliated with any player app. [See compatible devices](/devices).",
      ],
    },
    {
      heading: "HOW BUYING FROM CENLIX WORKS",
      paras: [
        `Every plan is published with its price, so there's nothing to negotiate or discover after you order.`,
      ],
      list: [
        `**Try it first:** a free ${BUSINESS.freeTrial.hours}-hour trial, requested on ${BUSINESS.freeTrial.channel}. [How the trial works](/free-trial).`,
        `**Plans:** 3, 6 or 12 months, from ${fromPrice}, with 1 to 4 simultaneous connections. [See every price](/pricing#price-grid).`,
        `**Ordering:** you order on ${BUSINESS.freeTrial.channel} from the pricing page, and we reply with payment instructions.`,
        `**Payment:** ${paymentMethodsSentence()}.`,
        `**Delivery:** your login is emailed to you, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation.`,
        "**No automatic renewal:** you pay once per plan term, and we never charge you again without a new order.",
        "**Refunds:** duplicate charges, and service problems we can't fix within 72 hours of purchase, are refunded. [Refund policy](/refund-policy).",
      ],
    },
    {
      heading: "HOW WE WRITE OUR GUIDES",
      paras: [
        "Our [guides](/blog) cover the questions people ask before and after they buy IPTV: choosing a provider, setting up a device, internet speed, connections and fixing problems. We write them to be useful whether or not you choose CENLIX.",
      ],
      list: [
        "Facts about apps, devices and prices are checked against the official source, such as the app store listing, the developer's site or the FCC, and each guide lists its sources.",
        "Each guide shows when it was published and last updated, and when its sources were checked.",
        "When we couldn't confirm something, such as whether an app is still in a store, we say so instead of guessing.",
        "We don't earn money from the player apps or devices we mention.",
      ],
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: "About CENLIX",
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            ABOUT US
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl text-brand-black tracking-tight leading-none">
            ABOUT <span className="text-brand-orange">CENLIX</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-xl font-sans leading-relaxed">
            What we sell, how buying from us works, how to reach us, and how our guides are written.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((s) => (
            <section
              key={s.heading}
              className="rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card space-y-4"
            >
              <h2 className="font-display uppercase text-3xl text-brand-black">{s.heading}</h2>
              {s.paras.map((p) => (
                <p key={p} className="text-base text-brand-gray font-sans leading-relaxed">
                  <RichText text={p} />
                </p>
              ))}
              {s.list && (
                <ul className="list-disc pl-5 space-y-2 text-base text-brand-gray font-sans leading-relaxed marker:text-brand-orange">
                  {s.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card space-y-4">
            <h2 className="font-display uppercase text-3xl text-brand-black">HOW TO REACH US</h2>
            <ul className="list-disc pl-5 space-y-2 text-base text-brand-gray font-sans leading-relaxed marker:text-brand-orange">
              <li>
                Email:{" "}
                <a href={`mailto:${BUSINESS.supportEmail}`} className="text-brand-orange-dark underline underline-offset-2">
                  {BUSINESS.supportEmail}
                </a>
              </li>
              {whatsapp && (
                <li>
                  WhatsApp:{" "}
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-brand-orange-dark underline underline-offset-2">
                    message us on WhatsApp
                  </a>
                </li>
              )}
              <li>
                Or use the <Link href="/contact" className="text-brand-orange-dark underline underline-offset-2">contact page</Link>.
              </li>
            </ul>
            <p className="text-base text-brand-gray font-sans leading-relaxed">
              <RichText
                text={`${capitalize(
                  BUSINESS.legalEntity ? `CENLIX is operated by ${BUSINESS.legalEntity}.` : "CENLIX is the business name we trade under."
                )} Our [terms of service](/terms), [privacy policy](/privacy), [refund policy](/refund-policy) and [cancellation policy](/cancellation-policy) set out how we work with customers.`}
              />
            </p>
          </section>

          <div className="rounded-4xl bg-brand-black text-white p-8 sm:p-10 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <p className="font-display uppercase text-2xl sm:text-3xl leading-tight">
              Try CENLIX on your own TV first.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange hover:bg-brand-orange-dark px-6 py-3 font-condensed font-bold tracking-wider text-sm transition-colors"
              >
                <span>SEE SUBSCRIPTIONS</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
              <a
                href={trialHref}
                {...(trialHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-green/60 bg-brand-green/15 hover:bg-brand-green hover:text-brand-black px-6 py-3 font-condensed font-bold tracking-wider text-sm transition-colors"
              >
                <Gift aria-hidden="true" className="w-4 h-4" />
                <span>GET FREE TRIAL</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
