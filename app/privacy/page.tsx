import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "CENLIX Privacy Policy. Learn how we collect, safeguard, and respect your personal information under United States privacy standards.",
  alternates: {
    canonical: "https://cenlix.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-brand-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-condensed font-bold tracking-wider text-brand-black/70 hover:text-brand-orange uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO HOME</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-black text-white text-xs font-condensed font-bold tracking-wider mb-4">
            LEGAL DOCUMENTATION
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-6xl text-brand-black tracking-tight leading-none mb-4">
            PRIVACY POLICY
          </h1>
          <p className="text-sm font-mono text-brand-gray">
            Last Updated: November 1, 2026 • Effective for all CENLIX Users in the United States
          </p>
        </div>

        {/* Document Content Card */}
        <div className="rounded-4xl bg-white p-8 sm:p-12 border border-brand-black/5 shadow-card font-sans text-brand-black/90 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">1. OVERVIEW & SCOPE</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              CENLIX Entertainment LLC (&ldquo;CENLIX&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy and is dedicated to protecting the personal data of users interacting with our streaming application, website (cenlix.com), and related services. This Privacy Policy details our data practices and outlines your rights under federal and state privacy statutes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">2. INFORMATION WE COLLECT</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              We collect only the minimum information necessary to maintain account security, provide multi-device synchronization, and deliver reliable video streams:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-brand-gray">
              <li><strong>Account Identifiers:</strong> Email address, hashed password, and account tier.</li>
              <li><strong>Device Telemetry:</strong> Hardware model, operating system version, and client app build used to optimize playback settings and frame rates.</li>
              <li><strong>Payment Records:</strong> Secure tokenized transactions processed through certified PCI-DSS Level 1 compliant processors. CENLIX never stores complete credit card numbers.</li>
              <li><strong>Stream Health Metrics:</strong> Packet loss rates, bitrate adjustments, and diagnostic crash logs to improve CDN routing.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">3. HOW WE USE YOUR INFORMATION</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              We use collected information solely for legitimate operational purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-brand-gray">
              <li>Authenticating active devices and maintaining cross-platform watchlist synchronization.</li>
              <li>Preventing unauthorized account hijacking or fraudulent concurrent connections.</li>
              <li>Providing responsive customer support and technical troubleshooting.</li>
              <li>Delivering vital service announcements and billing notices.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">4. ZERO THIRD-PARTY DATA BROKER SALES</h2>
            <div className="p-5 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 text-brand-black">
              <strong className="block font-condensed font-bold tracking-wider uppercase text-brand-orange text-sm mb-1">
                OUR PRIVACY PLEDGE
              </strong>
              <p className="text-xs sm:text-sm text-brand-black">
                CENLIX does not sell, lease, or monetize your viewing history, search queries, or personal contact information to advertising networks or third-party data aggregators.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">5. DATA SECURITY & ENCRYPTION</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              All communications between your client device and our CDN infrastructure are safeguarded using Transport Layer Security (TLS 1.3) and AES-256 encryption. We enforce strict role-based access controls to safeguard server infrastructure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display uppercase text-2xl text-brand-black">6. YOUR PRIVACY RIGHTS (CCPA / VCDPA)</h2>
            <p className="text-sm sm:text-base text-brand-gray">
              Residents of California, Virginia, Colorado, and other US states with consumer privacy laws have specific rights to request access to their collected personal information, demand data deletion, or request export of their profile. You may exercise these rights at any time by contacting{" "}
              <a href="mailto:privacy@cenlix.com" className="text-brand-orange underline font-semibold">
                privacy@cenlix.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
