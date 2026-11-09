import type { Metadata, Viewport } from "next";
import { Anton, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://cenlix.com"),
  title: {
    default: "CENLIX | Premium IPTV Subscription Service (United States)",
    template: "%s | CENLIX",
  },
  description:
    "Explore CENLIX IPTV subscriptions for United States viewers. Access live television, sports programming, and on-demand entertainment on your compatible devices.",
  keywords: [
    "CENLIX",
    "IPTV subscription",
    "US IPTV service",
    "live television subscription",
    "sports programming",
    "on-demand IPTV",
    "compatible IPTV plans",
    "Firestick IPTV",
  ],
  authors: [{ name: "CENLIX Entertainment LLC" }],
  creator: "CENLIX Entertainment LLC",
  publisher: "CENLIX Entertainment LLC",
  alternates: {
    canonical: "https://cenlix.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cenlix.com",
    title: "CENLIX | Premium IPTV Subscription Service",
    description:
      "Your destination for premium IPTV subscriptions. Access live television and on-demand entertainment on compatible streaming devices.",
    siteName: "CENLIX",
    images: [
      {
        url: "https://cenlix.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "CENLIX - IPTV Subscription Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CENLIX | Premium IPTV Subscription Service",
    description:
      "Explore flexible IPTV subscription plans for your home devices. Live television, sports coverage, and on-demand entertainment.",
    creator: "@cenlix",
    images: ["https://cenlix.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://cenlix.com/#organization",
        "name": "CENLIX Entertainment LLC",
        "url": "https://cenlix.com",
        "logo": "https://cenlix.com/logo.png",
        "description": "Premium IPTV subscription service for customers in the United States.",
        "sameAs": [
          "https://twitter.com/cenlix",
          "https://facebook.com/cenlix"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://cenlix.com/#website",
        "url": "https://cenlix.com",
        "name": "CENLIX",
        "publisher": {
          "@id": "https://cenlix.com/#organization"
        }
      }
    ]
  };

  return (
    <html lang="en" className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-bg text-brand-black selection:bg-brand-orange selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
