import type { Metadata } from "next";
import FaqClient from "@/components/FaqClient";

export const metadata: Metadata = {
  title: {
    absolute: "IPTV Subscription FAQ & Help Center | CENLIX",
  },
  description:
    "Find quick answers to common questions about CENLIX IPTV subscriptions, plan options, multi-device connections, and player setup in the US.",
  alternates: {
    canonical: "https://cenlix.com/faq",
  },
};

export default function FaqPage() {
  return <FaqClient />;
}