# CENLIX SEO Audit: Phase 0 — Architecture & Codebase Discovery

**Date:** November 9, 2026  
**Target Market:** United States (en-US, USD)  
**Business Model:** IPTV Subscription Service (Not a player app, media player developer, or software download site)  
**Catalog Baseline:** 27,000+ Live Channels | 150,000+ Movies | 50,000+ TV Series  
**Base Pricing:** 1 Mo $14.99 | 3 Mo $33.99 | 6 Mo $51.99 | 12 Mo $68.99  
**Git Branch:** `seo-optimization`  

---

## 1. Technical Architecture & Environment Discovery

| Parameter | Detected Value | Verification Method | Status |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js 14.2.23 (resolving 14.2.35) | `package.json`, `npm run build` | `[VERIFIED]` |
| **UI Library** | React 18.3.1 | `package.json` | `[VERIFIED]` |
| **Language & Tooling** | TypeScript 5.6.3 | `tsconfig.json` | `[VERIFIED]` |
| **Styling Framework** | Tailwind CSS 3.4.15 (dark theme, orange accent `#FF4A27`) | `tailwind.config.ts`, `globals.css` | `[VERIFIED]` |
| **Icons Library** | `lucide-react` (0.460.0) | `package.json` | `[VERIFIED]` |
| **Routing Architecture** | Next.js App Router (`app/` directory) | Directory structure | `[VERIFIED]` |
| **Rendering Strategy** | Hybrid SSG / Prerendered Static Content (`○ Static` & `● SSG`) | `npm run build` output trace | `[VERIFIED]` |
| **Next.js Config** | `reactStrictMode: true`, `images: { unoptimized: true }` | `next.config.mjs` | `[VERIFIED]` |
| **Static Assets (`public/`)** | Missing directory (`Test-Path public` returned `False`) | Filesystem check | `[VERIFIED]` |
| **Metadata Mechanism** | Root `Metadata` in `app/layout.tsx` + route exports | Route files | `[VERIFIED]` |
| **Sitemap Mechanism** | Dynamic route handler `app/sitemap.ts` (`/sitemap.xml`) | `app/sitemap.ts` | `[VERIFIED]` |
| **Robots Mechanism** | Dynamic route handler `app/robots.ts` (`/robots.txt`) | `app/robots.ts` | `[VERIFIED]` |
| **Hosting Platform** | Generic Node.js / Vercel-ready (no platform lock-in file) | Root directory scan | `[VERIFIED]` |

---

## 2. Comprehensive Inventory of Routes & Pages

All 19 routes in the application have been examined for sitemap inclusion, indexability, metadata completeness, and heading structure:

