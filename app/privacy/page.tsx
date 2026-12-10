import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { BUSINESS, legalEntityName, paymentMethodsSentence } from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy | CENLIX",
  description:
    "What personal information CENLIX collects when you order or contact us, why we use it, who it's shared with, and how to ask us to access or delete it.",
});

/*
 * Written from how the site and service actually work (December 2026):
 * a static website with no accounts, cookies, analytics or third-party scripts;
 * orders and trials sent by the customer over WhatsApp or email; payment through
 * third-party providers. Update this page whenever any of that changes, e.g.
 * when an online checkout, contact-form backend or analytics tool is added.
 * TODO(owner): confirm what the streaming servers log (see "Using the service").
 */
const sections: PolicySection[] = [
  {
    heading: "1. WHO WE ARE",
    body: [
      `This website (cenlix.com) and the CENLIX IPTV subscription service are operated by ${legalEntityName()} ("CENLIX", "we", "us"). This policy explains what personal information we collect, why, and the choices you have.`,
    ],
  },
  {
    heading: "2. INFORMATION WE COLLECT",
    body: ["We only collect what we need to sell, deliver and support your subscription:"],
    list: [
      "**When you order:** your name, the email address for your login details, your main device, player app, preferred payment method and chosen plan. You send these to us yourself, in a WhatsApp message or an email prepared by our order page.",
      "**When you request a trial or contact us:** your message and the contact details it comes with, such as your WhatsApp phone number and profile name, or your email address.",
      "**When you pay:** confirmation of your payment from the payment provider, such as your name, the amount, the date and a transaction reference. For cryptocurrency, the sending wallet address.",
      "**When you use the service:** technical information our streaming service needs to run your subscription and enforce your connection limit, such as when streams start and stop and the IP address they come from.",
    ],
  },
  {
    heading: "3. WHAT THIS WEBSITE DOES NOT COLLECT",
    body: [
      "This website has no user accounts, sets no cookies of its own, and runs no analytics, advertising or tracking scripts. Our order and contact pages don't store or send your details: they simply open WhatsApp or your email app with your message filled in, and nothing reaches us until you choose to send it.",
      "Like any website, our hosting provider may keep standard server logs, such as IP addresses and the pages requested, to operate and secure the site.",
    ],
  },
  {
    heading: "4. HOW WE USE YOUR INFORMATION",
    list: [
      "To process your order and payment, and to email your login details.",
      "To provide setup help and customer support, including trials and plan changes.",
      "To run the service, enforce connection limits and protect accounts from misuse.",
      "To keep records we're required to keep, such as for tax and accounting.",
    ],
    body: [
      "We don't sell your personal information, and we don't use it for advertising.",
    ],
  },
  {
    heading: "5. WHO WE SHARE IT WITH",
    body: [
      "We share personal information only with the service providers that help us operate, and only as needed for that purpose:",
    ],
    list: [
      `**Payment providers.** We accept ${paymentMethodsSentence()}. When you pay, the provider you choose processes your payment under its own privacy policy. We never see or store your full card number.`,
      "**Messaging and email providers.** If you contact us on WhatsApp, your messages are handled by WhatsApp (Meta) under its own terms. Email passes through our email provider.",
      "**Hosting providers** for this website and our streaming service.",
      "**Authorities,** where the law requires it, or to protect our rights or prevent fraud.",
    ],
  },
  {
    heading: "6. HOW LONG WE KEEP IT",
    body: [
      "We keep order and payment records for as long as you're a customer and afterwards for as long as we need them for legal, tax and accounting purposes. We keep support messages for as long as they're useful for helping you. When we no longer need information, we delete it.",
    ],
  },
  {
    heading: "7. YOUR CHOICES AND RIGHTS",
    body: [
      `You can ask us at any time for a copy of the personal information we hold about you, to correct it, or to delete it (except where we must keep it by law). Email ${BUSINESS.supportEmail} from the address you ordered with. Depending on the state you live in, you may have further rights under state privacy laws, and we'll honor them.`,
    ],
  },
  {
    heading: "8. SECURITY",
    body: [
      "We take reasonable steps to protect your information. Your login details are personal: keep them private, because anyone who has them can use your connections. If you think someone else is using your login, contact us.",
    ],
  },
  {
    heading: "9. CHILDREN",
    body: [
      "Our service is for adults. We don't knowingly collect personal information from children under 13. If you believe a child has sent us personal information, contact us and we'll delete it.",
    ],
  },
  {
    heading: "10. CHANGES TO THIS POLICY",
    body: [
      "If we change how we handle personal information, for example by adding online checkout, we'll update this page and the date at the top.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="LEGAL"
      title="PRIVACY POLICY"
      summary="**In short:** we collect only what you send us to order, pay and get support. This website has no accounts, cookies or tracking, and we don't sell your information."
      sections={sections}
    />
  );
}
