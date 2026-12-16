import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  CreditCard,
  Mail,
  Tv,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Layers,
} from "lucide-react";
import WaveMesh from "@/components/WaveMesh";
import RichText from "@/components/RichText";
import {
  BUSINESS,
  paymentMethodsSentence,
} from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/how-it-works",
  title: "How to Get an IPTV Subscription in 3 Steps | CENLIX",
  description:
    "Start CENLIX in 3 steps: choose a plan (or try it free for 24 hours), pay, and get your login by email in about 5 minutes. Then add it to your player app.",
});

export default function HowItWorksPage() {
  const steps = [
    {
      num: "01",
      badge: "STEP ONE",
      title: "CHOOSE YOUR PLAN",
      desc: "Pick a plan length and the number of screens that need to play at the same time. Every plan includes the same catalog.",
      details: [
        "Select from 3-month, 6-month, or 12-month terms, or start with a free 24-hour trial",
        "Choose 1 to 4 simultaneous connections for your household ([compare plans](/pricing))",
        `Not sure yet? [Request a free ${BUSINESS.freeTrial.hours}-hour trial](/free-trial) first`,
      ],
      icon: CreditCard,
      color: "brand-orange",
      ctaText: "VIEW SUBSCRIPTION PLANS",
      ctaHref: "/pricing",
    },
    {
      num: "02",
      badge: "STEP TWO",
      title: "SEND YOUR ORDER AND PAY",
      desc: `Select Order on WhatsApp on your plan. WhatsApp opens with your plan and price already written; send the message and our team replies with payment instructions. We accept ${paymentMethodsSentence()}. Your login details are emailed to you, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation. You pay once per plan, and plans don't renew automatically.`,
      details: [
        "Enter your email address carefully: it's where your login is sent",
        "Tell us your main device and preferred player app so we can include the right setup notes",
        `Check your inbox (and spam folder) for your credentials within about ${BUSINESS.credentialDeliveryMinutes} minutes`,
      ],
      icon: Mail,
      color: "brand-purple",
      ctaText: "COMPARE PLANS",
      ctaHref: "/pricing",
    },
    {
      num: "03",
      badge: "STEP THREE",
      title: "ACTIVATE AND ENJOY",
      desc: "Follow the setup instructions for your compatible device and start enjoying the content included in your subscription.",
      details: [
        "Install a compatible IPTV player such as TiviMate or IPTV Smarters ([device setup guides](/devices))",
        "Enter your Xtream Codes login or M3U playlist URL ([which one should you use?](/blog/m3u-vs-xtream-codes))",
        "Let the program guide (EPG) load, then start watching",
      ],
      icon: Tv,
      color: "brand-green",
      ctaText: "CONTACT SUPPORT",
      ctaHref: "/contact",
    },
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            SUBSCRIPTION ONBOARDING
          </span>
          <h1 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl text-brand-black tracking-tight leading-none">
            HOW CENLIX WORKS:{" "}
            <br />
            <span className="text-brand-orange">THREE SIMPLE STEPS.</span>
          </h1>
          <p className="mt-6 text-brand-gray text-base sm:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            Choose a plan, pay, and get your login by email in about {BUSINESS.credentialDeliveryMinutes} minutes. Then add it to a player app on your TV, phone or computer.
          </p>
        </div>

        {/* 3 Detailed Steps */}
        <div className="space-y-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Number & Icon (Col 1-3) */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between border-b lg:border-b-0 lg:border-r border-brand-black/10 pb-6 lg:pb-0 lg:pr-8">
                  <span className="font-display text-6xl sm:text-7xl text-brand-black/15">
                    {step.num}
                  </span>
                  <div className="w-16 h-16 rounded-3xl bg-brand-bg flex items-center justify-center text-brand-black shadow-inner">
                    <Icon className="w-8 h-8 text-brand-orange" />
                  </div>
                </div>

                {/* Content (Col 4-12) */}
                <div className="lg:col-span-9">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-orange/15 text-brand-orange text-xs font-condensed font-bold tracking-wider mb-3">
                    {step.badge}
                  </span>
                  <h2 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-3">
                    {step.title}
                  </h2>
                  <p className="text-brand-gray text-base font-sans leading-relaxed mb-6">
                    {step.desc}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-brand-black/5 mb-6">
                    {step.details.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2.5 text-sm font-sans text-brand-black/85">
                        <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                        <span>
                          <RichText text={item} />
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={step.ctaHref}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#101010] text-white font-condensed font-bold tracking-wider text-xs hover:bg-brand-orange transition-colors"
                  >
                    <span>{step.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Before you start / after you order / renewals */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              title: "BEFORE YOU START",
              items: [
                "A supported device: Fire TV, Android TV, Apple TV, Samsung or LG TV, phone or computer ([check yours](/devices))",
                "A player app such as TiviMate, UHF or IPTV Smarters ([compare players](/blog/best-iptv-player-apps))",
                "Enough internet speed for every screen you'll use at once ([speed calculator](/tools/iptv-speed-calculator))",
                `${BUSINESS.freeTrial.channel} to order, and an email address you check for your login`,
              ],
            },
            {
              title: "AFTER YOU ORDER",
              items: [
                `You send your order on ${BUSINESS.freeTrial.channel} with your plan and price already filled in`,
                "We reply with payment instructions for the method you choose",
                `Your login is emailed, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation`,
                "You add it to your player; if anything doesn't work, [contact support](/contact)",
              ],
            },
            {
              title: "RENEWING, UPGRADING, CANCELLING",
              items: [
                "Plans don't renew automatically: to continue, you place a new order before your term ends",
                "Need more screens mid-plan? Contact support and pay the difference",
                "Nothing to cancel at the end of a term ([cancellation policy](/cancellation-policy))",
                "Duplicate charges and problems we can't fix within 72 hours are refunded ([refund policy](/refund-policy))",
              ],
            },
          ].map((col) => (
            <section key={col.title} className="rounded-4xl bg-white p-8 border border-brand-black/5 shadow-card">
              <h2 className="font-display uppercase text-2xl text-brand-black mb-4">{col.title}</h2>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-sans text-brand-black/85 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Common questions */}
        <section className="mt-16 rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card">
          <h2 className="font-display uppercase text-3xl sm:text-4xl text-brand-black mb-6">COMMON QUESTIONS ABOUT GETTING STARTED</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {[
              {
                q: "How long does it take to get my login?",
                a: `Typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation. Check your spam folder if it hasn't arrived, then [contact support](/contact).`,
              },
              {
                q: "Can I try CENLIX before paying?",
                a: `Yes. Request a free ${BUSINESS.freeTrial.hours}-hour trial on ${BUSINESS.freeTrial.channel}. [How the trial works](/free-trial).`,
              },
              {
                q: "How do I pay?",
                a: `We accept ${paymentMethodsSentence()}. You pay once per plan term.`,
              },
              {
                q: "How long does setup take?",
                a: "On a Fire TV, most people finish in about 15 minutes. [Fire TV setup guide](/blog/iptv-on-fire-tv-compatible-playback-apps).",
              },
            ].map((f) => (
              <div key={f.q}>
                <h3 className="font-condensed font-bold text-lg text-brand-black leading-snug">{f.q}</h3>
                <p className="mt-1 text-base text-brand-gray font-sans leading-relaxed">
                  <RichText text={f.a} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Device Compatibility Card */}
        <div className="mt-16 rounded-4xl bg-[#101010] text-white p-8 sm:p-12 border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-condensed font-bold tracking-wider text-brand-green uppercase">
              UNIVERSAL PLAYER COMPATIBILITY
            </span>
            <h3 className="font-display uppercase text-3xl sm:text-4xl text-white mt-1">
              USE YOUR PREFERRED PLAYBACK APP
            </h3>
            <p className="text-white/70 text-sm sm:text-base font-sans mt-3">
              CENLIX subscriptions provide standard Xtream Codes and M3U formats, meaning you can use proven playback apps like TiviMate, IPTV Smarters, and XCIPTV on Amazon Fire TV, Android TV, Smart TVs, and Apple devices.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <Link
              href="/devices"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-condensed font-bold tracking-wider text-white gradient-orange-cta shadow-glow hover:brightness-110 active:scale-95 transition-all"
            >
              <span>SEE COMPATIBLE DEVICES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 pointer-events-none">
            <WaveMesh theme="purple" showDots={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