| Route Path | Source File | Status in Sitemap | Indexable? | Current `<title>` Status | H1 Tag Found? | Status & Observations |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| `/` | `app/page.tsx` | Yes (1.0) | Yes | Custom (Root default) | Yes (`YOUR FAVORITE ENTERTAINMENT...`) | `[VERIFIED]` Needs keyword refinement in H1 |
| `/pricing` | `app/pricing/page.tsx` | Yes (0.8) | Yes | Custom (`IPTV Subscription Calculator & Plans...`) | **NONE (Missing!)** | `[VERIFIED]` **CRITICAL:** Missing H1 tag |
| `/features` | `app/features/page.tsx` | Yes (0.8) | Yes | Custom (`Subscription Features & What's Included...`) | Yes (`WHAT IS INCLUDED IN YOUR SUBSCRIPTION`) | `[VERIFIED]` Heading hierarchy skips H2 to H3 |
| `/how-it-works` | `app/how-it-works/page.tsx` | Yes (0.8) | Yes | Custom (`How It Works \| 3 Simple Subscription Steps...`) | Yes (`YOUR SUBSCRIPTION. THREE SIMPLE STEPS.`) | `[VERIFIED]` Solid onboarding copy |
| `/devices` | `app/devices/page.tsx` | Yes (0.8) | Yes | Custom (`Compatible Devices & Playback Setup Guides...`) | Yes (`YOUR ENTERTAINMENT. YOUR DEVICES.`) | `[VERIFIED]` Proper third-party disclaimers |
| `/faq` | `app/faq/page.tsx` | Yes (0.8) | Yes | **Fallback to Root Default** | Yes (`FREQUENTLY ASKED QUESTIONS.`) | `[VERIFIED]` **HIGH:** `"use client"` blocks metadata export |
| `/contact` | `app/contact/page.tsx` | Yes (0.8) | Yes | **Fallback to Root Default** | Yes (`HOW CAN WE ASSIST YOU?`) | `[VERIFIED]` **HIGH:** `"use client"` blocks metadata export |
| `/checkout` | `app/checkout/page.tsx` | **Yes (0.8)** | **Yes** | **Fallback to Root Default** | Yes (`REVIEW & COMPLETE YOUR ORDER`) | `[VERIFIED]` **CRITICAL:** In sitemap & indexable; should be `noindex` |
| `/blog` | `app/blog/page.tsx` | Yes (0.8) | Yes | **Fallback to Root Default** | Yes (`LATEST POSTS`) | `[VERIFIED]` **HIGH:** `"use client"` blocks metadata export; generic H1 |
| `/blog/how-to-choose-an-iptv-subscription-us` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/blog/iptv-on-fire-tv-compatible-playback-apps` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/blog/what-is-an-electronic-program-guide-epg` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/blog/iptv-subscription-plans-monthly-vs-annual` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/blog/improving-home-internet-connection-for-streaming` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/blog/understanding-iptv-device-compatibility` | `app/blog/[slug]/page.tsx` | Yes (0.7) | Yes | Dynamic (`generateMetadata`) | Yes (Article Title) | `[VERIFIED]` Schema has invalid date format |
| `/privacy` | `app/privacy/page.tsx` | Yes (0.8) | Yes | Custom (`Privacy Policy`) | Yes (`PRIVACY POLICY`) | `[VERIFIED]` Sitemap priority too high (0.8) |
| `/terms` | `app/terms/page.tsx` | Yes (0.8) | Yes | Custom (`Terms and Conditions`) | Yes (`TERMS AND CONDITIONS`) | `[VERIFIED]` Sitemap priority too high (0.8) |
| `/refund-policy` | `app/refund-policy/page.tsx` | Yes (0.8) | Yes | Custom (`Refund Policy`) | Yes (`REFUND POLICY`) | `[VERIFIED]` Sitemap priority too high (0.8) |
| `/cancellation-policy` | `app/cancellation-policy/page.tsx` | Yes (0.8) | Yes | Custom (`Cancellation Policy`) | Yes (`CANCELLATION POLICY`) | `[VERIFIED]` Sitemap priority too high (0.8) |

---

## 3. Review of Current Homepage Sections

The homepage (`app/page.tsx`) renders 10 sequential sections:

### 1. Hero Section (`components/HeroSection.tsx`)
- **Visual Design:** Dark backdrop (`bg-brand-bg`), halftone dot overlay (`bg-dots`), warm radial ambient glows, oversized display typography.
- **Eyebrow:** `PREMIUM IPTV SUBSCRIPTION SERVICE • UNITED STATES`
- **H1:** `YOUR FAVORITE ENTERTAINMENT. ONE SUBSCRIPTION.`
  - *Audit Finding:* While visually striking, the H1 is purely conceptual and omits high-intent commercial keywords ("IPTV Subscription USA").
- **Catalog Verification:** Correctly integrates `SERVICE_CATALOG.labelLiveChannels`, `labelMovies`, and `labelSeries`.
- **Hero CTA:** Primary button directs to `/pricing` ("EXPLORE SUBSCRIPTION PLANS"); secondary button directs to `/how-it-works`.
- **Status:** `[VERIFIED]`

### 2. Feature Cards (`components/FeatureGrid.tsx`)
- **Structure:** 6-card asymmetrical editorial grid (7 cols, 5 cols, 5 cols, 4 cols, 3 cols, 12 cols banner).
- **Section Heading:** `MORE ENTERTAINMENT. LESS COMPLICATION.` (H2)
- **Features Highlighted:** Live TV Entertainment, On-Demand Content, Sports Programming, Watch on Your Devices, Straightforward Activation, Customer Support.
- **Copy Compliance:** Explicitly includes licensing caveats ("subject to applicable broadcasting and distribution rights") and links to corresponding subpages.
- **Status:** `[VERIFIED]`

### 3. Content Categories (`components/ExperienceSection.tsx`)
- **Structure:** 6 cards covering Live Television, Sports Programming, Movies on Demand, TV Series, News Broadcasts, Documentaries & Culture.
- **Section Heading:** `DISCOVER YOUR ENTERTAINMENT OPTIONS.` (H2)
- **Catalog Numbers:** 27,000+ live channels, 150,000+ movies, 50,000+ TV series. Strictly conforms to business constraints.
- **Status:** `[VERIFIED]`

### 4. How It Works (3 Steps) (`components/HowItWorksSection.tsx`)
- **Structure:** Step 1 (Choose Your Plan), Step 2 (Complete Your Order), Step 3 (Activate and Enjoy).
- **Section Heading:** `YOUR SUBSCRIPTION. THREE SIMPLE STEPS.` (H2)
- **Messaging:** Emphasizes that CENLIX provides subscription credentials and setup instructions for compatible hardware.
- **Status:** `[VERIFIED]`

### 5. Device Compatibility (`components/DeviceSection.tsx`)
- **Structure:** 4 major hardware ecosystem cards (Amazon Fire TV, Android TV/Google TV, Samsung/LG Smart TVs, Apple Devices).
- **Section Heading:** `YOUR ENTERTAINMENT. YOUR DEVICES.` (H2)
- **Player App Transparency:** Lists third-party playback players (TiviMate, IPTV Smarters Pro, XCIPTV, IBO Player, UHF).
- **Mandatory Disclaimer Banner:** Prominently states: *"CENLIX is an IPTV subscription provider and does not develop or own third-party playback software... All product names, logos, and brands are property of their respective owners and used strictly for compatibility identification."*
- **Status:** `[VERIFIED]`

### 6. Pricing Section with Connection Selector (`components/PricingSection.tsx`)
- **Structure:** Interactive connection selector (1, 2, 3, 4 connections) with 4 duration cards (1, 3, 6, 12 months).
- **Base Pricing:** 1 Mo $14.99 | 3 Mo $33.99 | 6 Mo $51.99 | 12 Mo $68.99. Strictly matches rules.
- **12-Month Badge:** "MOST POPULAR CHOICE" / "BEST VALUE" (Save 62%).
- **CRITICAL AUDIT FINDINGS:**
  1. **Heading Tag:** Section heading is `<h2>`, not `<h1>`. When embedded on `/pricing` (`app/pricing/page.tsx`), the page ends up with zero `<h1>` tags. `[VERIFIED]`
  2. **Multi-Connection Pricing:** In `lib/pricingData.ts`, prices for 2, 3, and 4 connections are hardcoded (e.g., 1 mo 2 connections = $24.99), while code comments state "set to null until provided". `[NEEDS CONFIRMATION]`
  3. **Guarantees in Feature List:** Pricing cards list features including *"99.9% High-Speed Server Uptime"*, *"Anti-Freeze Streaming Technology"*, *"7-Day Catch-Up TV Access"*, and *"Full 12-Month Price Lock Guarantee"*. Per the hard rules, uptime guarantees and unverified features must not be invented. `[NEEDS CONFIRMATION]`

### 7. Why Choose Us / Trust Section (`components/TrustSection.tsx`)
- **Structure:** 4 core service pillars: Transparent Subscriptions, Simple Activation, Device Flexibility, Customer Assistance.
- **Section Heading:** `WHY CHOOSE CENLIX?` (H2)
- **Compliance:** Free of fake reviews, fake user counts, or fake AggregateRating schema.
- **Status:** `[VERIFIED]`

### 8. Editorial & Blog Highlights (`components/BlogSection.tsx`)
- **Structure:** Displays 3 featured guides with procedural WaveMesh card headers and metadata.
- **Section Heading:** `IPTV INSIGHTS & SETUP GUIDES.` (H2)
- **Status:** `[VERIFIED]`

### 9. Interactive FAQ Accordion (`components/FaqSection.tsx`)
- **Structure:** 11 expandable questions with toggle state.
- **Section Heading:** `FREQUENTLY ASKED QUESTIONS.` (H2)
- **Compliance:** All answers reinforce the subscription model, US targeting, and compatibility with third-party player apps.
- **Status:** `[VERIFIED]`

### 10. Global Footer (`components/Footer.tsx`)
- **Structure:** CTA banner ("YOUR ENTERTAINMENT. ONE SUBSCRIPTION."), brand overview, 3 navigation columns (Subscriptions, Resources, Legal), copyright notice, and legal disclaimer.
- **Disclaimer:** Reinforces third-party trademark rights and non-ownership of media player apps.
- **Status:** `[VERIFIED]`

---

## 4. Metadata, Sitemap, and Robots Architecture

### Metadata Generation
- **Metadata Base:** Defined in `app/layout.tsx` as `https://cenlix.com`.
- **Title Template:** `%s | CENLIX`.
- **Global OpenGraph & Twitter:** Configured in `app/layout.tsx`, but references `https://cenlix.com/og-image.png` (file does not exist on disk).
- **Client Component Metadata Blocker:**
  - In Next.js App Router, `export const metadata` is **prohibited** inside files starting with `"use client"`.
  - Four primary routes (`/faq`, `/contact`, `/blog`, `/checkout`) are client components without a parent server layout or component separation.
  - As a result, `/faq`, `/contact`, `/blog`, and `/checkout` completely lack custom titles, descriptions, openGraph, or canonical tags, falling back to root homepage metadata.
  - Status: `[VERIFIED]`

