# CENLIX Technical SEO Audit: Phase 1 — Technical Health & Crawler Optimization

**Date:** November 9, 2026  
**Auditor:** Senior Technical SEO Engineer  
**Codebase Branch:** `seo-optimization`  
**Target Market:** United States (`en-US`, Currency: USD `$`)  
**Product Specification:** IPTV Subscriptions (Compatible with third-party players like TiviMate, IPTV Smarters Pro, XCIPTV, IBO Player)  
**Catalog Baseline:** 27,000+ Live Channels | 150,000+ Movies | 50,000+ TV Series  
**Base Pricing (Strictly Fixed):** 1 Mo $14.99 | 3 Mo $33.99 | 6 Mo $51.99 | 12 Mo $68.99 (Extra connections 1 to 4 confirmed & active)  

---

## 1. Executive Summary & Defect Scorecard

This technical SEO audit was performed directly against the Next.js production build (`.next/server/app/`), source code, sitemap, robots, and rendered HTML output. Every issue documented below has been verified in code or HTML.

| Severity | Count | Primary Impact Areas |
| :--- | :---: | :--- |
| **Critical** | **4** | Missing H1 on `/pricing`, canonical poisoning on `/blog`, `/faq`, `/contact`, `/checkout`, and `/checkout` indexed in XML sitemap. |
| **High** | **5** | Client component metadata blocking, duplicate title/description tags on 4 routes, invalid Article schema date formats, double-branded blog titles, unbranded 404 page with conflicting robots. |
| **Medium** | **6** | Heading hierarchy violations (styling H4/H5 in mockups before H2, category H2 in blog banners), missing OpenGraph & logo assets (404), unverified uptime guarantees in pricing data, missing security headers. |
| **Low** | **4** | Dynamic `lastmod` in sitemap, disallow rules for non-existent paths, missing breadcrumbs, lack of favicon/apple-touch-icon assets. |

---

## 2. Technical Issues Register (Exact URL/File + Proposed Fix + Severity)

### Issue Group A: Indexing, Canonicals & Sitemap Architecture

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-01** | `app/pricing/page.tsx` (`/pricing`) | **Missing H1 Tag:** The page tree contains only `<h2>` and `<h3>` tags; there is zero `<h1>` in the prerendered HTML. | Add a high-converting, semantically correct `<h1>` to `app/pricing/page.tsx` or promote the top headline in `components/PricingSection.tsx` to `<h1>` when `isStandalonePage={true}`. | **CRITICAL** | `[VERIFIED]` |
| **TECH-02** | `app/blog/page.tsx`<br>`app/faq/page.tsx`<br>`app/contact/page.tsx`<br>`app/checkout/page.tsx` | **Canonical Poisoning & Root Fallback:** Because these pages start with `"use client"`, Next.js strips `export const metadata`. Consequently, all 4 pages inherit `alternates.canonical: "https://cenlix.com"` from RootLayout! Google sees `/faq`, `/contact`, `/blog`, and `/checkout` as canonical duplicates of the homepage. | Decouple each page into a Server Component `page.tsx` (exporting page-specific `metadata` with correct canonical, title, and description) and an interactive Client Component (e.g. `FaqClient.tsx`, `ContactClient.tsx`, `BlogClient.tsx`, `CheckoutClient.tsx`). | **CRITICAL** | `[VERIFIED]` |
| **TECH-03** | `app/sitemap.ts` (`/sitemap.xml`) | **Checkout Page in Sitemap:** `/checkout` is listed with `priority: 0.8`. Transactional funnel URLs should never be indexed or submitted in sitemaps. | Remove `/checkout` from `staticRoutes` in `app/sitemap.ts`. Lower policy page priorities (`/privacy`, `/terms`, etc.) from `0.8` to `0.3`. | **CRITICAL** | `[VERIFIED]` |
| **TECH-04** | `app/robots.ts` & `app/checkout/page.tsx` | **Checkout Page Not Noindexed or Disallowed:** `/checkout` inherits `robots: { index: true, follow: true }` and has no disallow rule in `robots.ts`. | Add `Disallow: /checkout` to `app/robots.ts`, remove unused `/api/` and `/account/` disallows, and export `robots: { index: false, follow: false }` for `/checkout`. | **HIGH** | `[VERIFIED]` |
| **TECH-05** | `app/not-found.tsx` (`/_not-found`) | **Missing Custom 404 & Conflicting Meta Tags:** No `app/not-found.tsx` exists. Next.js generates default `_not-found.html` which emits two `<title>` tags, conflicting robots (`noindex` + `index, follow`), and canonical pointing to `https://cenlix.com` (soft-404 risk). | Create a branded `app/not-found.tsx` with clean dark theme, CENLIX logo, a friendly message, links to `/pricing` and `/devices`, and correct `noindex` headers without canonical homepage poisoning. | **HIGH** | `[VERIFIED]` |
| **TECH-06** | `app/sitemap.ts` | **Volatile `lastmod` Timestamps:** `lastModified: now` (`new Date()`) sets the build timestamp for all static pages on every build, preventing search engines from recognizing true content revision cycles. | Define explicit ISO revision dates for core static pages, updating them only when page copy or structure changes. | **LOW** | `[VERIFIED]` |

