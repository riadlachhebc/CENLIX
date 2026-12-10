import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PolicyPage, { PolicySection } from "@/components/PolicyPage";
import { BUSINESS } from "@/lib/businessFacts";

export const metadata: Metadata = pageMetadata({
  path: "/cancellation-policy",
  title: "Cancellation Policy | CENLIX",
  description:
    "CENLIX plans don't renew automatically, so there's nothing to cancel: your plan simply ends with its term. How to renew, upgrade or stop early.",
});

/* Manual renewal confirmed by the owner (BUSINESS.renewal = "manual"). */
const sections: PolicySection[] = [
  {
    heading: "1. NO AUTOMATIC RENEWAL",
    body: [
      "Every CENLIX plan is a one-time payment for the term you choose: 1, 3, 6 or 12 months. **Plans don't renew automatically, and we never charge you again unless you place a new order.** There's no subscription to cancel and no cancellation fee.",
    ],
  },
  {
    heading: "2. WHEN YOUR PLAN ENDS",
    body: [
      "Your login keeps working until the end of the term you paid for, then stops. You don't need to do anything.",
    ],
  },
  {
    heading: "3. RENEWING",
    body: [
      `To keep watching, place a new order before your plan ends from our [pricing page](/pricing), or contact us at ${BUSINESS.supportEmail}. Include the email address you ordered with.`,
    ],
  },
  {
    heading: "4. STOPPING EARLY",
    body: [
      "You can stop using CENLIX at any time. Unused time left on a plan isn't refunded, except as described in our [refund policy](/refund-policy).",
    ],
  },
  {
    heading: "5. CHANGING YOUR PLAN",
    body: [
      "Need more simultaneous connections partway through a plan? [Contact support](/contact) and we'll upgrade your plan; you pay the difference. [How many connections do you need?](/blog/simultaneous-connections-explained)",
    ],
  },
];

export default function CancellationPolicyPage() {
  return (
    <PolicyPage
      eyebrow="CUSTOMER POLICIES"
      title="CANCELLATION POLICY"
      summary="**In short:** CENLIX plans don't renew automatically. Your plan ends at the end of the term you paid for, with nothing to cancel and no fees."
      sections={sections}
    />
  );
}