### Sitemap Generation (`app/sitemap.ts`)
- Dynamically outputs `/sitemap.xml` with 19 URLs.
- **Flaws Identified:**
  1. `/checkout` is included in the XML sitemap with `priority: 0.8`. Checkout is a transactional funnel page that should be excluded from indexation and sitemaps.
  2. Legal and policy pages (`/privacy`, `/terms`, `/refund-policy`, `/cancellation-policy`) share an inflated `priority: 0.8` equal to main commercial pages.
  3. All static pages calculate `lastModified: now` (`new Date()`), causing the timestamp to change on every build rather than reflecting genuine content revision dates.
  - Status: `[VERIFIED]`

### Robots Configuration (`app/robots.ts`)
- Outputs `/robots.txt`:
  ```
  User-Agent: *
  Allow: /
  Disallow: /api/
  Disallow: /account/
  Sitemap: https://cenlix.com/sitemap.xml
  ```
- **Flaws Identified:**
  1. `/checkout` is not disallowed.
  2. Disallowed paths `/api/` and `/account/` do not exist in the codebase.
  - Status: `[VERIFIED]`

---

## 5. Structured Data (Schema.org) Baseline

### Root Layout Schema (`app/layout.tsx`)
```json
{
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
}
```
- **Audit Findings:**
  - `logo.png` does not exist in `public/` (returns 404).
  - Social media URLs (`twitter.com/cenlix`, `facebook.com/cenlix`) are placeholders. `[NEEDS CONFIRMATION]`
  - Legal business name "CENLIX Entertainment LLC" needs confirmation. `[NEEDS CONFIRMATION]`

