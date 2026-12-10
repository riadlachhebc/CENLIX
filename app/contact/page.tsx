import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Customer Support | CENLIX IPTV",
  description:
    "Contact CENLIX customer support for assistance with subscription plans, credentials, and device configuration. Dedicated support for US viewers.",
});

export default function ContactPage() {
  return <ContactClient />;
}