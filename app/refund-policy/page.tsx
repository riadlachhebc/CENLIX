import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { BUSINESS } from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/refund-policy",
  title: "Refund Policy | CENLIX",
  description:
    "When CENLIX refunds a subscription: duplicate charges and service problems we can't fix within 72 hours of purchase. Try the free 24-hour trial first.",
});

/*
 * Refund rules confirmed by the owner (keep the existing criteria):
 * duplicate charges, and service failures not resolved by support within
 * 72 hours of purchase. See BUSINESS.refundCases.
 */
const sections: PolicySection[] = [
  {
    heading: "1. TRY BEFORE YOU BUY",
    body: [
      `Because a subscription is delivered digitally as soon as your payment is confirmed, we ask you to test CENLIX first. Our [free ${BUSINESS.freeTrial.hours}-hour trial](/free-trial) lets you check the service on your own device, player app and internet connection before you pay. You can also check [compatible devices](/devices) and the [internet speed you'll need](/tools/iptv-speed-calculator).`,
    ],
  },
  {
    heading: "2. WHEN YOU CAN GET A REFUND",
    body: ["We refund your payment in these cases:"],
    list: [
      "**Duplicate charge:** you were charged more than once for the same plan and period.",
      "**Service failure we can't fix:** the service doesn't work for you, you tell us within 72 hours of purchase, and our support team can't resolve the problem within 72 hours of your purchase.",
    ],
  },
  {
    heading: "3. WHEN REFUNDS DON'T APPLY",
    body: [
      "Outside the cases above, payments aren't refundable. That includes changing your mind after your login has been delivered, unused time left on a plan, and problems caused by your own device, player app or internet connection that our support team has offered to help with.",
      "Nothing in this policy affects any rights you have under consumer protection laws that can't be excluded.",
    ],
  },
  {
    heading: "4. LET US HELP FIRST",
    body: [
      "Most problems are settings in the player app and can be fixed quickly. Before asking for a refund, see the [troubleshooting guide](/blog/iptv-troubleshooting) or [contact support](/contact), and we'll work with you to get it running.",
    ],
  },
  {
    heading: "5. HOW TO REQUEST A REFUND",
    body: [
      `Email ${BUSINESS.supportEmail}, or message us on the channel you ordered through, with the email address you ordered with, the plan, the date and payment method, and a short description of the problem.`,
      "Approved refunds are paid back to your original payment method where possible. If that isn't possible, for example with some cryptocurrency or payment-app transfers, we'll agree another way to return your money.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      eyebrow="CUSTOMER POLICIES"
      title="REFUND POLICY"
      summary={`**In short:** try CENLIX free for ${BUSINESS.freeTrial.hours} hours before you buy. We refund duplicate charges, and service problems you report within 72 hours of purchase that we can't fix within that time.`}
      sections={sections}
    />
  );
}