### Article Schema (`app/blog/[slug]/page.tsx`)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": post.title,
  "description": post.excerpt,
  "datePublished": post.publishedAt,
  "dateModified": post.updatedAt,
  "publisher": { ... }
}
```
- **Audit Findings:**
  - `datePublished` and `dateModified` pass human strings (e.g., `"November 4, 2026"`) instead of valid ISO-8601 timestamps (e.g., `"2026-11-04T00:00:00Z"`). Schema validators flag this as an invalid date format.
  - Missing `author` property.
  - Missing `mainEntityOfPage`.
  - Status: `[VERIFIED]`

---

## 6. Verification and Claims Register

### Verified Items `[VERIFIED]`
1. Codebase is built with Next.js 14 App Router, React 18, and Tailwind CSS.
2. Production build succeeds with 24 prerendered outputs (19 public routes + Next.js internals).
3. The catalog is strictly consistent: 27,000+ live channels, 150,000+ movies, 50,000+ TV series.
4. Base pricing is strictly consistent: 1 Mo $14.99 | 3 Mo $33.99 | 6 Mo $51.99 | 12 Mo $68.99.
5. All vector graphics and components load without external asset dependency.
6. `/pricing` has NO `<h1>` tag anywhere in its HTML tree.
7. `/faq`, `/contact`, `/blog`, and `/checkout` lack custom metadata due to `"use client"` directive.
8. `/checkout` is exposed to search indexing and listed in `sitemap.xml`.
9. `sitemap.xml` lists policy pages with `priority: 0.8` and uses build-time `now` dates.
10. Schema references `https://cenlix.com/logo.png` and OpenGraph references `og-image.png`, but `public/` folder does not exist.
11. Article schema uses informal date strings rather than ISO-8601.

