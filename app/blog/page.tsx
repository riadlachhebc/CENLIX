import type { Metadata } from "next";
import BlogClient from "@/components/BlogClient";

export const metadata: Metadata = {
  title: {
    absolute: "IPTV Guides, News & Streaming Tutorials | CENLIX",
  },
  description:
    "Expert IPTV tutorials, hardware setup guides, and cord-cutting insights for US viewers streaming on Firestick, Apple TV, and smart devices.",
  alternates: {
    canonical: "https://cenlix.com/blog",
  },
};

export default function BlogListingPage() {
  return <BlogClient />;
}