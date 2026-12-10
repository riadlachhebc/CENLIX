import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import SpeedCalculator from "@/components/SpeedCalculator";
import RichText from "@/components/RichText";
import { STREAM_QUALITIES, HEADROOM_PERCENT, SPEED_SOURCES } from "@/lib/speedFigures";

const PATH = "/tools/iptv-speed-calculator";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "IPTV Speed Calculator: How Many Mbps Do You Need? | CENLIX",
  description:
    "Free IPTV speed calculator: enter how many screens watch at once in HD, Full HD or 4K and see the download speed you need, based on FCC guidelines.",
});

export default function SpeedCalculatorPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "IPTV Speed Calculator", item: `${SITE_URL}${PATH}` },
    ],
  };

  const howItWorks = [
    "Each screen that plays at the same time is a separate stream, so the speeds add up.",
    `Per-stream figures come from the FCC's Broadband Speed Guide: ${STREAM_QUALITIES.map(
      (q) => `${q.label} ${q.mbps} Mbps`
    ).join(", ")}. The Netflix Help Center gives lower figures for its own on-demand video; we use the FCC's because live TV is encoded in real time and can need more bandwidth.`,
    `The optional ${HEADROOM_PERCENT}% margin covers other internet use in your home. It's our own rule of thumb, not an official figure.`,
    "Wi-Fi often delivers much less than your plan's advertised speed. Measure on the device you watch on, and see [how to improve your home Wi-Fi](/blog/improving-home-internet-connection-for-streaming).",
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-6xl mx-auto">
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
              IPTV Speed Calculator
            </li>
          </ol>
        </nav>

        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            FREE TOOL
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl text-brand-black tracking-tight leading-none">
            IPTV INTERNET{" "}
            <br />
            <span className="text-brand-orange">SPEED CALCULATOR.</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-lg font-sans leading-relaxed">
            Tell us how many screens watch at the same time, and at what quality. We&apos;ll show the
            download speed your home needs, and whether your connection is enough.
          </p>
        </div>

        <SpeedCalculator />

        <section aria-labelledby="how-calculated" className="mt-16 max-w-3xl mx-auto">
          <h2
            id="how-calculated"
            className="font-display uppercase text-3xl sm:text-4xl text-brand-black"
          >
            HOW WE CALCULATE IT
          </h2>
          <ul className="mt-4 list-disc pl-6 space-y-2 text-base text-brand-gray font-sans leading-relaxed marker:text-brand-orange">
            {howItWorks.map((text) => (
              <li key={text}>
                <RichText text={text} />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-brand-gray font-sans leading-relaxed">
            <RichText text="For the full explanation, including how to test your speed and what to do when streams buffer, read our [IPTV internet speed requirements guide](/blog/iptv-internet-speed-requirements). If your speed is fine but one device keeps buffering, try the [IPTV troubleshooting guide](/blog/iptv-troubleshooting)." />
          </p>

          <h2 className="mt-10 font-condensed font-bold uppercase tracking-wider text-sm text-brand-black">
            SOURCES
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm text-brand-gray font-sans">
            {SPEED_SOURCES.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-brand-black"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-brand-gray">Sources checked on December 10, 2026.</p>
        </section>
      </div>
    </div>
  );
}