### Items Requiring User Confirmation `[NEEDS CONFIRMATION]`
1. **Legal Business Name:** Is the legal entity officially "CENLIX Entertainment LLC" or simply "CENLIX"?
2. **Social Channels:** Do official CENLIX accounts exist for X/Twitter, Facebook, or YouTube, or should social links be omitted from schema until created?
3. **Multi-Connection Pricing:** Are the connection prices in `lib/pricingData.ts` (e.g., 1 mo 2 connections = $24.99) verified and active, or should extra connections display "Contact for Custom Connections" / "Price on Request"?
4. **Feature & Quality Claims:** Should claims like *"99.9% High-Speed Server Uptime"*, *"Anti-Freeze Streaming Technology"*, and *"7-Day Catch-Up TV"* be replaced with strictly factual language (e.g., *"High-Speed US Stream Routing"*, *"Multi-Device Concurrency"*, *"XMLTV Electronic Program Guide"*), to adhere strictly to the rule against unverified uptime guarantees?
5. **Customer Support Hours & Email:** Is `support@cenlix.com` active, and are support hours "Monday – Sunday (US Eastern Time)" accurate?
6. **Physical / Registered Address:** Does CENLIX have a US business address or registered agent to list on the Contact/Trust pages for E-E-A-T, or should we strictly avoid listing any address?

---

## 7. Prioritized Action Plan for Subsequent Phases

```mermaid
flowchart TD
    P0["Phase 0: Discovery (Complete)"] --> P1["Phase 1: Technical SEO Audit & Code-Level Verification"]
    P1 --> P2["Phase 2: US Keyword & Real Competitor Analysis"]
    P2 --> P3["Phase 3: Page-by-Page On-Page Plan & Metadata Mapping"]
    P3 --> P4["Phase 4: E-E-A-T, Validated Schema, Internal Linking & CRO"]
    P4 --> P5["Phase 5: 90-Day Content Plan (Commercial, Informational, Comparison)"]
    P5 --> P6["Phase 6: Systematic Code Implementation & Lighthouse Verification"]
```

### Next Immediate Step: Phase 1 — Technical SEO Audit
Upon your approval, we will proceed to Phase 1 to produce `/seo-audit/01-technical-audit.md` detailing:
1. Exact file locations and severity ratings (Critical / High / Medium / Low) for each technical defect.
2. Initial HTML inspection for crawlers (verifying what Googlebot sees before JavaScript execution).
3. Exact code changes to fix `"use client"` metadata blocking on `/faq`, `/contact`, `/blog`, and `/checkout`.
4. Heading hierarchy corrections (adding missing H1 on `/pricing`, restructuring H2/H3 on `/features` and `/blog/[slug]`).
5. Sitemap and robots sanitization (removing `/checkout`, adjusting policy priorities, fixing lastmod).
6. Performance, Core Web Vitals, and asset optimization evaluation (`next.config.mjs`, fonts, responsive layout).
7. Structured data validation and JSON-LD syntax corrections.
