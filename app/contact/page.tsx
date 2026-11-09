import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Customer Support | CENLIX IPTV",
  },
  description:
    "Contact CENLIX customer support for assistance with subscription plans, credentials, and device configuration. Dedicated support for US viewers.",
  alternates: {
    canonical: "https://cenlix.com/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}