# CENLIX — Complete SEO Audit & 90-Day Growth Strategy

**Audit date:** December 10, 2026
**Scope:** Full codebase (`seo-optimization` branch, commit `300eec5`), local production build, US SERP sampling, competitor sampling
**Status:** Audit only. No website files were changed.

---

## How to read this report

Every finding is tagged with how it was established:

| Tag | Meaning |
|---|---|
| **[TESTED]** | Verified by a test I ran: DNS lookups, a crawl of the production build, Lighthouse, or a browser check |
| **[CODE]** | Found by reading the source code |
| **[EXTERNAL]** | Needs access or data I don't have (Search Console, analytics, keyword and backlink tools, business records) |

**Testing environment.** `cenlix.com` is not live (see C1), so every page-level test ran against `next build && next start` on `localhost:3123`. These are **lab results on a local machine**, not field data. No CrUX or real-user Core Web Vitals exist for this domain.

**Tools I did not have:** Google Search Console, GA4, Bing Webmaster Tools, Ahrefs, Semrush, DataForSEO, and any backlink index. So this report has **no search volumes, no keyword difficulty scores, no ranking positions and no backlink counts.** Keyword work is qualitative, based on live US SERP sampling (December 2026).

**A note on the earlier audit.** `seo-audit/06-implementation-report.md` marks several items as "VERIFIED" that the current build does not support. The clearest case is per-page Open Graph data (H1 below). Treat this report as the current baseline.

---

## 1. Executive summary

CENLIX has a clean, fast, statically rendered Next.js codebase with sensible titles, self-referencing canonicals, a valid sitemap and basic schema. On a purely technical checklist it scores well: Lighthouse SEO is 100 on every page tested.

**But the site cannot gain organic traffic or customers in its current state.** The obstacles are not mainly on-page SEO:

1. **The website is not online.** `cenlix.com` has nameservers but no A/AAAA record, and `www.cenlix.com` does not exist (NXDOMAIN). Google cannot crawl what does not resolve. **[TESTED]**
2. **Nobody can buy.** The checkout has no payment integration. It shows a visible "INTEGRATION PLACEHOLDER" label, then shows a fake "ORDER RECEIVED" screen with a random order number. Nothing is sent anywhere. **[TESTED + CODE]**
3. **The contact form discards messages** while telling the visitor their message was received. **[CODE]**
4. **Content rights are the gating business risk.** The offer is 27,000+ channels, 150,000+ movies, 50,000+ series and "All Major Live Sports & PPV Events" from $5.75/month. In the US market, that profile is what rights holders, payment processors and Google's copyright processes associate with unlicensed IPTV. If CENLIX does not hold documented distribution rights, no SEO strategy is safe: DMCA delisting, domain seizure and payment-processor termination would wipe out any organic gains. **This must be resolved before investing in SEO.** **[EXTERNAL — needs business documents]**
5. **The brand has no identity signals.** The logo used in the Organization schema and the Open Graph image are both plain orange rectangles. There is no About page, no legal entity, no address and no named people. The privacy policy describes a different product (a streaming app with passwords and watchlists). **[TESTED + CODE]**
6. **The commercial SERP is a spam battlefield.** US results for "best IPTV subscription USA", "buy IPTV subscription" and "IPTV Firestick setup" are dominated by parasite pages on borrowed domains (Shopify blogs on unrelated brands, Gitea repos, IndieHackers posts, government PDFs). A new domain with no links will not rank for these head terms within 90 days. The realistic path is **brand + long-tail setup and help content + trust**, not head-term chasing. **[TESTED — SERP sampling]**

**Bottom line:** Phase 0 is not SEO. Verify rights, connect real payments and fulfilment, connect the contact form, replace the placeholder assets, deploy, then verify in Search Console. After that, the technical fixes are small (about 2–3 developer days), and the growth work is content depth, trust and brand.

### Scorecard

| Area | State | Basis |
|---|---|---|
| Site reachable / indexable | **Fail — not deployed** | TESTED (DNS) |
| Purchase path | **Fail — placeholder** | TESTED + CODE |
| Rendering / crawlability | Good (fully static SSG) | TESTED |
| Metadata (title, description, canonical) | Good | TESTED |
| Social metadata (OG/Twitter) | **Broken on 11 pages** | TESTED |
| Performance (lab) | Good; one CLS failure, render-blocking fonts | TESTED (Lighthouse) |
| Accessibility (lab) | 91–96; contrast, labels, link names | TESTED |
| Content depth | **Thin** (blog 248–377 words) | TESTED |
| E-E-A-T / trust | **Weak** — no entity, placeholder assets, inaccurate policies | CODE |
| Structured data | Valid but minimal; placeholder logo | TESTED + CODE |
| Internal linking | Shallow; 3 of 6 articles nearly orphaned | TESTED |

---

## 2. Website architecture & page inventory

