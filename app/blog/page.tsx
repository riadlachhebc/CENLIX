import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BlogClient from "@/components/BlogClient";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "IPTV Guides, News & Streaming Tutorials | CENLIX",
  description:
    "Expert IPTV tutorials, hardware setup guides, and cord-cutting insights for US viewers streaming on Firestick, Apple TV, and smart devices.",
});

export default function BlogListingPage() {
  return <BlogClient />;
}