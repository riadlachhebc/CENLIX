import React from "react";
import RichText from "@/components/RichText";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import multiDevice from "@/assets/brand/multi-device.webp";
import {
  Tv,
  Film,
  Trophy,
  Calendar,
  Layers,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Shield,
  Clock,
} from "lucide-react";
import WaveMesh from "@/components/WaveMesh";
import EntertainmentScreenMockup from "@/components/EntertainmentScreenMockup";
import { SERVICE_CATALOG, getSubscriptionPrice } from "@/lib/pricingData";
import { BUSINESS } from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/features",
  title: "USA IPTV Channels, Movies & Series Included | CENLIX",
  description:
    "Explore what is included in your CENLIX subscription: 27,000+ live channels, 150,000+ movies, 50,000+ series, and full Electronic Program Guide (EPG).",
});

export default function FeaturesPage() {
  const deepFeatures = [
    {
      id: "live-tv",
      badge: "LIVE BROADCASTS",
      title: "LIVE TELEVISION ENTERTAINMENT",
      desc: `Access ${SERVICE_CATALOG.liveChannels} international live television channels across news, national networks, regional feeds, and entertainment.`,
      specs: [
        `${SERVICE_CATALOG.liveChannels} international live channels`,
        "High-definition and 4K stream options where supported",
        "Consistent stream routing designed for US audiences",
        "Seamless compatibility with your preferred player's guide",
      ],
      theme: "orange" as const,
    },
    {
      id: "epg-feed",
      badge: "PROGRAM GUIDE",
      title: "ELECTRONIC PROGRAM GUIDE (EPG)",
      desc: "Every subscription includes access to our Electronic Program Guide feed, providing upcoming schedule metadata, air times, and program descriptions directly to your playback player. [Learn how the program guide works](/blog/what-is-an-electronic-program-guide-epg).",
      specs: [
        "XMLTV and Xtream EPG feed support",
        "Daily automated schedule updates",
        "Detailed episode titles and program notes",
        "Multi-timezone synchronization for US viewers",
      ],
      theme: "purple" as const,
    },
    {
      id: "vod-catalog",
      badge: "ON-DEMAND ENTERTAINMENT",
      title: "ON-DEMAND MOVIES & SERIES",
      desc: `Explore our on-demand video library featuring ${SERVICE_CATALOG.movies} feature films and ${SERVICE_CATALOG.series} complete television series seasons ready to stream anytime.`,
      specs: [
        `${SERVICE_CATALOG.movies} on-demand feature films`,
        `${SERVICE_CATALOG.series} complete TV series seasons`,
        "Regularly updated catalog additions",
        "Direct categorization by genre and release date",
      ],
      theme: "green" as const,
    },
    {
      id: "universal-formats",
      badge: "APP COMPATIBILITY",
      title: "XTREAM CODES & M3U COMPATIBILITY",
      desc: "Your subscription credentials are provided in standard industry formats, ensuring broad compatibility with popular third-party IPTV media players across all major streaming devices. [M3U vs Xtream Codes: which should you use?](/blog/m3u-vs-xtream-codes)",
      specs: [
        "Xtream Codes API credentials (Server URL, Username, Password)",
        "Standard M3U playlist URL support",
        "Compatible with TiviMate, IPTV Smarters, XCIPTV, and more",
        "[Step-by-step setup guides](/devices) for popular players",
      ],
      theme: "dark" as const,
    },
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            SUBSCRIPTION CAPABILITIES
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            WHAT&apos;S INCLUDED IN{" "}
            <br />
            <span className="text-brand-orange">YOUR CENLIX SUBSCRIPTION.</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            Discover the {SERVICE_CATALOG.liveChannels} live channels, {SERVICE_CATALOG.movies} movies, and {SERVICE_CATALOG.series} TV series provided with your CENLIX IPTV subscription.
          </p>
        </div>

        {/* Live Interface Preview Hero */}
        <div className="mb-20 sm:mb-28">
          <EntertainmentScreenMockup />
        </div>

        {/* Deep Feature Sections */}
        <div className="space-y-12">
          {deepFeatures.map((feat, idx) => (
            <div
              key={feat.id}
              className={`rounded-[36px] bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Text column */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:col-start-6" : ""}`}>
                <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-condensed font-bold tracking-wider mb-3">
                  {feat.badge}
                </span>
                <h2 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-4">
                  {feat.title}
                </h2>
                <p className="text-brand-gray text-base font-sans leading-relaxed mb-6">
                  <RichText text={feat.desc} />
                </p>

                {/* Specs list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-brand-black/5">
                  {feat.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-xs sm:text-sm text-brand-black/80 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>
                        <RichText text={spec} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graphic container with WaveMesh */}
              <div
                className={`lg:col-span-5 h-64 sm:h-72 rounded-3xl overflow-hidden relative shadow-inner ${
                  idx % 2 === 1 ? "lg:col-start-1" : ""
                }`}
              >
                <WaveMesh theme={feat.theme} showDots={true} intensity="medium" />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <div className="bg-black/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-white">
                    <span className="font-display uppercase text-xl sm:text-2xl tracking-wider block">
                      {feat.badge}
                    </span>
                    <span className="text-xs font-condensed text-white/70">
                      CENLIX SUBSCRIPTION SERVICE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* One subscription on every screen */}
        <figure className="mt-20 sm:mt-28 max-w-5xl mx-auto">
          <Image
            src={multiDevice}
            alt="The same live football game playing on a TV, a laptop, a tablet and a phone"
            placeholder="blur"
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="w-full h-auto rounded-4xl shadow-card"
          />
          <figcaption className="mt-4 text-center text-sm text-brand-gray font-sans">
            Watch on your TV, laptop, tablet or phone. Plans cover 1 to 4 screens at once.{" "}
            <Link href="/blog/simultaneous-connections-explained" className="text-brand-orange-dark font-semibold underline underline-offset-2">
              How connections work
            </Link>
          </figcaption>
        </figure>

        {/* Feature Comparison Matrix */}
        <div className="mt-20 sm:mt-28 rounded-4xl bg-brand-black text-white p-8 sm:p-12 border border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-condensed font-bold tracking-wider text-brand-green uppercase">
              MODERN ENTERTAINMENT COMPARISON
            </span>
            <h3 className="font-display uppercase text-3xl sm:text-5xl text-white mt-1">
              IPTV SUBSCRIPTION VS. TRADITIONAL CABLE
            </h3>
            <p className="text-white/60 text-sm mt-2 font-sans">
              Why US viewers choose an IPTV subscription service over legacy cable contracts.{" "}
              <Link href="/blog/iptv-vs-cable" className="text-white underline underline-offset-2 hover:text-brand-green">
                Read the full IPTV vs. cable comparison
              </Link>
              .
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-sans">
              <thead>
                <tr className="border-b border-white/10 font-condensed tracking-wider text-xs text-white/50 uppercase">
                  <th className="py-4 px-4">FEATURE</th>
                  <th className="py-4 px-4 text-brand-orange font-bold">CENLIX IPTV SUBSCRIPTION</th>
                  <th className="py-4 px-4">TRADITIONAL CABLE / SATELLITE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Catalog Breadth</td>
                  <td className="py-4 px-4 text-brand-green font-bold">27K+ Live TV • 150K+ Movies • 50K+ Series</td>
                  <td className="py-4 px-4 text-white/60">Limited bundle packages</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Hardware Requirement</td>
                  <td className="py-4 px-4 text-brand-green font-bold">Your Existing Streaming Devices</td>
                  <td className="py-4 px-4 text-white/60">Proprietary Leased Set-Top Box</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Contract Commitment</td>
                  <td className="py-4 px-4 text-brand-green font-bold">3, 6, or 12 Month Term Choice, No Auto-Renewal</td>
                  <td className="py-4 px-4 text-white/60">Varies; promotional prices can require a term</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Extra Screens</td>
                  <td className="py-4 px-4 text-brand-green font-bold">1 to 4 Simultaneous Connections</td>
                  <td className="py-4 px-4 text-white/60">Often an extra box and fee per TV</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Electronic Program Guide (EPG)</td>
                  <td className="py-4 px-4 text-brand-green font-bold">Included in Every Plan</td>
                  <td className="py-4 px-4 text-white/60">Built into the provider&apos;s box</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Try Before You Commit</td>
                  <td className="py-4 px-4 text-brand-green font-bold">Free {BUSINESS.freeTrial.hours}-Hour Trial</td>
                  <td className="py-4 px-4 text-white/60">Varies by provider</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Same catalog on every plan + FAQ */}
        <div className="mt-20 sm:mt-28 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card space-y-4">
            <h2 className="font-display uppercase text-3xl text-brand-black">THE SAME CATALOG ON EVERY PLAN</h2>
            <p className="text-base text-brand-gray font-sans leading-relaxed">
              <RichText
                text={`Every CENLIX plan includes the full catalog: live channels, movies, series and the program guide. Plans only differ in length (3, 6 or 12 months) and in how many screens can play at once (1 to 4). Prices start at ${getSubscriptionPrice(3, 1).priceFormatted}, and longer plans cost less per month. [Compare every price](/pricing#price-grid).`}
              />
            </p>
            <h3 className="font-condensed font-bold uppercase tracking-wider text-lg text-brand-black pt-2">WHAT YOU NEED TO WATCH</h3>
            <ul className="list-disc pl-5 space-y-2 text-base text-brand-gray font-sans leading-relaxed marker:text-brand-orange">
              <li>
                <RichText text="A supported device: Fire TV, Android TV, Apple TV, a Samsung or LG smart TV, a phone or a computer. [Check your device](/devices)." />
              </li>
              <li>
                <RichText text="A player app such as TiviMate, UHF or IPTV Smarters. [Compare IPTV player apps](/blog/best-iptv-player-apps)." />
              </li>
              <li>
                <RichText text="Enough internet speed for every screen you'll use at once. [Use the speed calculator](/tools/iptv-speed-calculator)." />
              </li>
            </ul>
          </section>

          <section className="rounded-4xl bg-white p-8 sm:p-10 border border-brand-black/5 shadow-card space-y-5">
            <h2 className="font-display uppercase text-3xl text-brand-black">QUESTIONS ABOUT WHAT&apos;S INCLUDED</h2>
            {[
              {
                q: "Do all plans include the same channels and movies?",
                a: "Yes. The catalog is the same on every plan; you choose only the length and the number of simultaneous connections.",
              },
              {
                q: "Is the program guide included?",
                a: "Yes. Guide data comes with your login. With an Xtream Codes login, most players load it automatically. [How the EPG works](/blog/what-is-an-electronic-program-guide-epg).",
              },
              {
                q: "Can I watch on more than one TV?",
                a: "Yes. You can add your login to as many devices as you like; your plan's connections decide how many play at once. [Connections explained](/blog/simultaneous-connections-explained).",
              },
              {
                q: "Can I try it before I pay?",
                a: `Yes. Request a free ${BUSINESS.freeTrial.hours}-hour trial on ${BUSINESS.freeTrial.channel} and test it on your own TV. [How the free trial works](/free-trial).`,
              },
            ].map((f) => (
              <div key={f.q}>
                <h3 className="font-condensed font-bold text-lg text-brand-black leading-snug">{f.q}</h3>
                <p className="mt-1 text-base text-brand-gray font-sans leading-relaxed">
                  <RichText text={f.a} />
                </p>
              </div>
            ))}
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-base text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all"
          >
            <span>CONFIGURE YOUR SUBSCRIPTION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
