import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";
import { pageMetadata } from "@/lib/seo";

// Checkout is reachable by crawlers (not disallowed in robots.txt) so that
// Google can see this noindex directive. "follow" lets link equity flow back
// to /pricing and the support pages.
export const metadata: Metadata = pageMetadata({
  path: "/checkout",
  title: "Order Your Subscription | CENLIX",
  description:
    "Choose your CENLIX plan and send your order. Our team replies with payment instructions, and your login is emailed after payment confirmation.",
  robots: {
    index: false,
    follow: true,
  },
});

export default function CheckoutPage() {
  return <CheckoutClient />;
}