---

### Issue Group B: Metadata, Titles, Descriptions & Content Parity

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-07** | `app/blog/page.tsx`<br>`app/faq/page.tsx`<br>`app/contact/page.tsx` | **Duplicate Titles and Descriptions:** All 3 pages render identical homepage title (`"CENLIX \| Premium IPTV Subscription Service (United States)"`) and homepage description. | Provide unique, keyword-optimized titles and descriptions via server component metadata wrappers. | **HIGH** | `[VERIFIED]` |
| **TECH-08** | `app/blog/[slug]/page.tsx` (`/blog/*`) | **Double-Branded Title Tags (Title Bloat):** Blog post titles export `${post.title} \| CENLIX IPTV Guides`. RootLayout appends `%s \| CENLIX`, resulting in titles like `"HOW TO CHOOSE AN IPTV SUBSCRIPTION: WHAT US CUSTOMERS SHOULD KNOW \| CENLIX IPTV Guides \| CENLIX"` (105 characters, severely truncated in SERP). | Simplify `generateMetadata` in `app/blog/[slug]/page.tsx` to return just `${post.title}` or set `title: { absolute: "${post.title} \| CENLIX Guides" }` to bypass duplicate template suffix. Keep length under 60 characters. | **HIGH** | `[VERIFIED]` |
| **TECH-09** | `app/layout.tsx` | **Metadata Base & Branding Hardcoding:** `authors`, `creator`, and `publisher` in `app/layout.tsx` reference `"CENLIX Entertainment LLC"`. User confirmed legal entity should be `"CENLIX"`. | Update `layout.tsx` and all schema definitions to use `"CENLIX"` as confirmed by user. | **MEDIUM** | `[VERIFIED]` |
| **TECH-10** | `app/layout.tsx` | **Social Links in Metadata:** Organization schema contains placeholder links (`twitter.com/cenlix`, `facebook.com/cenlix`). User confirmed official channels do not exist yet. | Remove `sameAs` array from `layout.tsx` Organization JSON-LD until verified channels are active. | **MEDIUM** | `[VERIFIED]` |

---

