import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import {
  BUSINESS,
  legalEntityName,
  paymentMethodsSentence,
} from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Service | CENLIX",
  description:
    "The terms for buying and using a CENLIX IPTV subscription: ordering and payment, plan terms without auto-renewal, connections, acceptable use and liability.",
});

/*
 * Draft written from confirmed business facts (lib/businessFacts.ts).
 * Sections 9, 10 and 12 are standard clauses that a lawyer must review and
 * adapt; governing law depends on the registered entity's state.
 * TODO(owner): fill BUSINESS.legalEntity and the governing-law state.
 */
const sections: PolicySection[] = [
  {
    heading: "1. ABOUT THESE TERMS",
    body: [
      `These terms are an agreement between you and ${legalEntityName()} ("CENLIX", "we", "us"). By ordering or using a CENLIX subscription, you agree to them. If you don't agree, please don't order or use the service.`,
    ],
  },
  {
    heading: "2. THE SERVICE",
    body: [
      "CENLIX sells subscriptions that give access to live TV channels and on-demand video over the internet. You receive personal login details (an Xtream Codes login and an M3U playlist URL) to use in a compatible third-party player app.",
      "We don't make or supply player apps or devices, and we aren't responsible for them. You need a compatible device, a player app and an internet connection fast enough for the number of streams you use. See [compatible devices](/devices) and [internet speed requirements](/blog/iptv-internet-speed-requirements).",
      "The channels and titles available can change over time, and individual channels may occasionally be unavailable.",
    ],
  },
  {
    heading: "3. ORDERING AND PAYMENT",
    body: [
      "You place an order by sending us your order details from our [order page](/pricing), on WhatsApp or by email. Our team replies with payment instructions. An order is accepted when we confirm your payment.",
      `Prices are in US dollars, as shown on our [pricing page](/pricing) when you order. We accept ${paymentMethodsSentence()}. Your login details are emailed to you, typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation.`,
    ],
  },
  {
    heading: "4. PLAN TERM AND RENEWAL",
    body: [
      "Each plan covers the term you choose: 1, 3, 6 or 12 months, starting when your login details are delivered. **Plans do not renew automatically, and we never charge you again without a new order.** To continue after your term ends, place a new order. See our [cancellation policy](/cancellation-policy).",
    ],
  },
  {
    heading: "5. FREE TRIAL",
    body: [
      `We offer a free ${BUSINESS.freeTrial.hours}-hour trial on request, so you can test the service on your own devices before paying. Trials are offered at our discretion and end automatically.`,
    ],
  },
  {
    heading: "6. CONNECTIONS AND PERSONAL USE",
    list: [
      "Your subscription is for personal, non-commercial viewing in your household.",
      "Your plan sets how many streams can play at the same time. If more streams start than your plan allows, the oldest stream stops.",
      "You can add connections during your plan by contacting us and paying the difference.",
      "Keep your login details private. You're responsible for use of your login.",
    ],
  },
  {
    heading: "7. ACCEPTABLE USE",
    body: ["You agree not to:"],
    list: [
      "Share, sell or resell your login details or access to the service.",
      "Re-stream, rebroadcast, record for distribution or publicly show content from the service.",
      "Interfere with, overload or try to gain unauthorized access to our systems.",
      "Use the service in breach of any law that applies to you.",
    ],
  },
  {
    heading: "8. SUSPENSION AND TERMINATION",
    body: [
      "We may suspend or end your access if you break these terms, for example by sharing or reselling your login.",
    ],
  },
  {
    heading: "9. REFUNDS",
    body: [
      "Refunds are covered by our [refund policy](/refund-policy). Nothing in these terms limits any rights you have under consumer protection laws that can't be excluded.",
    ],
  },
  {
    heading: "10. DISCLAIMERS AND LIABILITY",
    body: [
      "We work to keep the service available and reliable, but we can't guarantee it will be uninterrupted or error-free, as it depends on internet connections and third-party apps and devices outside our control.",
      "To the extent the law allows, our total liability to you for any claim related to the service is limited to the amount you paid for your current plan term, and we aren't liable for indirect or consequential losses.",
    ],
  },
  {
    heading: "11. TRADEMARKS",
    body: [
      "Device and app names mentioned on this website, such as Amazon Fire TV, Apple TV, Samsung, LG, TiviMate and IPTV Smarters, belong to their owners. We mention them only to explain compatibility and setup; they don't endorse CENLIX.",
    ],
  },
  {
    heading: "12. CHANGES AND GOVERNING LAW",
    body: [
      "We may update these terms. Changes don't affect a plan term you've already paid for, unless the law requires otherwise. These terms are governed by the laws of [STATE — REQUIRED BEFORE LAUNCH], United States.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="LEGAL"
      title="TERMS OF SERVICE"
      summary="**In short:** you pay once for the plan term you choose, plans don't renew automatically, your login is for your household only, and the number of streams you can play at once is set by your plan."
      sections={sections}
    />
  );
}
