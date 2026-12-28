import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import freeTrialPhone from "@/assets/brand/free-trial-whatsapp.webp";
import { ArrowLeft, MessageCircle, Mail } from "lucide-react";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import RichText from "@/components/RichText";
import { BUSINESS, orderChannel, trialRequestHref } from "@/lib/businessFacts";

const PATH = "/free-trial";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "IPTV Free Trial: Test 24 Hours Before You Buy | CENLIX",
  description:
    "Get a free 24-hour IPTV test from CENLIX. Check channels, picture quality and your player app on your own device and internet connection before you pay.",
});

// Only facts confirmed in lib/businessFacts.ts belong on this page. Trial
// details the owner hasn't confirmed yet (what's included, how many trials per
// customer) are deliberately not stated.
export default function FreeTrialPage() {
  const hours = BUSINESS.freeTrial.hours;
  const channel = orderChannel();
  const href = trialRequestHref();
  const viaLabel = channel === "whatsapp" ? "ON WHATSAPP" : "BY EMAIL";
  const via = channel === "whatsapp" ? "WhatsApp" : "email";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Free Trial", item: `${SITE_URL}${PATH}` },
    ],
  };

  const steps = [
    {
      title: "Send us a trial request",
      text: `Message us on ${via} using the button on this page. Tell us which device and player app you'll watch on, so we can help if setup needs it.`,
    },
    {
      title: "Get your trial login",
      text: "Our team replies with your trial login details and the information your player app needs.",
    },
    {
      title: "Add it to your player app",
      text: "Enter the login in an IPTV player such as TiviMate or IPTV Smarters. Our [device setup guides](/devices) walk through Fire TV, Android TV, Apple TV, Samsung and LG TVs, phones and computers.",
    },
    {
      title: `Test it for ${hours} hours`,
      text: "Watch the way you normally would, on the TV and at the times you usually watch, then decide whether to buy.",
    },
  ];

  const checks = [
    "**Your channels.** Find the channels and programs you watch most, and check that the on-screen guide (EPG) shows what's on. [What an EPG is](/blog/what-is-an-electronic-program-guide-epg).",
    "**Picture quality at busy times.** Watch in the evening on your main TV, not just on a phone at lunchtime.",
    "**Your internet speed.** Use the [IPTV speed calculator](/tools/iptv-speed-calculator) to see what your home needs, and test on the device you watch on.",
    "**Your player app.** Make sure the guide, favorites and channel switching work the way you like ([compare IPTV player apps](/blog/best-iptv-player-apps)). If you're choosing a login type, see [M3U vs Xtream Codes](/blog/m3u-vs-xtream-codes).",
    "**Movies and series.** Try starting, pausing and resuming something on demand.",
    "**Support.** If something doesn't work, contact us during the trial, or try the [troubleshooting guide](/blog/iptv-troubleshooting). It's a good test of how we'll help you later.",
  ];

  const faqs = [
    {
      q: "Is the trial really free?",
      a: `Yes. Requesting a ${hours}-hour trial costs nothing and doesn't involve any payment. Because every CENLIX plan is a one-time payment, the trial can't turn into a paid plan by itself: when the ${hours} hours are up, it simply ends.`,
    },
    {
      q: "Is a free IPTV test the same as a free trial?",
      a: `Yes. Some people call it an IPTV test and others an IPTV free trial. At CENLIX both mean the same thing: a login that works for ${hours} hours, so you can test the service on your own setup before you decide.`,
    },
    {
      q: "How many screens can I use during the trial?",
      a: `The trial covers ${BUSINESS.freeTrial.covers}. If you'd like to watch on more screens at once, choose a plan with 2, 3 or 4 connections. [How connections work](/blog/simultaneous-connections-explained).`,
    },
    {
      q: "What happens after the trial?",
      a: "Nothing, unless you choose a plan. If you'd like to keep watching, [compare the plans](/pricing) and send your order. Your login details arrive by email about " +
        `${BUSINESS.credentialDeliveryMinutes} minutes after your payment is confirmed.`,
    },
    {
      q: "Why try it before buying?",
      a: "IPTV depends on your own internet connection, device and player app, so the only real test is your own setup. It also matters for refunds: our [refund policy](/refund-policy) covers duplicate charges and problems we can't fix, not a change of mind, so testing first protects you.",
    },
    {
      q: "Can I always get a trial?",
      a: "Trials are offered at our discretion, as explained in our [terms of service](/terms). If you have questions before requesting one, [contact us](/contact).",
    },
  ];

  const ctaClass =
    "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all";
  const CtaIcon = channel === "whatsapp" ? MessageCircle : Mail;

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 uppercase">
            <li>
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-brand-orange-dark">
                <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-brand-black">
              Free Trial
            </li>
          </ol>
        </nav>

        <header className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            TRY BEFORE YOU BUY
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl text-brand-black tracking-tight leading-none">
            FREE {hours}-HOUR{" "}
            <br />
            <span className="text-brand-orange">IPTV TRIAL.</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-lg font-sans leading-relaxed">
            Get a free IPTV test for {hours} hours and try CENLIX on your own TV, player app and
            internet connection before you pay. Request your trial {channel === "whatsapp" ? "on WhatsApp" : "by email"},
            add the login to your player, and watch the way you normally would.
          </p>
          <div className="mt-8">
            <a
              href={href}
              {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={ctaClass}
            >
              <CtaIcon aria-hidden="true" className="w-5 h-5" />
              <span>REQUEST MY FREE TRIAL {viaLabel}</span>
            </a>
            <p className="mt-3 text-xs text-brand-gray font-sans">
              No payment needed. The trial covers {BUSINESS.freeTrial.covers} and ends on its own after {hours} hours.
            </p>
          </div>
        </header>

        <figure className="mb-16 max-w-2xl mx-auto">
          <Image
            src={freeTrialPhone}
            alt="Viewer typing a WhatsApp message on a phone in the living room, with the TV playing in the background"
            placeholder="blur"
            sizes="(min-width: 672px) 672px, 100vw"
            className="w-full h-auto rounded-4xl shadow-card"
          />
        </figure>

        <section aria-labelledby="trial-steps" className="mb-16">
          <h2 id="trial-steps" className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-6">
            How to get your free IPTV trial
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-3xl bg-white p-6 border border-brand-black/5 shadow-card">
                <span className="text-xs font-condensed font-bold tracking-wider text-brand-orange-dark uppercase">
                  Step {i + 1}
                </span>
                <h3 className="font-display uppercase text-xl text-brand-black mt-1">{step.title}</h3>
                <p className="mt-2 text-sm text-brand-gray font-sans leading-relaxed">
                  <RichText text={step.text} />
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="trial-checks" className="mb-16">
          <h2 id="trial-checks" className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-3">
            What to check in your {hours}-hour IPTV test
          </h2>
          <p className="text-brand-gray font-sans mb-6">
            A trial is only useful if you test the things that matter to you. Use this checklist:
          </p>
          <ul className="space-y-3">
            {checks.map((text) => (
              <li key={text.slice(0, 30)} className="rounded-2xl bg-white p-5 border border-brand-black/5 text-sm sm:text-base text-brand-gray font-sans leading-relaxed">
                <RichText text={text} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-brand-gray font-sans">
            <RichText text="For a fuller list of what to ask any provider, see [how to choose the best IPTV service in the USA](/blog/how-to-choose-an-iptv-subscription-us)." />
          </p>
        </section>

        <section aria-labelledby="trial-faq" className="mb-16">
          <h2 id="trial-faq" className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-6">
            Free trial questions
          </h2>
          <div className="space-y-5">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-2xl bg-white p-6 border border-brand-black/5">
                <h3 className="font-display uppercase text-lg text-brand-black">{item.q}</h3>
                <p className="mt-2 text-sm sm:text-base text-brand-gray font-sans leading-relaxed">
                  <RichText text={item.a} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-4xl bg-brand-black text-white p-8 sm:p-12 text-center">
          <h2 className="font-display uppercase text-3xl sm:text-4xl">Ready to test it?</h2>
          <p className="mt-3 text-white/70 font-sans">
            Request your free {hours}-hour trial now, or{" "}
            <Link href="/pricing" className="underline underline-offset-2 text-white hover:text-brand-orange">
              compare the IPTV plans and prices
            </Link>
            .
          </p>
          <a
            href={href}
            {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${ctaClass} mt-6`}
          >
            <CtaIcon aria-hidden="true" className="w-5 h-5" />
            <span>REQUEST MY FREE TRIAL {viaLabel}</span>
          </a>
        </section>
      </div>
    </div>
  );
}
