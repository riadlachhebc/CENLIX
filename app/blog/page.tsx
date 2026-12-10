import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BlogClient from "@/components/BlogClient";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "IPTV Guides: Setup, Speed & Troubleshooting | CENLIX",
  description:
    "IPTV guides for US viewers: setting up Fire TV and smart TVs, internet speed, connections, EPG, troubleshooting and how to choose an IPTV service.",
});

export default function BlogListingPage() {
  return <BlogClient />;
}