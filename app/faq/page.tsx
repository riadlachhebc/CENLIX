import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import FaqClient from "@/components/FaqClient";

export const metadata: Metadata = pageMetadata({
  path: "/faq",
  title: "IPTV Subscription FAQ: Trials, Connections, Setup | CENLIX",
  description:
    "Find quick answers to common questions about CENLIX IPTV subscriptions, plan options, multi-device connections, and player setup in the US.",
});

export default function FaqPage() {
  return <FaqClient />;
}