### Stack [CODE + TESTED]
- **Framework:** Next.js 14.2.35 (App Router), React 18, TypeScript, Tailwind 3.4, lucide-react icons.
- **Rendering:** All 24 routes are **prerendered static HTML** (○ static, ● SSG for blog). Content is in the initial HTML except client-state UI (FAQ answers, the pricing switcher's non-default states, checkout).
- **Metadata:** Next.js `metadata` API. The root layout (`app/layout.tsx`) sets defaults; pages override title, description and canonical.
- **Sitemap / robots:** `app/sitemap.ts`, `app/robots.ts` (generated).
- **Images:** No `<img>` elements anywhere. All visuals are CSS and inline SVG (`WaveMesh`, mockups). `images.unoptimized: true`.
- **Data:** Hard-coded in `lib/pricingData.ts`, `lib/faqData.ts`, `lib/blogData.ts`. No CMS.
- **Backend:** None. No API routes, no database, no payment or email integration.
- **Redirects:** None configured in `next.config.mjs`. Host-level redirects (HTTP→HTTPS, www→apex) don't exist yet because there's no host.
- **Hreflang / i18n:** None (correct for a US-only, English-only site).

### Indexable URL inventory [TESTED — crawl of production build]

| URL | Type | Words in `<main>` | Pages linking to it | In sitemap | Notes |
|---|---|---:|---:|:-:|---|
| `/` | Commercial hub | 1,634 | 23 | ✓ | 300 KB HTML, 1,516 DOM nodes |
| `/pricing` | Commercial (money page) | 647 | 23 | ✓ | Product schema |
| `/features` | Commercial support | 459 | 23 | ✓ | CLS failure |
| `/devices` | Commercial / help | 480 | 23 | ✓ | Setup steps for 4 device families |
| `/how-it-works` | Commercial support | **217** | 23 | ✓ | Thin |
| `/faq` | Help | **79** | 23 | ✓ | Answers not in HTML |
| `/contact` | Support | 145 | 23 | ✓ | Form is non-functional |
| `/blog` | Hub | 289 | 23 | ✓ | Client component, but renders all posts server-side |
| `/blog/how-to-choose-an-iptv-subscription-us` | Info | 355 | 7 | ✓ | |
| `/blog/iptv-on-fire-tv-compatible-playback-apps` | Info | 377 | 7 | ✓ | |
| `/blog/what-is-an-electronic-program-guide-epg` | Info | 288 | 4 | ✓ | |
| `/blog/iptv-subscription-plans-monthly-vs-annual` | Info | 248 | **1** | ✓ | Near-orphan |
| `/blog/improving-home-internet-connection-for-streaming` | Info | 253 | **1** | ✓ | Near-orphan |
| `/blog/understanding-iptv-device-compatibility` | Info | 264 | **1** | ✓ | Near-orphan; overlaps `/devices` |
| `/privacy`, `/terms`, `/refund-policy`, `/cancellation-policy` | Legal | 138–321 | 23 | ✓ | Content accuracy issues (H3) |

**Non-indexable (correctly):** `/checkout` (+ 4 query-string variants linked from pricing cards): `noindex, nofollow`, disallowed in robots.txt, absent from the sitemap.
**404:** Custom branded `app/not-found.tsx` returns HTTP 404. ✓
**Redirected URLs:** None. **Broken internal links:** None found (every crawled internal URL returned 200). **[TESTED]**
**Missing page types:** No About page, no channel/catalog page, no setup page per player app, no comparison pages, no status or support knowledge base.

### Duplicate / near-duplicate & cannibalization [TESTED + CODE]
- `/blog/understanding-iptv-device-compatibility` vs `/devices`: same intent (IPTV device compatibility). The article (264 words) is a weaker duplicate of the page.
- `/blog/iptv-subscription-plans-monthly-vs-annual` and `/blog/how-to-choose-an-iptv-subscription-us` vs `/pricing`: partial overlap on "IPTV subscription plans". This is acceptable if the articles stay informational and link to `/pricing`.
- `/features` comparison table "IPTV vs cable" vs any future "IPTV vs cable" guide. Decide on one owner (recommendation: the guide).
- The homepage contains condensed copies of the features, how-it-works, devices, pricing and FAQ sections. That's normal for a homepage, but the homepage H1 "Premium IPTV Subscriptions USA" and `/pricing` ("Buy IPTV Subscription Plans") both target "IPTV subscription". See the keyword map in §6 for the split.

---

## 3. Technical SEO audit

### C1 — Domain does not resolve; site not deployed · **Critical** [TESTED]

| Field | Detail |
|---|---|
| Evidence | `dns.google/resolve?name=cenlix.com&type=A`: no Answer, SOA only (serial `1706350918`). AAAA and CNAME: none. `www.cenlix.com`: **Status 3 (NXDOMAIN)**. NS = `dns1/dns2.registrar-servers.com` (Namecheap). `curl https://cenlix.com` → "Could not resolve host". |
| SEO impact | Zero crawlability, zero indexation, zero traffic. Every canonical, OG URL, schema `@id` and sitemap URL points to a host that doesn't exist. |
| Recommendation | Deploy the production build. Pick **one** canonical host (the code assumes apex `https://cenlix.com`), 301 every other variant to it, and enforce HTTPS. |
| Implementation | Deploy to Vercel/Netlify/similar → add A/ALIAS for apex and a CNAME for `www` at Namecheap → host-level 301 `www` → apex and `http` → `https` (single hop) → add an HSTS header → verify the Domain property in Search Console and Bing Webmaster → submit `/sitemap.xml` → URL-inspect `/`, `/pricing`, `/devices`. |

### H1 — Every static inner page shares the homepage's Open Graph & Twitter metadata · **High** [TESTED]

| Field | Detail |
|---|---|
| Evidence | Crawl output: `/pricing`, `/features`, `/devices`, `/how-it-works`, `/blog`, `/faq`, `/contact`, and all 4 legal pages output `og:url = https://cenlix.com` and `og:title = "CENLIX \| Premium IPTV Subscription Service (USA)"`. Cause: pages set `title` and `alternates` but no `openGraph` or `twitter`, so Next.js inherits the layout's objects wholesale (`app/layout.tsx:61-81`). Only blog articles are correct. |
| SEO impact | Every share of `/pricing` or `/devices` (social, Slack, iMessage, many AI and link-preview crawlers) shows the homepage card and URL. That weakens social signals and click-through, and sends conflicting URL signals. |
| Recommendation | Give every indexable page its own `openGraph.url`, `openGraph.title`, `openGraph.description` and Twitter equivalents. |
| Implementation | Add a `buildMetadata({ path, title, description })` helper in `lib/seo.ts` that returns `title`, `description`, `alternates.canonical`, `openGraph` and `twitter` together. Use it in all 12 static pages. |

### H2 — FAQ answers are not in the server HTML · **High** [TESTED + CODE]

| Field | Detail |
|---|---|
| Evidence | `/faq` renders **79 words** in `<main>`. Only the SUBSCRIPTION tab's questions are present. Answers render only when clicked (`components/FaqClient.tsx:116` `{isOpen && (...)}`), and other tabs render only after a click (`FaqClient.tsx:15`). In fetched HTML, "ARE FORMULER…" occurs 0 times. The same pattern appears in `components/FaqSection.tsx:76` (homepage and pricing: only the first answer is in HTML). |
| SEO impact | The page meant to own long-tail "how/what/can I" queries has almost no indexable content. Google can render JS, but it does not click accordions. |
| Recommendation | Render **all** questions and answers in the HTML and collapse them visually. |
| Implementation | Use native `<details><summary>` (crawlable, accessible, no JS), or keep state but always render the answer and toggle a `hidden` class. Render all four categories as sections with `<h2>` category headings; let the tabs scroll or filter visually. Use one `<h3>` per question. |

### M6 — Robots + noindex conflict on `/checkout` · **Low** [TESTED + CODE]
- `robots.txt` has `Disallow: /checkout`, and the page carries `<meta name="robots" content="noindex, nofollow">`. Google can't fetch a disallowed page, so it never sees the noindex. A heavily linked, disallowed URL can still be indexed as a bare URL. The checkout canonical also inherits `https://cenlix.com` (crawl output).
- **Fix:** Remove `/checkout` from the robots disallow list and keep `noindex` (change `nofollow` → `follow` so links back to `/pricing` aren't wasted). Set `alternates.canonical` to `https://cenlix.com/checkout` or remove it. Strip query parameters from canonical.

### Other technical checks

| Check | Result | Basis |
|---|---|---|
| Rendering | Static HTML for all content except FAQ answers and checkout. JS not required to read pages. | TESTED |
| Titles | Unique on all 18 indexable URLs; 22–60 characters | TESTED |
| Meta descriptions | Unique; 125–157 characters | TESTED |
| Canonicals | Self-referencing absolute URLs on all indexable pages. Apex without trailing slash, matching Next's default (no trailing-slash duplicates) | TESTED |
| `meta robots` | `index, follow` + `max-image-preview:large` site-wide; checkout noindex | TESTED |
| Sitemap | 18 URLs, all 200, all canonical, none noindex. `lastmod` is the hard-coded `2026-11-01` for static pages (update it on real changes). `changefreq`/`priority` are ignored by Google (harmless) | TESTED |
| robots.txt | `Allow: /`, `Disallow: /checkout`, sitemap reference | TESTED |
| HTTP status | 200 on all pages, real 404 on unknown paths | TESTED |
| Security headers | `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` present. **No HSTS, no CSP.** `X-Powered-By: Next.js` exposed (set `poweredByHeader: false`) | TESTED |
| `<html lang>` | `en`. Could be `en-US` to match `inLanguage` and `og:locale` | CODE |
| `meta keywords` | Present (`app/layout.tsx:43-52`). Ignored by Google; low value, harmless | CODE |
| Breadcrumbs | None visible, no BreadcrumbList schema | CODE |
| Pagination | N/A (6 posts) | — |
| Heading text extraction | `<br />` inside H1s with no space yields "CHOOSE YOURIPTV SUBSCRIPTION PLAN." in the accessibility tree. Google normally treats `<br>` as a break, but screen readers and some parsers concatenate. Add a space before `<br />` | TESTED |

---

## 4. Performance & Core Web Vitals

**All numbers are Lighthouse 12 lab runs against the local production server** (default mobile throttling: Moto G-class CPU, slow 4G; and the desktop preset). They indicate code-level health only. Real CWV (field LCP/INP/CLS from CrUX) **does not exist** until the site is live and has traffic. INP can't be measured in a lab; TBT is the proxy. **[TESTED]**

| Page | Profile | Perf | LCP | TBT | CLS | Transfer | DOM |
|---|---|---:|---:|---:|---:|---:|---:|
| `/` | mobile | 92 | 2.9 s | 10 ms | 0.043 | 285 KB | 1,516 |
| `/` | desktop | 99 | 0.6 s | 0 ms | 0.034 | 320 KB | 1,516 |
| `/pricing` | mobile | 94 | 2.6 s | 0 ms | 0.066 | 261 KB | 552 |
| `/features` | mobile | 86 | 2.9 s | 10 ms | **0.156** | 276 KB | 504 |
| `/features` | desktop | 84 | 0.7 s | 0 ms | **0.303** | 307 KB | 504 |
| `/blog/how-to-choose…` | mobile | 92 | 2.8 s | 0 ms | 0 | 284 KB | 227 |
| `/faq` | mobile | 94 | 2.8 s | 0 ms | 0.047 | 256 KB | 180 |

SEO category: **100** on every page. Best Practices: **100**. Accessibility: **91–96**.

### H8 — Render-blocking Google Fonts `@import` duplicates `next/font` · **High (performance)** [TESTED + CODE]

| Field | Detail |
|---|---|
| Evidence | `app/globals.css:1` `@import url('https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed…&family=Inter…')`, while `app/layout.tsx:2-25` already self-hosts the same three families via `next/font/google`. Lighthouse flags the googleapis request as render-blocking, **~0.87–1.1 s estimated savings on mobile** on every page. The LCP element is the H1 text, which waits on fonts. `globals.css:7-11` also redefines the `--font-*` variables `next/font` sets. |
| SEO impact | Slower FCP/LCP on mobile (2.6–2.9 s lab; "good" is ≤ 2.5 s). An extra third-party connection. Visitor IPs are sent to Google Fonts (a privacy-policy issue). |
| Recommendation / implementation | Delete the `@import` and the `:root` font-variable overrides. Rely solely on `next/font`. Load only the weights actually used. Expected result: mobile LCP under 2.5 s in the lab. |

### M1 — Layout shift on `/features` · **Medium** [TESTED]
- **Evidence:** CLS 0.303 (desktop) / 0.156 (mobile). Both fail the 0.1 threshold. The single shift culprit is the `EntertainmentScreenMockup` wrapper (`div.pt-32 > div.max-w-7xl > div.mb-20 > div.relative`).
- **Likely cause (needs confirmation):** The `display: swap` web-font swap on the 8xl Anton H1 above it changes its line-wrapping height, which pushes the mockup down.
- **Fix:** Removing the duplicate font import (H8) plus `next/font`'s `adjustFontFallback` should mostly resolve it. Also give the mockup a fixed `aspect-ratio`/`min-height`, then re-run Lighthouse.

### M2 — Heavy homepage DOM · **Medium** [TESTED]
- 300 KB HTML: 157 inline `<svg>`, 464 path/shape nodes from repeated `WaveMesh` and mockups, and 137 KB of inline RSC payload. Lighthouse flags DOM size (1,516 nodes) and main-thread work of 2.2 s (mobile).
- **Fix:** Render `WaveMesh` as one shared static SVG asset (or CSS background) instead of per-instance generated paths. Mark decorative SVGs `aria-hidden`. Consider making `HeroSection` a server component: it uses no state but is `"use client"` (`components/HeroSection.tsx:1`).

### Other performance notes
- JS: 87 KB shared first-load, 96–110 KB per route. Lean for Next.js. 11 KB legacy-JS polyfills (set a modern `browserslist`).
- No raster images, so no image weight, lazy-loading or format issues today. When real product screenshots are added, use `next/image` and remove `images.unoptimized: true` (or serve pre-optimized AVIF/WebP).
- Back/forward cache blocked on 2 pages (1 reason; inspect in Chrome DevTools).
- Hosting/CDN, compression and TTFB in production: **[EXTERNAL]**. Re-test with PageSpeed Insights after deployment.

### Mobile SEO [TESTED — 375×812 browser check + code]
- **Good:** Responsive Tailwind layouts, viewport meta present, hamburger nav with `aria-expanded`, same content on mobile and desktop (no hidden mobile content), CTA buttons ≥ 44 px tall.
- **Issues:**
  - On `/pricing`, four plan cards stack vertically, each with 9 identical bullet points. The "BEST VALUE" 12-month plan is the **4th** card, roughly 3 screens down.
  - The connection switcher appears before any price.
  - 38 color-contrast failures on the homepage (white text on light-orange badges, `text-white/40`–`/50` copy).
  - 5 icon-only links to `/pricing` with no accessible name (`link-name`).
  - Form `<label>`s aren't associated with inputs (no `htmlFor`/`id`) in `components/CheckoutClient.tsx:307,328,350,368` and `components/ContactClient.tsx:202-281`.

---

## 5. On-page SEO audit (page by page)

Current values were extracted from the built HTML **[TESTED]**. Recommendations follow. Proposed titles stay under about 60 characters; proposed descriptions run about 140–155. **Only claims that are verified should go live.** Recommendations that mention catalog figures assume those figures are confirmed (see C4).

### `/` — Homepage
| | Current | Recommended |
|---|---|---|
| Title | CENLIX \| Premium IPTV Subscription Service (USA) | **CENLIX IPTV Subscription — Plans from $14.99 \| US Service** |
| Description | Premium IPTV subscription service for US viewers. Stream 27,000+… on Firestick, Smart TVs & mobile. | **CENLIX is a US IPTV subscription: live TV, movies and series on Fire TV, Android TV, Apple TV and Smart TVs. 1–12 month plans from $14.99. No contract.** |
| H1 | PREMIUM IPTV SUBSCRIPTIONS USA | Keep the intent. Prefer "CENLIX IPTV Subscription for US Viewers" (brand + category; "premium" is unsupported puffery) |
| Primary keyword | CENLIX IPTV / IPTV subscription | Branded + "IPTV subscription" |
| Intent | Navigational / commercial | |

**Recommendations:**
- Add a plain-language "What you get" block above the fold: subscription credentials, the player app you need, and how delivery works. Visitors must understand quickly that CENLIX is a *service* that requires a third-party player.
- Replace "Premium" claims with specifics.
- Remove the duplicate "YOUR ENTERTAINMENT. ONE SUBSCRIPTION." heading (it appears as the home pricing H2 **and** as the footer H3 on every page). Change the footer one to a `<p>`.
- The FAQ section must render answers (H2).
- 1,634 words is adequate, but most of it is repeated card copy. Add one unique explanatory section ("How CENLIX works with your player app").

### `/pricing` — money page
| | Current | Recommended |
|---|---|---|
| Title | Buy IPTV Subscription Plans \| CENLIX Pricing | **IPTV Subscription Plans & Pricing — From $14.99 \| CENLIX** |
| Description | Choose flexible IPTV subscription plans from $14.99/mo. 1 to 4 connections, 27,000+ live channels, and instant setup… | **Compare CENLIX IPTV plans: 1, 3, 6 or 12 months from $14.99, with 1–4 simultaneous connections. See exactly what's included before you buy.** |
| H1 | CHOOSE YOUR IPTV SUBSCRIPTION PLAN. | **IPTV Subscription Plans & Pricing** (keep the stylised second line if desired) |
| Primary keyword | IPTV subscription plans · secondary: IPTV subscription price, buy IPTV subscription, IPTV connections | |
| Intent | Transactional | |

**Issues:**
- "instant setup" in the meta description is unverified (H4).
- Heading order jumps H1 → H3 (plan cards) before the first H2. Add an H2 such as "Choose a plan" or make the plan names non-headings.
- "6 MONTHS (POPULAR)" and the "MOST POPULAR CHOICE" badge on the 12-month card contradict each other (H4).
- Product schema: see §9.
- Missing: what happens after payment (delivery time window), refund summary, accepted payment methods, connection explanation with examples.
- On mobile, put the 12-month (or the actually most-chosen) plan first, or use a compact comparison layout.

### `/features`
| | Current | Recommended |
|---|---|---|
| Title | IPTV Channels & Features \| What's Included \| CENLIX | **What's Included in a CENLIX IPTV Subscription** |
| H1 | WHAT IS INCLUDED IN YOUR SUBSCRIPTION. | Fine. Add "CENLIX" ("What's Included in Your CENLIX Subscription") |
| Primary keyword | IPTV subscription features / what's included · secondary: IPTV EPG, M3U and Xtream Codes | |
| Intent | Commercial investigation | |

**Issues:**
- CLS failure (M1).
- "IPTV SUBSCRIPTION VS. TRADITIONAL CABLE" is an H3 directly under H2s, and the cable column claims "Extra box fees per TV ($10–25/mo)" with no source. Cite a source or remove the dollar range.
- "4K stream options where supported" (`app/features/page.tsx:40`) needs verification.
- There's no channel category list. A verified, *category-level* overview (e.g., "US local news, international news, kids", **only categories CENLIX is licensed to offer**) is the most-demanded information on this type of page.

### `/devices`
| | Current | Recommended |
|---|---|---|
| Title | IPTV Compatible Devices & Player Setup \| CENLIX | Good. Optionally "IPTV Setup on Fire TV, Android TV, Apple TV & Smart TVs \| CENLIX" |
| H1 | YOUR ENTERTAINMENT. YOUR DEVICES. | **Compatible Devices & Setup Guides** (the current H1 carries no topic) |
| Primary keyword | IPTV compatible devices · secondary: IPTV setup Firestick, IPTV on Smart TV, IPTV on Apple TV | |
| Intent | Informational / pre-purchase | |

**Issues:**
- Step 1 says to download TiviMate "from the Amazon Appstore or trusted sources" (`app/devices/page.tsx:35`). Public setup guides consistently report that TiviMate is **not** in the Amazon Appstore and needs sideloading; sources disagree on IPTV Smarters. Verify each app/store pair on real devices and state the facts.
- Instructions for "Smart IPTV" and "Nanomid Player" on Samsung/LG need verification and a date.
- This page should become a hub that links to one dedicated, screenshot-based guide per device (see §11).

### `/how-it-works`
- Title and description are fine.
- **H1** "YOUR SUBSCRIPTION. THREE SIMPLE STEPS." → **"How CENLIX Works: Order, Receive Credentials, Start Watching"**.
- **Thin (217 words).** The page should answer the real pre-purchase questions: when credentials arrive (a real time window), what the email contains, what a "connection" means in practice, what happens at renewal, how support works, and what to do if setup fails.
- Step 2's CTA points to `/checkout` without parameters, which defaults to 12 months. Send it to `/pricing` instead.

### `/faq`
- Title and description are fine. Fix the H2 rendering issue, then use H2 per category and H3 per question.
- Add missing questions that buyers search for: Is there a free trial? (state the truth either way) · What internet speed do I need? · Can I use it outside the US? · What happens if a channel doesn't work? · How do I renew? · Which payment methods are accepted? · Can I change my connection count later? · Do I need a VPN? (answer carefully and honestly).

### `/contact`
- Title is fine. H1 "HOW CAN WE ASSIST YOU?" → **"Contact CENLIX Support"**.
- **The form must actually send** (C3).
- State real response-time expectations and real support hours. "Monday – Sunday (US Eastern Time)" has no hours.

### `/blog` and articles
- All six articles are **248–377 words**: thin for their topics. Each has 2–3 H2s, no images, no screenshots, no sources, a "CENLIX Editorial Team" byline with no person, and identical "Other posts" links (always the first two posts, `app/blog/[slug]/page.tsx:78`).
- "Summary" and "Other posts" are H3s at the end, which is fine, but "Other posts" is a weak heading.
- **Recommendations per article:**

| Article | Verdict | Action |
|---|---|---|
| how-to-choose-an-iptv-subscription-us | Keep, expand to 1,500+ words | The flagship buyer's guide: legality and licensing checks, trial/refund terms, connections, devices, payment safety, red flags |
| iptv-on-fire-tv-compatible-playback-apps | Keep, rebuild | Make it the definitive Fire TV setup guide with real screenshots, Appstore vs. sideload facts, a per-app table, and troubleshooting |
| what-is-an-electronic-program-guide-epg | Keep, expand | Add how EPG loads in TiviMate/Smarters, fixing a missing EPG, and timezone offsets |
| iptv-subscription-plans-monthly-vs-annual | Merge into `/pricing` FAQ or expand | Currently a near-duplicate of pricing copy. Its claim "Many longer plans also include support for additional simultaneous connections" doesn't match CENLIX's model |
| improving-home-internet-connection-for-streaming | Keep, expand | Retarget to "internet speed for IPTV" with a Mbps-by-resolution table (cite sources), Wi-Fi vs Ethernet, buffering checklist |
| understanding-iptv-device-compatibility | **Consolidate** into `/devices` | 301 the URL to `/devices` once `/devices` absorbs its content |

### Legal pages
Titles are fine. Content accuracy problems are covered in H3.

---

## 6. Keyword research (qualitative)

**Limitation:** No keyword tool access, so **no volumes or difficulty scores are given, and none should be assumed.** Classification below comes from intent analysis and live US SERP sampling on December 10, 2026. Before committing content budget, pull volume and difficulty for every keyword below from Semrush, Ahrefs, DataForSEO or Google Keyword Planner. **[EXTERNAL]**

### What the US SERP actually looks like [TESTED — sampled queries]
- **"best IPTV subscription USA 2026", "IPTV subscription plans buy", "IPTV Firestick setup guide TiviMate Xtream codes":** The top results were dominated by **parasite SEO**: `/blogs/news/` posts on unrelated Shopify stores (Plume, Xbox Gear EU, Rick Steves, Delta, Campercontact, Ergotron), Gitea repositories, IndieHackers posts, SlideShare decks, and PDFs on government and agency domains (ESA, globe.gov, brea.ca.gov, Australian councils).
- One IPTV reseller domain in the results (`iptv.us.com`) now **redirects to a domain-for-sale page**. This sector has high domain churn.
- **"what is IPTV / how does it work":** Authoritative explainers (TechTarget, IEEE, Vimeo, Hostinger, AirDroid). These are winnable only with genuinely better, more specific content.
- **Implication:** Head commercial terms are volatile and spam-saturated. Google treats this as site reputation abuse and acts through manual actions, so these results churn. A new domain should **not** build its plan on ranking for "best IPTV subscription" in 90 days, and must **never** use parasite placements itself (Google treats moving content around to evade actions as policy circumvention).

### Keyword groups & recommended target pages

| Group | Keyword (starting set + additions) | Intent | Realistic in 90 days? | Target page |
|---|---|---|---|---|
| **Branded** | CENLIX, CENLIX IPTV, CENLIX subscription, CENLIX pricing, CENLIX login/support | Navigational | **Yes** — owned once live and indexed | `/`, `/pricing`, `/contact` |
| | CENLIX reviews | Navigational / trust | Only third-party reviews will rank. **Don't** publish self-written "reviews." | Seek genuine reviews on Trustpilot or similar (no incentives that break platform rules) |
| **Commercial (head)** | IPTV subscription, best IPTV subscription, IPTV service USA, IPTV provider USA | Commercial | **No** (spam-saturated, needs authority) | `/` (subscription), `/pricing` |
| **Commercial (mid)** | IPTV subscription plans, IPTV subscription price, buy IPTV subscription, affordable IPTV subscription, international IPTV service | Transactional | Low–medium, long-term | `/pricing`; "international" → `/features` only if international channels are verified |
| **Commercial long-tail** | IPTV with multiple connections, IPTV 2 connections price, IPTV subscription with EPG, IPTV Xtream codes subscription, IPTV subscription for Firestick | Transactional | **Medium** | `/pricing` (connections section), `/features`, Fire TV guide |
| **Informational — setup** | how to set up IPTV on Firestick, add Xtream codes to TiviMate, IPTV Smarters setup, M3U vs Xtream codes, IPTV on Samsung TV, IPTV on Apple TV, IPTV EPG not loading | Informational | **Medium–high** (concrete how-to; spam pages are generic) | Per-device / per-app guides (§11) |
| **Informational — concepts** | what is IPTV, how does IPTV work, IPTV vs cable, what is EPG in IPTV, simultaneous connections meaning | Informational | Medium (needs depth) | Guides (§11); EPG article |
| **Informational — performance** | IPTV internet speed requirements, IPTV buffering fix, IPTV freezing Firestick | Informational / problem | **Medium–high** | Speed + troubleshooting guides |
| **Comparison** | IPTV vs cable, IPTV vs YouTube TV/Sling, IPTV vs streaming services | Commercial investigation | Medium. Must be factual, with dated prices from official sources | Comparison guides |
| **Avoid** | "free IPTV", "IPTV with [specific premium channel / league / PPV]", "jailbreak Firestick", "IPTV APK" | — | — | Don't target. These attract piracy intent, DMCA attention and low-quality traffic, and a provider can't publish them unless rights are documented |

**Cannibalization rules:** "IPTV subscription" belongs to `/` (brand + category); "IPTV subscription plans/price/buy" belongs to `/pricing`; "IPTV compatible devices" belongs to `/devices` (merge the duplicate article); "IPTV vs cable" belongs to the dedicated guide (trim the `/features` table to a summary that links to it).

---

## 7. Competitor & SERP analysis

**Limitation:** No ranking, traffic or backlink data. I didn't fabricate positions or link counts. Competitors below were identified from US SERP sampling and direct page reads (December 10, 2026). **Sling.com returned 403 and `iptv.us.com` redirects to a domain sale page**, so neither could be analyzed.

Competitors fall into four classes. Not every site that advertises IPTV is a credible or equivalent competitor.

| # | Competitor | Class | What they do better than CENLIX | Credibility notes |
|---|---|---|---|---|
| 1 | **Philo** (philo.com) — read | Licensed live-TV streaming | Clear priced tiers ($25 and $33/mo at fetch time), a **7-day free trial**, explicit "no refunds" + auto-renew + cancel-anytime terms right under the price, a stream limit stated up front (3), a device list, testimonials, About/Press/Jobs, add-on pricing, trademark footnotes, a dated price comparison | Fully licensed; strong brand |
| 2 | **Sling TV, YouTube TV, Fubo, Hulu + Live TV, DirecTV Stream** | Licensed live-TV streaming | Own "live TV streaming service" and "cable alternative" SERPs with channel-lineup tools, zip-code checks and huge brand demand | The real US alternatives a CENLIX buyer compares against. Compete on clarity and price, not channel count |
| 3 | **TROYPOINT** (troypoint.com) — read | Tutorial publisher (since 2009) | A deep, active tutorial library (IPTV players, Firestick, Downloader codes, tools), an email capture funnel, utility tools (speed test), a large topical footprint | Also publishes "jailbreak"/APK content and pushes VPN affiliates. Don't emulate those topics |
| 4 | **Generic explainers** (TechTarget, Hostinger, Vimeo, AirDroid) | Informational publishers | Own "what is IPTV" with authoritative definitions | Beatable only on specificity (consumer setup angle) |
| 5 | **IPTV reseller sites ranking via parasite pages** (named in listicles on borrowed domains) | Direct IPTV sellers | Aggressive volume of placements; listicles crown themselves | Low credibility: self-published "tested & ranked" lists, parasite hosting, domain churn. **Do not copy these tactics** |

**Where CENLIX is already better:**
- Transparent pricing with a connection calculator.
- An explicit statement that CENLIX is a subscription, not an app.
- A consistent, distinctive visual identity.
- A fast static site.
- No fake reviews or countdown timers.

**Where CENLIX falls short:** trust and entity information (vs. Philo), a working purchase path, a trial or refund clarity statement, content depth (vs. TROYPOINT and the explainers), real screenshots and imagery, and backlinks/brand demand (unknown, but zero is implied for an unlaunched domain).

**Differentiation (credible angles):**
1. **"The transparent IPTV provider"** — dated, verified facts. Exactly what you get, what you don't, delivery time, refund rules and a device-tested setup guide for every supported app. This directly counters the sector's trust problem.
2. **Best-in-class setup help** — screenshot guides tested on named devices, a troubleshooting knowledge base, and an EPG help center. This is linkable, long-tail, and reduces support load.
3. **Honest comparisons** — "IPTV vs YouTube TV vs cable" using official, dated prices, with a "who this is for / not for" section.

---

## 8. Content quality & E-E-A-T

### C4 — Content-rights and catalog claims are unverified · **Critical** [CODE + EXTERNAL]

| Field | Detail |
|---|---|
| Evidence | `lib/pricingData.ts:90,113,136,160` "All Major Live Sports & PPV Events" on every plan; catalog figures site-wide (`SERVICE_CATALOG`); "Dedicated US Stream Routing" (`pricingData.ts:93…`); "HD & FHD"; "4K stream options" (`app/features/page.tsx:40`); `/pricing` text calls the figures "verified catalog numbers". Footer disclaimer and pricing copy say availability is "subject to… distribution rights". |
| SEO / business impact | If any of these feeds aren't licensed, the site is exposed to DMCA delisting (rights holders file domain-wide notices against IPTV sellers), ACE / law-enforcement action (2026 operations dismantled hundreds of resellers and seized domains), and termination by payment processors. Google Merchant Center and Ads prohibit promoting unauthorized streaming access. "All major sports & PPV" also invites misleading-advertising complaints if not literally true. |
| Recommendation | Before launch, document licensing for each content source. Keep only claims backed by documents. Remove "All Major Live Sports & PPV Events" unless contractually true. Remove "verified" wording unless there's an audit trail. |
| Implementation | Business task first. Then edit `lib/pricingData.ts` feature lists and the `SERVICE_CATALOG` labels, and add a "Content availability" note on `/features` that states plainly what may change. |

### H3 — Policies describe a different product and promise unavailable functions · **High** [CODE]
- **Privacy policy** (`app/privacy/page.tsx:50-95`) refers to "our streaming application", "hashed password", "device telemetry… client app build", "cross-platform watchlist synchronization", "CDN infrastructure… TLS 1.3 and AES-256", and "PCI-DSS Level 1 processors". None of these exist in this codebase: there's no account system, no app, no processor. It doesn't mention Google Fonts or the data actually collected (name, email, device, player preference, contact messages).
- **Cancellation policy** (`app/cancellation-policy/page.tsx:60-61`) tells users to "Log into your account" and "Manage Subscription". No account area exists, and whether plans auto-renew is undefined.
- **Refund policy:** Acceptable in structure, but it must match what the payment provider allows and what the FAQ says ("cancel anytime without hidden fees").
- **Impact:** Inaccurate legal pages are a trust, E-E-A-T and consumer-protection liability (FTC, state privacy laws). Quality raters are told to check exactly these pages for transactional sites.
- **Fix:** Rewrite all four policies from the real data flows and real billing model once payments exist, with legal review. State auto-renewal terms explicitly at the point of sale (several US states have automatic-renewal disclosure laws).

### H4 — Unsubstantiated, contradictory or fake trust claims · **High** [CODE]

| Claim | Location | Problem |
|---|---|---|
| "Instant automated activation", "Instant Setup in ~5 Minutes", "Instant automated delivery to your email upon checkout" | `components/PricingSection.tsx:75,246,278`; `/pricing` meta description | No delivery system exists. The FAQ says credentials are sent "after your order is processed". Pick one true statement with a real time window |
| "MOST POPULAR CHOICE" on 12-month vs "POPULAR" on 6-month | `PricingSection.tsx:141`; `lib/pricingData.ts:131`; pricing matrix header | Contradictory. With zero customers, "most popular" is unverifiable. Use "Best value" (true by price per month) |
| "Popular" badge on 2 connections | `pricingData.ts` `CONNECTION_OPTIONS` | Unverifiable |
| Pulsing "Service Operational" status | `components/Footer.tsx:109` | Not connected to any monitoring. Remove or link a real status page |
| "Priority Customer Support Assistance" (6 & 12 months) | `pricingData.ts` | Define what "priority" means operationally, or remove |
| "Save 25% / 42% / 62%" | `pricingData.ts` | Mathematically OK vs. 1-month price × months (24.4 / 42.2 / 61.6%). Round "25%" down to 24% to be strictly accurate |

### H5 — No entity / About information · **High** [CODE]
- There's no About page, no legal business name, no address, no registration, no team, no founding date, and no social profiles. The schema `Organization` has only name, URL, logo (placeholder) and support email.
- For a site asking for payment in a low-trust category, this is the largest E-E-A-T gap.
- **Fix:** Create `/about` with the **true** legal entity, jurisdiction, business address or registered agent, how the service is operated, how licensing works, and support contacts. **Do not invent any of it.** Mirror the facts in the Organization schema (`legalName`, `address`, `sameAs`). If the owners aren't willing to publish an identifiable entity, that itself limits how far SEO can go in this category.

### C5 — Placeholder brand assets · **Critical (brand)** [TESTED]
- `public/logo.png` (512×512) is a plain orange square on black. `public/og-image.png` (1200×630) is a plain orange rectangle. `favicon.ico` is a 32×32 PNG.
- `logo.png` is the `Organization.logo` (Google may show it in brand results), and the OG image is used for every share.
- **Fix:** Export the real wordmark (`components/Logo.tsx` already renders one) to a 512×512 PNG and SVG. Create branded OG images, ideally per page with Next's `opengraph-image.tsx`. Use a real multi-size `.ico`.

### Other E-E-A-T findings
- **Authorship:** "CENLIX Editorial Team" on every article, `author: Organization`. Name a real person with relevant experience (e.g., the support lead who actually configures devices) and add an author bio page.
- **Evidence and experience:** No screenshots, no tested-device notes, no sources. Add "Tested on: Fire TV Stick 4K (Fire OS x.y), TiviMate vX, date". That's first-hand experience Google's guidelines reward.
- **Tone:** Heavy ALL-CAPS display copy, repeated "YOUR ENTERTAINMENT." slogans, and phrases like "verified subscription resources" read as marketing filler. Body copy is generally careful and non-exaggerated, which is a strength to keep.
- **Clarity checklist:**
  - What CENLIX sells: ✓ clear (subscription, not app).
  - How it works / activation: partially clear. Delivery time is undefined.
  - Compatible devices: ✓ listed. App-store facts need verification.
  - What buyers should know before purchase: missing in one place. Needed: no trial (or a trial), refund rules, the player app requirement, internet speed, renewal.
- **Payment and trust UX:** No accepted payment methods are shown ("specified on our checkout page" — they aren't).

---

## 9. Structured data audit [TESTED + CODE]

| Page | Types found | Valid JSON | Issues |
|---|---|:-:|---|
| All | `Organization` + `WebSite` (`@graph`, layout) | ✓ | Logo is a placeholder. No `legalName`/`address`/`sameAs`. `WebSite` has no `potentialAction`, which is fine (no site search) |
| `/pricing` | `Product` + `AggregateOffer` (4 `Offer`s) | ✓ | No `image` (Google recommends one for Product snippets). All offers share `url: /pricing`. No `priceValidUntil`. `offerCount` is a string. Prices match visible 1-connection prices ✓. **No fake ratings ✓**. Product markup for a subscription service is acceptable, but rich results for this category aren't guaranteed |
| `/blog/*` | `Article` | ✓ | `image` is the placeholder OG. `author` is an Organization (prefer Person when a real author exists). Duplicates `publisher` rather than referencing `#organization` |
| All other pages | — | — | No `BreadcrumbList`. No `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` |
| `/faq` | — | — | `FAQPage` rich results have been limited to authoritative government and health sites since 2023. Markup is optional and low-impact; **content in HTML matters more** (H2) |

**Corrected examples** (fill placeholders only with **true** data; omit any field you can't verify):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://cenlix.com/#organization",
      "name": "CENLIX",
      "legalName": "<<REGISTERED LEGAL NAME — only if true>>",
      "url": "https://cenlix.com",
      "logo": { "@type": "ImageObject", "url": "https://cenlix.com/logo-512.png", "width": 512, "height": 512 },
      "email": "support@cenlix.com",
      "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "email": "support@cenlix.com", "areaServed": "US", "availableLanguage": "en" },
      "sameAs": ["<<only real, owned profiles>>"]
    },
    { "@type": "WebSite", "@id": "https://cenlix.com/#website", "url": "https://cenlix.com", "name": "CENLIX", "publisher": { "@id": "https://cenlix.com/#organization" }, "inLanguage": "en-US" }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cenlix.com" },
    { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://cenlix.com/blog" },
    { "@type": "ListItem", "position": 3, "name": "How to Set Up IPTV on Fire TV", "item": "https://cenlix.com/blog/iptv-on-fire-tv-compatible-playback-apps" }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://cenlix.com/pricing#product",
  "name": "CENLIX IPTV Subscription",
  "image": "https://cenlix.com/og/pricing.png",
  "description": "<<only verified inclusions>>",
  "brand": { "@id": "https://cenlix.com/#organization" },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": 14.99,
    "highPrice": 68.99,
    "offerCount": 4,
    "offers": [
      { "@type": "Offer", "name": "1 Month, 1 Connection", "price": 14.99, "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://cenlix.com/pricing#plans" }
    ]
  }
}
```
Only add `InStock` once a real purchase is possible. Today the checkout can't take payment, so `InStock` misrepresents availability.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Set Up IPTV on Fire TV",
  "author": { "@type": "Person", "name": "<<real author>>", "url": "https://cenlix.com/authors/<<slug>>" },
  "publisher": { "@id": "https://cenlix.com/#organization" },
  "datePublished": "<<ISO>>",
  "dateModified": "<<ISO>>",
  "image": "https://cenlix.com/blog/<<slug>>/opengraph-image.png",
  "mainEntityOfPage": "https://cenlix.com/blog/<<slug>>"
}
```

---

## 10. Internal linking audit [TESTED]

**Current state:**
- Nav and footer give every core page 23 linking pages. Good.
- Articles: 2 posts get 7 linking pages, 1 gets 4, and **3 get only 1** (`/blog`). "Other posts" always shows the first two posts in the array (`app/blog/[slug]/page.tsx:78`), so later posts never get article-to-article links.
- **No article links contextually to `/pricing`, `/devices`, `/features` or `/how-it-works` in its body.** Commercial pages never link to guides (only "Contact support" / "See compatible devices" CTAs).
- Weak anchors: "READ GUIDE" ×N, "EXPLORE PLANS", "CHOOSE PLAN", and 5 **empty** icon links to `/pricing`.
- `/how-it-works` step 2 links to `/checkout` (noindex).

**Linking map (implement as natural sentences, not keyword-stuffed):**

| Source | Destination | Suggested anchor |
|---|---|---|
| `/` (What you get block) | `/features` | what's included in every plan |
| `/` (devices section) | `/blog/iptv-on-fire-tv-compatible-playback-apps` | set up CENLIX on Fire TV |
| `/` (FAQ) | `/faq` | all subscription questions |
| `/pricing` (connections explainer) | `/blog/simultaneous-connections-explained` (new) | how simultaneous connections work |
| `/pricing` (before you buy) | `/devices` | check your device is supported |
| `/pricing` (before you buy) | `/refund-policy` | refund policy |
| `/pricing` (before you buy) | `/how-it-works` | what happens after you order |
| `/features` (EPG section) | `/blog/what-is-an-electronic-program-guide-epg` | how the program guide works |
| `/features` (vs cable table) | `/blog/iptv-vs-cable` (new) | full IPTV vs. cable comparison |
| `/features` (formats section) | `/blog/m3u-vs-xtream-codes` (new) | M3U vs. Xtream Codes |
| `/devices` (each device card) | the matching device guide | full Fire TV / Android TV / Apple TV / Samsung & LG setup guide |
| `/devices` | `/blog/iptv-internet-speed-requirements` (new) | internet speed you'll need |
| `/how-it-works` (step 1) | `/pricing` | compare plans |
| `/how-it-works` (step 3) | `/devices` | device setup guides |
| every setup guide | `/pricing` | choose a plan (one contextual CTA, not repeated) |
| every setup guide | `/blog/iptv-troubleshooting` (new) | troubleshooting buffering and login errors |
| buyer's guide | `/pricing`, `/refund-policy`, `/devices`, `/about` | CENLIX plans · our refund terms · supported devices · who we are |
| speed guide | `/blog/improving-home-internet-connection-for-streaming` | improve your home Wi-Fi |
| `/faq` answers | the relevant guide or page per answer | descriptive anchor per question |

**Template changes:**
- Replace "Other posts" with category-related posts (same `category` first).
- Add breadcrumbs (Home › Guides › Article).
- Give icon links `aria-label`s.
- Link `/how-it-works` step 2 to `/pricing`, not `/checkout`.

---

## 11. Content gap analysis

**Principle:** Publish fewer, better pages. About 8 to 10 high-quality pieces in 90 days, each tested and illustrated with real screenshots, beats 40 generated articles. **Do not mass-produce AI text.** Each piece needs a named author who actually did the setup.

Missing commercial and trust pages:
- `/about` (H5).
- A plain "What you get / before you buy" section on `/pricing`.
- A real status or support page (optional).
- Per-device setup pages (below) that double as conversion assists.

### Content plan

| # | SEO title | URL | Primary keyword | Secondary keywords | Intent | Audience | Priority |
|---|---|---|---|---|---|---|---|
| 1 | How to Set Up IPTV on Fire TV Stick (Tested Guide) | `/blog/iptv-on-fire-tv-compatible-playback-apps` (rebuild existing) | IPTV setup Firestick | TiviMate Fire TV, IPTV Smarters Firestick, Xtream codes Firestick | Informational / pre-purchase | New buyers on Fire TV (the largest US device base) | **P1** |
| 2 | How to Choose an IPTV Subscription: A US Buyer's Checklist | existing slug (rebuild) | how to choose IPTV subscription | IPTV subscription checklist, legit IPTV provider, IPTV red flags | Commercial investigation | Researchers comparing providers | **P1** |
| 3 | M3U vs Xtream Codes: Which Login Should You Use? | `/blog/m3u-vs-xtream-codes` | M3U vs Xtream Codes | Xtream codes API, M3U playlist URL, IPTV login types | Informational | New subscribers mid-setup | **P1** |
| 4 | IPTV Internet Speed Requirements (HD, FHD, 4K) | `/blog/iptv-internet-speed-requirements` (absorbs the Wi-Fi article's core) | IPTV internet speed | Mbps for IPTV, IPTV bandwidth, multiple streams speed | Informational | Pre-purchase and buffering users | **P1** |
| 5 | IPTV Buffering & Freezing: Step-by-Step Troubleshooting | `/blog/iptv-troubleshooting` | IPTV buffering fix | IPTV freezing Firestick, EPG not loading, IPTV login failed | Problem-solving | Existing customers + searchers | **P2** |
| 6 | IPTV vs Cable TV: Cost, Equipment and Flexibility Compared | `/blog/iptv-vs-cable` | IPTV vs cable | IPTV vs cable cost, cable alternatives | Comparison | Cord-cutters | **P2** |
| 7 | How to Set Up IPTV on Samsung & LG Smart TVs | `/blog/iptv-on-samsung-lg-smart-tv` | IPTV on Samsung TV | IPTV LG TV, IBO Player setup | Informational | Smart TV owners | **P2** |
| 8 | What Are Simultaneous Connections in IPTV? | `/blog/simultaneous-connections-explained` | IPTV connections meaning | IPTV multiple devices, how many connections do I need | Informational → transactional | Households choosing connection count | **P2** |
| 9 | How to Set Up IPTV on Apple TV, iPhone & iPad | `/blog/iptv-on-apple-tv-iphone` | IPTV on Apple TV | iPhone IPTV player, tvOS IPTV | Informational | Apple households | **P3** |
| 10 | IPTV vs YouTube TV vs Sling: Which Fits Your Household? | `/blog/iptv-vs-live-tv-streaming-services` | IPTV vs YouTube TV | IPTV vs Sling, live TV streaming comparison | Comparison | Price-sensitive cord-cutters | **P3** — only with official, dated prices and a fair "who it's for" verdict |

**Outlines, internal links and conversion goals:**

1. **Fire TV guide.**
   - **Angle:** Tested on a named device and Fire OS version. Factual on which apps are in the Amazon Appstore and which need sideloading (and the security trade-offs).
   - **Outline:** What you need → Choosing a player (table: app, Appstore availability, EPG quality, price) → Step-by-step for TiviMate with screenshots → Step-by-step for IPTV Smarters → Loading the EPG → Fixes for common errors → FAQ.
   - **Links:** `/devices`, `/pricing`, #3, #5. **Goal:** "choose a plan" from readers who confirm compatibility.
2. **Buyer's checklist.**
   - **Angle:** The honest guide nobody in the SERP writes.
   - **Outline:** What an IPTV subscription is (and isn't) → Licensing and legitimacy questions to ask any provider → Trials, refunds and auto-renew → Connections → Device and player requirement → Payment safety → Red flags (fake "tested & ranked" lists, crypto-only payment, countdown timers) → How CENLIX answers each point.
   - **Links:** `/pricing`, `/refund-policy`, `/about`, `/devices`. **Goal:** trust → pricing.
3. **M3U vs Xtream.**
   - **Outline:** Definitions → What each looks like (redacted example) → EPG handling → Which apps support which → Security of credentials → Recommendation.
   - **Links:** `/features`, #1, #7. **Goal:** support deflection + pricing assist.
4. **Speed requirements.**
   - **Outline:** A Mbps-by-quality table (cite streaming industry or ISP sources) → Multiple connections maths → Wi-Fi vs Ethernet → How to test speed → When it isn't your speed.
   - **Links:** `/pricing` (connections), #5. **Goal:** pre-purchase confidence.
5. **Troubleshooting.**
   - **Outline:** A symptom-to-fix decision table (buffering, black screen, login failed, EPG missing, audio sync) → Device-specific fixes → When to contact support (with what info).
   - **Links:** `/contact`, #1, #4. **Goal:** retention and support load.
6. **IPTV vs Cable.**
   - **Outline:** Delivery tech → Equipment → Contracts → Cost model (sourced, dated) → Reliability trade-offs → Who should stay on cable.
   - **Links:** `/features`, `/pricing`. **Goal:** category education → pricing.
7. **Samsung/LG.**
   - **Outline:** Which apps are in which store (verified, dated) → Device ID/key activation flows → Playlist upload → Limits of TV apps.
   - **Links:** `/devices`. **Goal:** compatibility confidence.
8. **Connections.**
   - **Outline:** Definition → Examples (a household of 3 with 2 TVs and a phone) → What happens if you exceed it → Pricing table link.
   - **Links:** `/pricing`. **Goal:** pick the correct plan (fewer refunds).
9. **Apple.** Same structure as #1. **Goal:** compatibility.
10. **vs live-TV services.**
    - **Outline:** Fair comparison table (prices from each official site with a "checked on" date) → Licensed channel lineups and local channels → Trials and refunds → Which suits whom.
    - **Goal:** commercial investigation → pricing. Requires legal review.

Consolidation: Merge `understanding-iptv-device-compatibility` into `/devices` with a 301. Merge `iptv-subscription-plans-monthly-vs-annual` into a `/pricing` "Which plan length?" section with a 301, or rebuild it as #8.

---

## 12. Conversion optimization findings

### C2 — Checkout can't take payment and fakes success · **Critical** [TESTED + CODE]

| Field | Detail |
|---|---|
| Evidence | `/checkout` (mobile screenshot) shows a "PAYMENT METHOD SELECTION — INTEGRATION PLACEHOLDER" box (`components/CheckoutClient.tsx:393`). On submit, `setTimeout` (line 86) generates a random `CNX-######` reference and shows "ORDER RECEIVED… Credentials… will be dispatched to [email]". Nothing is sent or stored. |
| Impact | 0% conversion. Every "order" is a customer who believes they bought something and receives nothing. That's a direct path to complaints, chargebacks (once payments exist) and reputation damage that will surface in branded search ("CENLIX scam"). |
| Recommendation | Don't launch or promote the site until a real payment provider and fulfilment flow is connected and its terms permit this business. |
| Implementation | Integrate a hosted checkout (provider choice depends on what will underwrite the business; confirm acceptable-use policies first). Use server-side order creation, a webhook-confirmed fulfilment email with credentials, and an order confirmation page that reflects real state. Show accepted payment methods and the renewal model on `/pricing`. |

### C3 — Contact form discards messages · **Critical** [CODE]
- `components/ContactClient.tsx:47` (`setTimeout` → "MESSAGE RECEIVED"). Support requests vanish.
- **Fix:** Send to an inbox or helpdesk through a server action or a form service, with spam protection. Until then, replace the form with the `mailto:` link that already exists.

### Other conversion friction [TESTED + CODE]
- **Connection pricing (needs your confirmation):** `lib/pricingData.ts:37-58` defines 2/3/4-connection prices ($24.99–$179.99), shown in the configurator and checkout. Your brief only confirmed 1-connection prices. **Please confirm these are real.** I made no changes.
- **Plan card repetition:** The same 9 bullets on all 4 cards add length without helping a decision. Show common inclusions once, and per-card differences only (price, per-month equivalent, support tier if real).
- **Mobile order:** The best-value plan appears last. Consider ordering 12 → 6 → 3 → 1 on mobile, or a compact table.
- **No trial or guarantee statement:** Absence is fine, but **say so** clearly with the refund rules near the price (Philo does this right under its price).
- **Default checkout duration:** 12 months when there are no parameters (`CheckoutClient.tsx` `initialDuration`). Defaulting to the most expensive plan from a generic "Go to checkout" link feels manipulative. Route generic CTAs to `/pricing`.
- **FAQ placement:** Good (on home and pricing). It just needs crawlable answers and the missing buyer questions.
- **Support accessibility:** The email is visible. Add expected response time and real hours.
- **No fake urgency or discounts:** ✓ Keep it that way.

---

## 13. Critical SEO problems (ranked by impact)

| # | Issue | Priority | Section |
|---|---|---|---|
| C1 | Domain doesn't resolve; site not deployed | Critical | §3 |
| C4 | Content rights and catalog/sports claims unverified (gating legal and platform risk) | Critical | §8 |
| C2 | Checkout is a placeholder that fakes orders | Critical | §12 |
| C3 | Contact form discards messages | Critical | §12 |
| C5 | Placeholder logo and OG image used in schema and social | Critical (brand) | §8 |
| H3 | Privacy and cancellation policies describe nonexistent product features | High | §8 |
| H5 | No About page or entity information | High | §8 |
| H4 | Unverified/contradictory claims ("instant", "most popular", "Service Operational") | High | §8 |
| H2 | FAQ answers absent from HTML | High | §3 |
| H1 | Inherited homepage OG/Twitter metadata on 11 pages | High | §3 |
| H6 | Thin content (blog 248–377 words, how-it-works 217); no screenshots or authors | High | §5 |
| H8 | Render-blocking duplicate Google Fonts import | High (perf) | §4 |
| H7 | 2–4 connection prices need business confirmation | High (accuracy) | §12 |
| M1 | CLS 0.30 on `/features` | Medium | §4 |
| M10 | Device-guide app-store instructions unverified (TiviMate Appstore claim) | Medium | §5 |
| M5 | Weak internal linking; 3 near-orphan articles; empty icon links | Medium | §10 |
| M4 | Topic-less H1s; duplicate footer H3; heading-order skips | Medium | §5 |
| M7 | Schema gaps (no breadcrumbs, no Product image, `InStock` before sales are possible) | Medium | §9 |
| M3 | Accessibility: contrast, labels, link names | Medium | §4 |
| M2 | 300 KB homepage HTML / 1.5k DOM nodes | Medium | §4 |
| M6 | robots Disallow + noindex conflict on checkout | Low | §3 |
| L1 | No HSTS/CSP, `X-Powered-By` exposed, `lang="en"` vs `en-US`, meta keywords | Low | §3 |

---

## 14. Opportunities for organic growth

1. **Own the brand SERP on day one.** Correct entity data, real logo, About page, consistent NAP-style details, and genuine profiles linked via `sameAs`. Branded queries will be the first and most valuable traffic.
2. **Setup and troubleshooting long-tail.** Concrete, screenshot-led how-tos beat the generic parasite pages on usefulness, and support pages earn natural links from forums and help threads.
3. **Trust as the differentiator.** Being the provider that states rights, refunds, delivery times and limits plainly. Nobody else in this SERP does it, and it converts.
4. **Comparison content** against licensed services, done fairly. This captures cord-cutter research traffic.
5. **Digital PR and genuine mentions** (no paid link schemes): a free, original resource such as an "IPTV speed calculator" or a dated "player app compatibility matrix" can earn links on its own merit.
6. **AI-search visibility:** Factual, well-structured, sourced answers (tables, definitions, dates) are what AI Overviews and chat search cite. The current sites competing in this space are weak here.

---

## 15. 90-day SEO roadmap

### Phase 0 — Launch gates (week 0–2) · *must finish before any SEO spend*
| Task | Owner | Done when |
|---|---|---|
| Document content-distribution rights for every claimed source; remove unsupported claims (C4) | Business / legal | Written confirmation; feature lists edited to match |
| Confirm 2–4 connection prices (H7), renewal model, refund terms, payment methods | Business | Values confirmed in writing |
| Connect real payment and credential fulfilment (C2) | Dev | Test purchase delivers credentials; webhook-driven confirmation |
| Connect contact form (C3) | Dev | Test message arrives in the support inbox |
| Real logo PNG/SVG, favicon set, OG images (C5) | Design | Assets replaced; schema logo updated |
| Rewrite privacy, terms, refund and cancellation policies from real data flows (H3) | Legal | Reviewed and published |
| Create `/about` with true entity facts (H5) | Business | Live, linked from footer and schema |
| Deploy, DNS, single canonical host, HTTPS, HSTS (C1) | Dev | `https://cenlix.com` returns 200; `www`/`http` → one 301 hop |
| Verify Search Console + Bing Webmaster; submit sitemap; set up GA4 or privacy-friendly analytics with purchase conversion | Dev / marketing | Properties verified; sitemap "Success" |

### Phase 1 — Technical fixes (weeks 2–4) · about 2–3 dev days
- Per-page OG/Twitter metadata helper (H1).
- Server-rendered FAQ with all Q&As (H2).
- Remove the Google Fonts `@import`; fix `/features` CLS (H8, M1).
- Remove or replace unverified claims and the fake status dot; fix popular-badge contradictions (H4).
- H1 rewrites, footer H3 → `<p>`, heading order, `<br>` spacing (M4).
- Breadcrumbs + BreadcrumbList; Product image, `priceValidUntil` and per-plan URLs; Article Person author (M7).
- Robots/noindex cleanup for checkout; `poweredByHeader: false`; `lang="en-US"` (M6, L1).
- Accessibility: contrast, labels, icon-link names (M3).
- Lighter WaveMesh / HeroSection as a server component (M2).
- Re-run Lighthouse and PageSpeed Insights on production; URL-inspect key pages.

### Phase 2 — Content depth & trust (weeks 4–8)
- Rebuild `/pricing` (before-you-buy block, delivery window, refund summary, payment methods, connections explainer), `/how-it-works`, `/devices` (verified app/store facts) and the FAQ (new buyer questions).
- Publish **P1 content**: #1 Fire TV guide, #2 buyer's checklist, #3 M3U vs Xtream, #4 speed requirements. Real screenshots and a named author.
- Consolidate the two duplicate articles with 301s. Implement the linking map (§10).
- Set up a genuine review collection channel (post-purchase email, no incentives that breach platform rules).

### Phase 3 — Expansion & authority (weeks 8–13)
- Publish **P2**: #5 troubleshooting, #6 IPTV vs cable, #7 Samsung/LG, #8 connections. Start **P3** if capacity allows.
- Launch one linkable free resource (speed calculator or player compatibility matrix).
- Outreach for genuine mentions: cord-cutting communities (participate, don't spam), device-specific forums where your guides solve real problems.
- **Monthly review in Search Console:** indexed pages, branded impressions/CTR, queries per page (fix cannibalization), CWV field data once available. Refresh any page with impressions but CTR under about 2%.

### KPIs to track (set baselines after launch; no targets invented here)
- Indexed pages vs. submitted.
- Branded impressions and clicks.
- Non-branded impressions for setup/how-to clusters.
- Organic sessions → `/pricing` → completed purchase conversion rate.
- Support tickets deflected by guides.
- Core Web Vitals (field) pass rate.

---

## Appendix A — What I need to go further

| Missing | Why |
|---|---|
| Proof of content-distribution licensing | Gates the whole strategy (C4) |
| Legal entity name, address/registered agent, founding info | About page, schema, policies |
| Payment provider and fulfilment design; actual delivery time | Checkout, claims, policies |
| Confirmation of 2–4 connection prices, renewal model, refund rules | Pricing accuracy |
| Search Console + GA4 access (after launch) | Indexation, queries, conversions |
| Keyword tool export (Semrush/Ahrefs/DataForSEO/Keyword Planner) | Volumes and difficulty to finalize priorities |
| Backlink data (Ahrefs/Majestic) for cenlix.com and competitors | Authority gap sizing |
| PageSpeed Insights / CrUX on the live URL | Field Core Web Vitals |
| A device lab session (Fire TV, Android TV, Apple TV, Samsung, LG) | Verified, screenshot-based guides |

## Appendix B — Method log
- `npx next build` → 24 static routes, build passes.
- Custom crawler (start `/` + sitemap, follow internal links) against `next start` on port 3123. It extracted title, meta, canonical, robots, OG, headings, word counts, links and JSON-LD validity for 23 URLs.
- Lighthouse 12.x (headless Chrome), mobile + desktop, on `/`, `/pricing`, `/features`, `/blog/how-to-choose…`, `/faq`.
- Browser check at 375×812 for `/`, `/pricing`, `/checkout`.
- DNS via `dns.google` DoH and `nslookup @8.8.8.8` (A, AAAA, CNAME, NS for apex and www).
- US web search sampling for commercial, informational and setup queries (December 10, 2026); direct reads of philo.com and troypoint.com (sling.com: 403; iptv.us.com: redirects to a domain-sale page).

---

## Appendix C — Phase 1 implementation log (December 10, 2026)

Uncommitted working-tree changes on `seo-optimization`. Verified with `next build` (30 static routes, type-check passes), a re-crawl and Lighthouse 12 (local lab).

| Finding | Status | Change |
|---|---|---|
| H1 Inherited OG/Twitter metadata | **Fixed** | `lib/seo.ts` `pageMetadata()` used by every page. Homepage canonical/OG moved out of `app/layout.tsx` so no route (e.g. 404) inherits it. Crawl: `og:url` = canonical on all 18 URLs |
| H2 FAQ answers not in HTML | **Fixed** | `FaqSection`/`FaqClient` always render every category, question and answer (`hidden` when collapsed). Proper tab/accordion ARIA. Search spans all categories. `/faq` 79 → 708 words; homepage 1,634 → 2,012 |
| H8 Render-blocking Google Fonts | **Fixed** | Removed the `@import` and `:root` overrides in `app/globals.css`; `next/font` only. Only Next's own CSS (~155 ms) remains render-blocking |
| M1 `/features` CLS | **Improved** | 0.303 → 0.137 desktop, 0.156 → 0 mobile. The remaining shift (and 0.118 on one article, mobile) comes from the Anton font swap re-wrapping big headlines; see the open decision below |
| H4 Unverified/contradictory claims | **Partly fixed** | Removed "instant" delivery/setup claims, "MOST POPULAR" vs "POPULAR" conflict (12-month now "BEST VALUE"), "Popular" connection badge ("Duo"), fake "Service Operational" light, "verified catalog" wording. "Save 25%" → "Save 24%" (24.4% actual). **Not changed (business decisions):** "All Major Live Sports & PPV Events", "Dedicated US Stream Routing", "HD & FHD"/"4K", "Priority Customer Support", catalog figures |
| M4 Headings | **Fixed** | Topic-bearing H1s on `/pricing`, `/features`, `/devices`, `/how-it-works`, `/contact`; footer H3/H4 → `<p>`; heading-order fixes (pricing plan names H2 on `/pricing`, contact, FAQ, blog "Related guides"); space before every `<br />` in headings |
| M6 Checkout robots | **Fixed** | Removed `Disallow: /checkout`; page is `noindex, follow` with its own canonical |
| M7 Schema | **Partly fixed** | BreadcrumbList + visible breadcrumb on articles; Article `@id` links to `#organization`, `inLanguage`; Product offers generated from plan data (numeric prices and offerCount, `#plans` URL). Person author, Product image and real logo wait on real assets/authors |
| M5 Internal linking | **Improved** | Related guides: same category first, then circular order. Every article now has ≥ 3 linking pages (was 1 for three articles). `/how-it-works` step 2 now links to `/pricing`, not the noindex checkout |
| M3 Accessibility | **Partly fixed** | Form labels associated (checkout and contact), FAQ search label, names on 5 icon-only links, low-contrast `text-white/40` → `/60`. Lighthouse a11y 91–94 → 95–96 |
| M2 Homepage weight | **Fixed** | `WaveMesh` artwork served as cached static SVGs (`/waves/<theme>`) instead of ~20 inline nodes per instance; `HeroSection` is now a server component. Homepage HTML 300 → 282 KB (with more content), DOM 1,516 → 1,369, first-load JS 110 → 106 KB |
| L1 Headers / lang | **Fixed** | `poweredByHeader: false`, HSTS `max-age=31536000` (no includeSubDomains/preload yet), `<html lang="en-US">`, meta keywords removed |

**Lighthouse after Phase 1 (mobile, local lab):** `/` 94 · `/pricing` 96 · `/features` 92 · `/faq` 97 · `/contact` 97 · article 90. SEO 100 and Best Practices 100 everywhere.

**Open items:**
1. Font-swap CLS. Use `display: "optional"` for Anton (no swap; the fallback font shows on slow first loads) or accept it. This is a brand-appearance decision.
2. Remaining contrast failures are brand orange `#FF4A27` / purple `#A77AFF` as small text on light backgrounds. Fixing them needs a darker accessible text shade of the brand colors, also a design decision.
3. Every Phase 0 gate in §15 is still open.

---

## Appendix D — Phase 2 implementation log (December 10, 2026)

**Business facts confirmed by the owner** (stored once in `lib/businessFacts.ts`; every page reads from there):
- Credentials are emailed typically within **5 minutes** of payment confirmation.
- **Free 24-hour trial**, requested on WhatsApp. The WhatsApp link isn't set yet (`whatsappUrl` is empty), so trial buttons point to `/contact` until it's added.
- Payment methods: credit and debit cards, PayPal, Venmo, Cash App, cryptocurrency.
- The 2–4 connection prices in `lib/pricingData.ts` are correct.

**Changes**

| Area | Change |
|---|---|
| `/pricing` | New "Before you buy" block (trial, devices, speed, player app, payment methods, delivery time, refund and cancellation links). Full price grid for every duration and connection count. "Which plan length?" section that absorbs the retired monthly-vs-annual article. Meta description now states the trial and delivery time. |
| Pricing cards | Delivery time, payment methods and a free-trial link replace the vague "after order confirmation" copy. |
| `/how-it-works` | Steps rewritten with the confirmed delivery time, payment methods and trial; contextual links to `/pricing`, `/devices` and the M3U guide. |
| `/devices` | "Before you start" block; new Phones, tablets & computers card (absorbs the retired compatibility article, including VLC steps); Fire TV card links to the Fire TV guide; Fire TV install step corrected (TiviMate isn't in the Amazon Appstore). |
| `/faq` | New: free trial, internet speed, channel or guide not working. Rewritten: purchase, delivery time, payment methods, setup help. Answers link to the relevant page or guide. Search ignores link targets. |
| Guides | Rebuilt: buyer's checklist (≈1,200 words) and Fire TV setup guide (≈1,250 words). New: `/blog/m3u-vs-xtream-codes` (≈900 words) and `/blog/iptv-internet-speed-requirements` (≈800 words). EPG and Wi-Fi articles get links and small corrections. Speed and payment-protection figures are cited (Netflix Help Center, FCC, FTC). |
| Article template | Supports bullet lists, tables, code samples, in-text links, a sources list and an "Updated" date. Callouts are labelled by type. "Summary" is now an H2. Read time is calculated from the word count. |
| Consolidation | `/blog/iptv-subscription-plans-monthly-vs-annual` → 301 to `/pricing`; `/blog/understanding-iptv-device-compatibility` → 301 to `/devices`. |
| Linking map | `/` devices → Fire TV guide; `/features` EPG → EPG guide; `/features` formats → M3U guide and `/devices`; guides cross-link to each other, `/pricing`, `/devices`, `/contact` and the policies. |
| Accessibility | New `brand-orange-dark` (#C2340F) for links and small text on light backgrounds (4.9:1). Brand orange itself is unchanged. |

**Verification** (local production build): 0 broken internal links, both 301s confirmed, every guide is linked from 3 or more pages, one H1 per page, all meta descriptions 138–159 characters. Lighthouse mobile: `/pricing` 94 / 96 / 100 / 100; Fire TV guide 87 / 96 / 100 / 100. The remaining contrast failures are the existing brand orange (#FF4A27) on white or pale backgrounds, and the guide's CLS 0.119 is the known Anton font swap. Both are open design decisions.

**Build note:** A stale `.next` cache produced HTML and CSS with mismatched next/font class names (body text fell back to Times New Roman). A clean build fixes it. Always deploy from a clean build.

**Still open (needs the owner)**
- The WhatsApp trial link (`lib/businessFacts.ts` → `whatsappUrl`).
- A named author and real screenshots for the guides. The Fire TV steps are written from public documentation, not tested on a device in this session.
- Unverified catalog and feature claims, unchanged from C4/H4: "All Major Live Sports & PPV Events", "Dedicated US Stream Routing", "Priority Assistance", catalog sizes. The buyer's checklist warns readers about vague claims, so these should be documented or removed before launch.
- The Samsung/LG player list (IBO Player, Smart IPTV, Nanomid) still needs checking against the current TV app stores.
- Phase 0 gates: working checkout and fulfilment, contact form backend, policies rewritten (including auto-renewal), About page, real logo and OG image, deployment, Search Console.

---

## Appendix E — Phase 3 implementation log (December 10, 2026)

**Business facts confirmed by the owner** (added to `lib/businessFacts.ts`):
- When more screens play than the plan allows, the **oldest stream stops**.
- Customers can **add connections mid-plan through support**, paying the difference.
- The IPTV vs cable guide **names no cable providers**.

**New content**

| Page | Words | Notes |
|---|---|---|
| `/tools/iptv-speed-calculator` (linkable free resource) | ≈350 + tool | Screens per quality → recommended Mbps (FCC figures), optional 25% margin (labelled as our rule of thumb), measured-speed check, connection count and price. Linked from the footer on every page. |
| `/blog/simultaneous-connections-explained` (#8) | ≈750 | Definition, over-limit behaviour, household examples, 1-month price per connection (generated from `pricingData`), mid-plan upgrades. |
| `/blog/iptv-troubleshooting` (#5) | ≈850 | Quick fixes, a 9-row symptom → cause → fix table, clearing cache per platform, what to send support. Linked from the footer. |
| `/blog/iptv-on-samsung-lg-smart-tv` (#7) | ≈850 | General device-ID activation flow. App availability is deliberately hedged and no activation-portal URLs are given, because public sources disagree on store availability and official domains. |
| `/blog/iptv-vs-cable` (#6) | ≈880 | Delivery, pricing model (cites the FCC all-in pricing rule), comparison table, where IPTV wins, **where cable still wins**, and how to switch. No provider names or price figures. |

**Corrections:** the Devices page and homepage no longer recommend "Smart IPTV" and "Nanomid Player" for Samsung/LG. Several sources report Smart IPTV was removed from the Samsung store, and Nanomid couldn't be verified. The Samsung/LG steps now describe the activation fee and device-ID flow accurately.

**Linking:** the new pages are linked from `/pricing` (connections guide, calculator), `/devices` (Samsung/LG guide, calculator, troubleshooting), `/features` (cable guide), the FAQ (connections, troubleshooting, calculator, plus a new "add connections mid-plan" question) and the existing guides. The footer links the calculator and troubleshooting guide.

**Verification** (clean local production build): 35 static routes, 27 crawled pages, 0 broken links, 1 H1 per page, titles ≤ 62 characters, descriptions 138–159 characters. Lighthouse mobile: calculator 95 / 96 / 100 / 100 (CLS 0); IPTV vs cable 90 / 96 / 100 / 100. The only contrast failures are the existing brand orange. The calculator was tested interactively: 2 × Full HD + 1 × 4K = 41 Mbps, or 52 with the margin, so 3 connections from $34.99.

### Off-site Phase 3 tasks (owner; need the live site)
These can't be done in the codebase, and none should start before the Phase 0 gates are closed:
1. **Search Console (monthly):** indexed vs submitted pages; branded impressions and CTR; queries per page (watch `/pricing` vs the connections guide, and the speed guide vs the calculator, for cannibalization); Core Web Vitals field data once available; refresh any page with impressions but CTR under about 2%.
2. **Outreach for genuine mentions:** share the speed calculator and troubleshooting guide where they answer real questions in cord-cutting and device communities. Follow each community's self-promotion rules, disclose that you're CENLIX, and never use paid links, parasite placements or fake reviews.
3. **Content QA:** test the Samsung/LG and Fire TV guides on real devices, add screenshots and a "tested on" note, and name the author.
4. **P3 content** (#9 Apple TV/iPhone, #10 IPTV vs live-TV streaming services) once P1/P2 pages show impressions. #10 needs official, dated prices and legal review.

---

## Appendix F — Launch-gate work: honest ordering and policies (December 10, 2026)

There is no Phase 4 in the roadmap. This round tackles two Phase 0 launch gates in code: **C2 (fake checkout)** and **H3 (inaccurate policies)**.

**Owner decisions** (stored in `lib/businessFacts.ts`):
- Orders are handed off on **WhatsApp**, and support replies with payment instructions. The number isn't set yet (`whatsappNumber`), so orders and trial requests **fall back to a pre-filled email** to support@cenlix.com.
- **Manual renewal:** a one-time payment per term, with no automatic charges.
- **Refund rules unchanged:** duplicate charges, and service failures reported and not resolved within 72 hours of purchase.
- **No legal entity yet:** `legalEntity` is empty, so the policies show a visible "[LEGAL BUSINESS NAME AND STATE — REQUIRED BEFORE LAUNCH]" placeholder.

**C2: checkout (`components/CheckoutClient.tsx`)**
- Removed the fake "ORDER RECEIVED" screen and the random `CNX-` reference number.
- Submitting now builds the order message (plan, price, name, email, device, player, preferred payment) and opens WhatsApp or a pre-filled email.
- The next screen says plainly that **the order isn't placed until the message is sent**. It shows the message, with buttons to open it again or copy it, and explains the real next steps.
- Added a "How you'd like to pay" choice and a "How payment works" note (no payment on the page, accepted methods, no auto-renewal, refund policy link). Removed the "integration placeholder" box.
- The page states that this website doesn't store the details. Verified in the browser: the mailto subject and body are correct, and the website itself makes no network request.

**H3: policies** (new shared `components/PolicyPage.tsx`):
- **Privacy:** rewritten from the real data flows. No accounts, cookies, analytics or trackers (checked in the code). It covers order, trial and support messages over WhatsApp/email, payment-provider data, and streaming-service connection data. It removes the false app, password, telemetry, CDN and PCI claims.
- **Terms:** ordering and payment, a term with no auto-renewal, the free trial, connections (the oldest stream stops; mid-plan upgrades through support), acceptable use, standard liability clauses and governing law (state placeholder).
- **Refund:** the confirmed rules, what's excluded, "let us help first", and how to request a refund.
- **Cancellation:** no auto-renewal, so nothing to cancel. Covers when a plan ends, renewing, stopping early and upgrading. Removes the nonexistent "log into your account / Manage Subscription" instructions.
- Each page shows a **"Draft pending legal review"** notice while `policiesLegallyReviewed` is `false`.

**Consistency:** the FAQ (purchase, renewals, delivery), How It Works step 2, the pricing "How you can pay" item and the "No Auto-Renewal" line in the pricing strip, plus the buyer's-checklist answers table, now match manual renewal and the order hand-off. Trial buttons no longer point to `/contact`, whose form still discards messages (C3).

**Verification:** clean build of 35 routes, 0 broken links, one H1 per page, checkout remains `noindex, follow`.

**Still open before launch**
- Add the WhatsApp number (`whatsappNumber`, digits only).
- Add the legal entity and the governing-law state; get the four policies reviewed by a lawyer, then set `policiesLegallyReviewed: true`.
- Confirm what the streaming servers log (the privacy policy currently says active streams and IP addresses).
- ~~C3: the contact form discards messages~~ **Fixed (see below).**
- Remaining Phase 0 gates: rights documentation (C4), real logo and OG images (C5), About page (H5), deployment, DNS and Search Console.

**C3: contact form fixed (`components/ContactClient.tsx`)**
- Removed the fake "MESSAGE RECEIVED" screen. Submitting now builds the message (topic, name, email, device, message) and opens a pre-filled email to support@cenlix.com, or WhatsApp once `whatsappNumber` is set.
- The next panel says the message reaches support **only once it's sent**, shows the message, and offers "open again", "copy" and "edit". It scrolls into view on small screens.
- Added a "Free 24-hour trial request" topic. A WhatsApp contact row appears automatically once the number is set. The privacy policy now covers the contact page as well.
- Tested in the browser: the mailto subject and body are correct, and the site makes no network request.
- This is a no-backend solution. A real form backend (a server action or a form service with spam protection) remains optional. The email and WhatsApp hand-off can't silently lose a message, but it depends on the visitor completing the send.
