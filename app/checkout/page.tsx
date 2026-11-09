import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: {
    absolute: "Secure Subscription Checkout | CENLIX",
  },
  description:
    "Review and complete your CENLIX IPTV subscription order. Fast automated credential delivery to your email address.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}