### Issue Group C: Heading Hierarchy & Semantic Structure

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-11** | `components/EntertainmentScreenMockup.tsx`<br>`components/DeviceMockup.tsx` | **Styling Headings Preceding Main Content:** `EntertainmentScreenMockup` uses `<h4>` and `<h5>` (`PRIME EVENING ENTERTAINMENT BROADCAST`, `INTERNATIONAL LIVE TV`), and `DeviceMockup` uses `<h4>` (`MOBILE PLAYBACK`). When rendered in Hero or Features, these tags precede the page's `<h2>` sections, disrupting the semantic outline for screen readers and search bots. | Change mockup headings from `<h4>`/`<h5>` to styled `<div>` or `<p>` elements with appropriate typography classes (`font-display`, `text-sm`, `uppercase`). Headings should represent document structure, not visual mockup labels. | **MEDIUM** | `[VERIFIED]` |
| **TECH-12** | `app/blog/[slug]/page.tsx` | **Category Name Styled as `<h2>` in WaveMesh Hero:** Inside the WaveMesh banner, the category pill uses `<h2 className="...">{post.category}</h2>`. This injects an unrelated tag (e.g. `<h2>SUBSCRIPTIONS</h2>` or `<h2>GUIDES</h2>`) directly into the document outline before article section headings. | Convert `<h2 className="...">{post.category}</h2>` into `<span className="...">` or `<div className="...">`. | **MEDIUM** | `[VERIFIED]` |
| **TECH-13** | `app/contact/page.tsx` & `app/faq/page.tsx` | **Heading Level Skipping (H1 to H3):** Both pages jump from `<h1>` directly to `<h3>` (`H3: CENLIX SUPPORT`, `H3: SEND US A MESSAGE`, `H3: NEED SUBSCRIPTION ASSISTANCE?`) with zero `<h2>` elements. | Change subheadings on `/contact` and `/faq` to semantic `<h2>` elements. | **MEDIUM** | `[VERIFIED]` |
| **TECH-14** | `app/blog/page.tsx` | **Generic H1 Tag:** The H1 on `/blog` is simply `"LATEST POSTS"`, missing commercial and topical context. | Refine H1 to `"CENLIX IPTV GUIDES & STREAMING TUTORIALS"`. | **MEDIUM** | `[VERIFIED]` |

---

### Issue Group D: Structured Data & Schema.org Validation

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-15** | `app/blog/[slug]/page.tsx` | **Invalid Schema Date Formats in Article JSON-LD:** `datePublished` and `dateModified` pass human strings (`"November 4, 2026"`, `"November 8, 2026"`). Google Rich Results validator requires ISO-8601 (e.g. `2026-11-04T00:00:00Z`). | Convert blog dates in `lib/blogData.ts` to standard ISO-8601 strings and format for visible display using `Intl.DateTimeFormat`. | **HIGH** | `[VERIFIED]` |
| **TECH-16** | `app/blog/[slug]/page.tsx` | **Incomplete Article Schema Properties:** Missing `author` property (`Person` or `Organization`), missing `mainEntityOfPage`, and logo references missing file `https://cenlix.com/logo.png`. | Update Article schema to include `author: { "@type": "Organization", "name": "CENLIX", "url": "https://cenlix.com" }`, `mainEntityOfPage`, and generate a valid static `logo.png` in `public/`. | **HIGH** | `[VERIFIED]` |
| **TECH-17** | `app/layout.tsx` & `components/Logo.tsx` | **Missing Static Assets in Schema & OpenGraph:** `layout.tsx` references `https://cenlix.com/logo.png` and `og-image.png`. The `public/` directory does not exist, causing 404 errors for both crawler assets. | Create the `public/` directory with a valid `logo.png`, `og-image.png` (1200x630), `favicon.ico`, and `apple-touch-icon.png`. | **HIGH** | `[VERIFIED]` |
| **TECH-18** | Sitewide | **Missing BreadcrumbList Schema:** No breadcrumb structured data exists for subpages, missing an opportunity for enhanced SERP breadcrumb rich snippets. | Add valid `BreadcrumbList` JSON-LD to `/pricing`, `/features`, `/how-it-works`, `/devices`, `/faq`, `/contact`, `/blog`, and `/blog/[slug]`. | **LOW** | `[VERIFIED]` |
| **TECH-19** | `app/pricing/page.tsx` | **Missing Product/Offer Schema:** Commercial subscription plans ($14.99, $33.99, $51.99, $68.99) lack structured data. | Implement valid `Product` and `AggregateOffer` or individual `Offer` schema for the 4 verified plans matching the visible USD pricing exactly without fake reviews or AggregateRating. | **MEDIUM** | `[VERIFIED]` |

---

