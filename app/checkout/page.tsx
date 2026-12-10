import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";
import { pageMetadata } from "@/lib/seo";

// Checkout is reachable by crawlers (not disallowed in robots.txt) so that
// Google can see this noindex directive. "follow" lets link equity flow back
// to /pricing and the support pages.
export const metadata: Metadata = pageMetadata({
  path: "/checkout",
  title: "Secure Subscription Checkout | CENLIX",
  description:
    "Review and complete your CENLIX IPTV subscription order. Your credentials are sent to your email address after your order is confirmed.",
  robots: {
    index: false,
    follow: true,
  },
});

export default function CheckoutPage() {
  return <CheckoutClient />;
}
