import type { Metadata, Viewport } from "next";
import { Anton, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/seo";
import { BUSINESS } from "@/lib/businessFacts";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  // 800 removed: unused (checked December 16, 2026).
  weight: ["400", "600", "700"],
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CENLIX | Premium IPTV Subscription Service (USA)",
    template: "%s | CENLIX",
  },
  description:
    "Premium IPTV subscription service for US viewers. Stream 27,000+ live channels, 150,000+ movies & 50,000+ TV series on Firestick, Smart TVs & mobile.",
  authors: [{ name: "CENLIX", url: SITE_URL }],
  creator: "CENLIX",
  publisher: "CENLIX",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "CENLIX | Premium IPTV Subscription Service (USA)",
    description:
      "Premium IPTV subscription service for US viewers. Stream 27,000+ live channels, 150,000+ movies & 50,000+ TV series on Firestick, Smart TVs & mobile.",
    siteName: "CENLIX",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "CENLIX - IPTV Subscription Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CENLIX | Premium IPTV Subscription Service (USA)",
    description:
      "Premium IPTV subscription service for US viewers. Stream 27,000+ live channels, 150,000+ movies & 50,000+ TV series on Firestick, Smart TVs & mobile.",
    images: [`${SITE_URL}/og-image.jpg`],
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
        "@id": `${SITE_URL}/#organization`,
        "name": "CENLIX",
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          "url": `${SITE_URL}/logo.png`,
          "caption": "CENLIX",
        },
        "image": `${SITE_URL}/logo.png`,
        "description": "Premium IPTV subscription service for customers in the United States.",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": BUSINESS.supportEmail,
          "availableLanguage": ["en"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "CENLIX",
        "description": "Premium IPTV Subscription Service for United States Viewers",
        "publisher": {
          "@id": `${SITE_URL}/#organization`,
        },
        "inLanguage": "en-US",
      },
    ],
  };

  return (
    <html lang="en-US" className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable}`}>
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