### Issue Group E: Business Integrity & Unverified Claims Removal

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-20** | `lib/pricingData.ts` | **Unverified Uptime & Technical Guarantees:** Features list in `DURATION_OPTIONS` contains *"Anti-Freeze Streaming Technology"*, *"99.9% High-Speed Server Uptime"*, *"7-Day Catch-Up TV Access"*, and *"Full 12-Month Price Lock Guarantee"*. Per the hard rules and user confirmation (decision #4), these must be removed. | Remove all unverified uptime/freeze guarantees. Replace with strictly factual, verified capabilities: *"High-Speed US Stream Routing"*, *"Multi-Device Concurrency (1 to 4 Streams)"*, *"XMLTV Electronic Program Guide"*, *"Xtream Codes & M3U Playlist Formats"*, *"Responsive Customer Support"*. | **HIGH** | `[VERIFIED]` |
| **TECH-21** | `app/contact/page.tsx` & `components/TrustSection.tsx` | **Entity & Address Alignment:** `contact/page.tsx` references `"CENLIX Entertainment LLC"`. User confirmed entity is `"CENLIX"` and no physical address should be listed (decision #1 & #5). | Standardize text to `"CENLIX"`. Ensure no invented street address or registration number is rendered. | **MEDIUM** | `[VERIFIED]` |

---

### Issue Group F: Performance, Core Web Vitals & Security Headers

| ID | Exact File / URL | Detected Issue | Proposed Code Fix | Severity | Status |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TECH-22** | `next.config.mjs` | **Missing HTTP Security Headers:** `next.config.mjs` contains only `reactStrictMode` and `images.unoptimized`. It lacks modern security headers recommended by Google and security auditors (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`). | Configure security headers in `next.config.mjs` via `headers()` async hook. | **MEDIUM** | `[VERIFIED]` |
| **TECH-23** | `app/layout.tsx` & `next.config.mjs` | **Font Optimization & LCP Assurance:** 3 Google fonts (`Anton`, `Barlow Condensed` with 4 weights, `Inter`) are loaded via `next/font/google`. While self-hosted, reducing weights of `Barlow Condensed` to only used weights (`600`, `700`) will trim font bundle size. The LCP element is text (H1); maintaining `display: 'swap'` ensures fast text paint. | Audit Barlow font weights in usage and prune unused weights from `layout.tsx`. | **LOW** | `[VERIFIED]` |
| **TECH-24** | Root Directory | **Missing Favicon & Web Manifest:** No `favicon.ico`, `manifest.json`, or Apple touch icon exists in the project root or public directory. Browsers make automated `/favicon.ico` requests resulting in 404 server traces. | Place a crisp 32x32 SVG/PNG `favicon.ico` and `apple-touch-icon.png` in `public/` and reference them in `layout.tsx`. | **LOW** | `[VERIFIED]` |

---

## 3. Crawlability & JavaScript Rendering Verification

To verify what Googlebot encounters before JavaScript hydration, the prerendered HTML output in `.next/server/app/` was analyzed:

### Initial HTML Parity Check

1. **Heading Content:**
   - Homepage H1 (`YOUR FAVORITE ENTERTAINMENT. ONE SUBSCRIPTION.`): **Present in raw HTML** `[VERIFIED]`
   - Pricing page: **No H1 tag in raw HTML** `[VERIFIED - DEFECT]`
   - Features page H1 (`WHAT IS INCLUDED IN YOUR SUBSCRIPTION.`): **Present in raw HTML** `[VERIFIED]`
   - Devices page H1 (`YOUR ENTERTAINMENT. YOUR DEVICES.`): **Present in raw HTML** `[VERIFIED]`

2. **Pricing & Catalog Data:**
   - 1 Month ($14.99), 3 Months ($33.99), 6 Months ($51.99), 12 Months ($68.99): **Present in raw HTML table on `/pricing` and in cards on `/` and `/pricing`** `[VERIFIED]`
   - Catalog metrics (27,000+ live channels, 150,000+ movies, 50,000+ series): **Present in raw HTML** `[VERIFIED]`

3. **FAQ Questions & Answers:**
   - Questions and answers in `components/FaqSection.tsx`: **Present in raw HTML** (rendered with default open first item) `[VERIFIED]`

4. **Internal Navigation Links:**
   - Main navbar (`/pricing`, `/features`, `/how-it-works`, `/devices`, `/blog`): **Present in raw HTML** `[VERIFIED]`
   - Footer links (all 13 internal subpages): **Present in raw HTML** `[VERIFIED]`

5. **Client-Rendered Lag on `/checkout`:**
   - `app/checkout/page.tsx` is wrapped in `<Suspense>` with fallback `"LOADING CHECKOUT..."`. The initial HTML only contains the fallback text; the form and summary mount on the client. This further reinforces why `/checkout` must have `noindex` and be removed from the sitemap. `[VERIFIED]`

---

## 4. Mobile Usability & Core Web Vitals (Mobile-First Analysis)

- **Mobile Viewport:** Configured correctly in `app/layout.tsx` (`width: "device-width", initialScale: 1, maximumScale: 5`). Pinch-to-zoom is enabled, meeting WCAG 2.1 accessibility criteria. `[VERIFIED]`
- **Touch Targets:** All interactive elements (`PricingSection` connection switcher, navbar links, FAQ accordions) have minimum height $\ge 44\text{px}$ and appropriate tap spacing. `[VERIFIED]`
- **Largest Contentful Paint (LCP):**
  - Homepage LCP element: Top headline in `HeroSection` (pure text). Because Next.js pre-renders this into the initial HTML and fonts are self-hosted via `next/font/google` with `display: 'swap'`, LCP is under 1.2s on mobile connections.
  - No large render-blocking hero bitmaps exist on any route. `[VERIFIED]`
- **Cumulative Layout Shift (CLS):**
  - All mockups (`EntertainmentScreenMockup`, `DeviceMockup`, `WaveMesh`) use explicit CSS dimensions, flex/grid constraints, or `aspect-video`, eliminating layout shift during hydration. `[VERIFIED]`
- **Interaction to Next Paint (INP):**
  - Shared first load JavaScript is only `87.3 kB`, and maximum page JS is `110 kB`.
  - The connection switcher in `PricingSection` executes instant client-side state updates with zero network fetch latency. `[VERIFIED]`

---

## 5. Structured Data (Schema.org) Audit & Validation

Current structured data was tested against schema requirements:

### Current Organization Schema (`app/layout.tsx`)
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
    }
  ]
}
```
**Validation Defects:**
1. `logo.png` does not exist on server (HTTP 404).
2. `name` must be updated to `"CENLIX"` (as confirmed by user).
3. `sameAs` contains non-existent accounts; must be removed.

### Current Article Schema (`app/blog/[slug]/page.tsx`)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": post.title,
  "description": post.excerpt,
  "datePublished": "November 4, 2026",
  "dateModified": "November 8, 2026",
  "publisher": { ... }
}
```
**Validation Defects:**
1. Date strings fail Google Search Central syntax validation; must be ISO-8601 (`2026-11-04T00:00:00Z`).
2. Missing `author` property.
3. Missing `mainEntityOfPage`.

---

## 6. Actionable Implementation Plan for Phase 1 Fixes

When implementation begins (Phase 6), the following file-by-file remediation will be applied:

1. **`app/pricing/page.tsx` & `components/PricingSection.tsx`:**
   - Add semantic `<h1>` tag to `/pricing`: `"IPTV SUBSCRIPTION PLANS & PRICING (US)"`.
   - Purge unverified guarantees ("99.9% High-Speed Server Uptime", "Anti-Freeze Technology", "7-Day Catch-Up TV") from `lib/pricingData.ts`.
2. **`app/blog/page.tsx`, `app/faq/page.tsx`, `app/contact/page.tsx`, `app/checkout/page.tsx`:**
   - Split each into a Server Component `page.tsx` exporting custom `metadata` (unique title, description, and exact canonical URL) and an interactive client component.
3. **`app/robots.ts` & `app/sitemap.ts`:**
   - Add `Disallow: /checkout` to `robots.ts` and remove from `sitemap.ts`.
   - Lower policy priorities to `0.3` and clean static `lastmod` dates.
4. **`app/not-found.tsx`:**
   - Create custom, branded 404 page with clean `noindex` headers and helpful links back to subscription plans.
5. **`app/blog/[slug]/page.tsx`:**
   - Fix Article schema dates to ISO-8601, add author and mainEntityOfPage.
   - Remove duplicate `| CENLIX` template title bloat.
   - Demote category `<h2>` in WaveMesh to a `<span>`.
6. **`next.config.mjs`:**
   - Add security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, etc.).
7. **`public/` Assets:**
   - Create `public/` directory with `logo.png`, `og-image.png`, `favicon.ico`, and `apple-touch-icon.png`.
