# CENLIX full SEO audit, December 16, 2026

**Scope**
- The production build of commit `f214731`, served locally with `next start`.
- Public DNS, registry (RDAP) and Wayback Machine records for cenlix.com.
- The Semrush exports in `seo-audit/semrush/` (dated December 9–10, 2026).

**Not available**
- Google Search Console, Google Analytics and CrUX field data: no credentials are configured.
- Backlink data for cenlix.com.
- A live site to test: cenlix.com doesn't resolve (see C1).

Nothing in this report claims rankings, traffic or backlinks that weren't measured. Each finding is marked:

- **Verified**: checked directly, with how.
- **Recommendation**: what to do about it.
- **Assumption**: a reasoned judgement that couldn't be measured.

---

## Executive summary

**The site's own SEO is in good shape. What stops it ranking is outside the code.**

1. **The site isn't online.** cenlix.com has no web address records, so no visitor or search engine can reach it. Nothing can rank until this is fixed.
2. **support@cenlix.com can't receive email.** The domain has no mail records. That address is published on every page and in the schema, and it's how customers are meant to contact you.
3. **The site has no authority yet.** The sellers ranking for "iptv usa" and "iptv provider usa" have hundreds to nearly two thousand other websites linking to their homepage (Semrush). A new domain with no links won't reach page 1 for those terms on content alone.
4. **Copyright risk is the biggest long-term ranking risk.** Google has used valid copyright removal notices as a ranking signal since 2012, and the effect can reach the whole domain. Whether CENLIX has distribution rights is still an open owner decision (C4 in report 08).
5. **Several on-site fixes are quick wins:**
   - internal links to the buyer's guide;
   - an About page;
   - accurate sitemap dates;
   - per-article share images.

**On-site readiness score: 77 / 100** (estimate, weighted as below). The score covers the code as built. While the domain doesn't resolve, the live site can't rank at all.

| Category | Weight | Score | Basis |
|---|---|---|---|
| Technical SEO | 22% | 85 | Clean crawl, canonicals, sitemap, robots, security headers, 404 and redirects all correct. Static sitemap dates are hard-coded and stale. |
| Content quality | 23% | 65 | Articles are now 1,090–2,230 words with sources. No About page, no named authors, no registered business identity, legality question open. |
| On-page SEO | 20% | 85 | All titles ≤ 60 and descriptions ≤ 160 characters, one H1 per page, no heading skips. Internal linking is uneven. |
| Schema | 10% | 80 | Organization, WebSite, Article, BreadcrumbList and Product with offers. Every page shares one image. |
| Performance | 10% | 80 | Lab only: 109 KB of JavaScript and 102 KB of fonts (compressed), no images. No field data. |
| AI search readiness | 10% | 65 | Clear answers and FAQ blocks. No off-site brand mentions, no llms.txt. |
| Images | 5% | 80 | No raster images. Inline SVG diagrams have alt text. Social share image is generic. |

---

## Critical: blocks ranking

### C1. cenlix.com doesn't resolve (Verified)

- DNS lookups return no A or AAAA records for `cenlix.com` or `www.cenlix.com`, so HTTPS requests fail.
- The domain is registered. RDAP shows it was first registered in 2010, last changed December 1, 2026, expires December 31, 2027, and uses Namecheap nameservers (`dns1/dns2.registrar-servers.com`).

**Recommendation**
1. Deploy the site, for example on Vercel, where Next.js runs natively.
2. Point DNS at it: an A/ALIAS record for `cenlix.com` and a CNAME for `www`.
3. Make one host primary: the canonicals use `https://cenlix.com`, so 301-redirect `www` to it.
4. On launch day:
   - check that `https://cenlix.com` returns **no** `X-Robots-Tag` header (the staging guard in `middleware.ts` adds `noindex` to any other host);
   - check that HTTPS works on both hosts.
5. Add the site to Google Search Console and Bing Webmaster Tools, submit `https://cenlix.com/sitemap.xml`, and request indexing for the homepage, `/pricing`, `/free-trial` and the guides.

### C2. support@cenlix.com can't receive mail (Verified)

- Public DNS (queried via 8.8.8.8) returns no MX records and no TXT records, so there's no SPF and no DMARC.
- Mail sent to support@cenlix.com will bounce.
- Credential emails sent "from" the domain are likely to land in spam.

The address appears in the footer, the policies, the contact page and the Organization schema.

**Recommendation**
- Set up a mailbox for the domain, for example Namecheap Private Email, Google Workspace or Zoho.
- Add its MX, SPF, DKIM and DMARC records.
- Send a test both ways before launch.

### C3. No off-site authority (Verified from Semrush exports; cenlix.com itself unmeasured)

Referring domains to the pages ranking on December 10, 2026, for the terms in your exports (organic results only):

| Page | Referring domains | Terms in the exports |
|---|---|---|
| pillariptv.com | 1,829 | #1 "iptv usa"; #2 "iptv provider usa" |
| 360iptv.com | 483 | #1 "iptv provider usa" |
| tashantv.net/free-trial-iptv | 130 | #3 "iptv free trial" |
| usiptvprovider.com | 10 | #3 "iptv provider usa" |

Much of the rest of page 1 is parasite pages with no links of their own: copied "best IPTV" lists on sites.google.com, differ.blog and LinkedIn Pulse, and spam Reddit threads.

Semrush keyword difficulty is low for several large terms:

| Term | Monthly volume | KD |
|---|---|---|
| iptv subscription | 6,600 | 3 |
| iptv free trial | 4,400 | 1 |
| iptv service | 9,900 | 17 |
| iptv provider | 5,400 | 21 |

The broad term "iptv" is 74,000/month with KD 65.

**Assumption:** low KD plus competitors with few links on several of these results means a well-built, trusted site has a real chance on these terms. It still needs some genuine links and brand mentions; content alone won't do it.

**Recommendation** (only legitimate methods)
- **Listings.** Get the brand into places that are real and verifiable: IPTV player communities, Reddit (as an honest participant, not spam), YouTube setup videos, and Trustpilot once you have real customers. Answer genuine questions with links to the relevant guide.
- **Linkable resources.** Offer the [IPTV speed calculator](/tools/iptv-speed-calculator) and the player-app comparison to streaming and cord-cutting sites.
- **What to avoid.** Do **not** buy links, use private blog networks, post parasite pages or fake reviews, or copy competitors' "top 10 IPTV" pages. These carry manual-action risk and break the audit rules for this project.

### C4. Copyright and licensing exposure (Verified policy; your position is an open decision)

- Google announced in August 2012 that sites receiving a large number of valid copyright (DMCA) removal notices are demoted, and strengthened the signal in October 2014.
- Each removed URL can affect the whole domain.
- Catalogue claims at the scale CENLIX advertises (27,000+ channels, 150,000+ movies, 50,000+ series) are the kind rights holders look at.

**Recommendation**
- Decide and document what rights CENLIX has for the content it sells (owner decision C4 in report 08).
- If the rights exist, a short, factual licensing statement is a strong trust signal for users and reviewers.
- If they don't, no amount of SEO can protect the domain against takedown-driven demotion, payment-provider bans or delisting.

This is a business and legal question, not a code change.

---

## High: significantly affects rankings

### H1. Uneven internal linking (Verified, crawl `crawl_p8.json`)

Number of other pages linking to each guide:

| Guide | Inlinks |
|---|---|
| How to choose an IPTV subscription | **3** |
| Samsung & LG | 5 |
| IPTV vs cable | 5 |
| Home Wi-Fi | 5 |
| EPG | 7 |
| Speed, Fire TV, player apps | 9–10 |
| M3U vs Xtream, connections | 13–14 |
| Troubleshooting | 25 (footer) |

The buyer's guide is the article that targets "best iptv service" (4,400/month, KD 35). It dropped to 3 inlinks when the blog switched to newest-first, because the homepage strip now shows the three newest posts.

**Recommendation**
- Let the homepage strip show chosen "featured" guides (the buyer's guide, Fire TV setup, player apps) instead of the newest three.
- Link the buyer's guide from `/pricing`, `/free-trial` and the FAQ.
- Link Samsung/LG and Wi-Fi from `/devices`.

### H2. No About page and no business identity (Verified)

- `/about` returns 404.
- Articles are by "CENLIX Editorial Team", with no bio.
- The policies name the operator as "CENLIX", with no registered company or address.

For a site that takes payments, Google's quality guidelines look for who runs it and how to reach them.

**Recommendation**
- Add an About page using only confirmed facts: what CENLIX sells, the trial, how ordering and delivery work, support channels, and how the guides are researched and dated (each lists sources and a "sources checked" date).
- Link it from the footer and from the article bylines.
- Add the registered company once it exists (see `legalEntity` in `lib/businessFacts.ts`).
- Don't invent founders, history, awards or customer numbers.

### H3. Sitemap dates are hard-coded and stale (Verified)

`app/sitemap.ts` uses fixed dates:

| Page | lastmod | Content last changed |
|---|---|---|
| Homepage, pricing, blog, FAQ | 2026-12-10 | later (for example, the blog order changed December 16) |
| Privacy, terms, refund, cancellation | 2026-11-01 | December 16 |
| Blog posts | from each post's `updatedAtISO` | correct |

**Recommendation**
- Use `BUSINESS.policiesUpdated` for the four policy pages.
- Keep a single "last content change" constant for the other static pages and update it with content edits, or drop `lastmod` for them.
- Inaccurate `lastmod` values teach Google to ignore the field.

### H4. Search Console and Bing setup after launch (Recommendation)

Once live:
- Verify both, and submit the sitemap.
- Watch Page indexing and Core Web Vitals.
- Check the Links report for old backlinks from the domain's previous use (see L3).

---

## Medium: optimisation opportunities

### M1. Every page shares one share image (Verified)

All pages, including every article, use `https://cenlix.com/og-image.png` for `og:image`, `twitter:image` and the Article schema `image`.

**Recommendation:** generate a 1200×630 image per article with `next/og`, reusing each article's cover artwork and title. It improves click-through from social shares and gives the Article schema a specific image.

### M2. Thin supporting pages (Verified, word counts inside `<main>`)

| Page | Words |
|---|---|
| `/contact` | 167 |
| `/cancellation-policy` | 216 |
| `/how-it-works` | 328 |
| `/refund-policy` | 366 |
| `/features` | 480 |

Policy and contact pages are naturally short. `/how-it-works` and `/features` are commercial pages that could rank: expand them with ordering, delivery, payment and support details and matching FAQ answers, using confirmed facts only.

### M3. Font weight (Verified)

- Fonts are 102 KB compressed on the homepage.
- `app/layout.tsx` loads Barlow Condensed in four weights (400, 600, 700, 800).

**Recommendation:** check which weights are actually used and drop the rest.

### M4. Homepage HTML size (Verified)

- 296 KB raw, of which 142 KB is Next.js's inline page data. It's 41 KB compressed.
- It isn't a problem today. Keep an eye on it if more content goes on the homepage.

### M5. No llms.txt (Verified)

- `/llms.txt` returns 404.
- It's optional and its effect isn't proven. A short file listing the key guides and pricing is cheap to add.

---

## Low: nice to have

- **L1. Performance.** Only lab resource sizes were measured; paint timings in the hidden test browser were unreliable. After launch, run PageSpeed Insights on `/`, `/pricing` and one article, and track field data in Search Console.
- **L2. Product schema.** It has an AggregateOffer with three prices and no ratings, which is correct. Don't add ratings until there are real, verifiable reviews.
- **L3. Previous use of the domain (Verified, Wayback Machine).**
  - cenlix.com hosted pages from 2004.
  - From at least 2013 to 2021 it belonged to a Canadian Bell TV authorized retailer named "Cenlix" (Mississauga, then North York, Ontario).
  - A 2023 snapshot shows a redirect.
  - A US web search for "Cenlix" Bell found no current listings, so brand confusion looks unlikely.
  - Old backlinks may still point at old URLs. After launch, check Search Console's Links report and 301 any valuable old URLs to the closest page.

---

## Verified as working (no action needed)

- **Crawl:** 25 pages, all return 200. The 404 page returns 404. Trailing slashes 308 to the slash-less URL. Retired blog slugs 301 to their replacements (`next.config.mjs`).
- **Indexing tags:** every page has one H1, a self-referencing canonical on `https://cenlix.com`, `index, follow`, and a sitemap entry. There are no duplicate titles or descriptions.
- **robots.txt** allows all and points to the sitemap.
- **Security headers:** HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.
- **Staging guard:** `X-Robots-Tag: noindex` appears on localhost. The production hosts are excluded in `middleware.ts`.
- **Language and social tags:** `lang="en-US"`, `og:locale en_US`, Open Graph and Twitter cards on every page.
- **Articles:**
  - Article and BreadcrumbList JSON-LD with published and modified dates.
  - Visible sources.
  - 3 diagrams with alt text and an FAQ block each.
  - Three brand links and a call to action each.
- **Contact form:** opens WhatsApp with the message pre-filled, so it does deliver.

---

## Action plan

| # | Priority | Action | Owner | Effort |
|---|---|---|---|---|
| 1 | Critical | Deploy, point DNS, set up HTTPS and the www → apex redirect; confirm no `X-Robots-Tag` on production | Owner / dev | 1–2 hours |
| 2 | Critical | Set up email for cenlix.com with MX, SPF, DKIM and DMARC; test support@ | Owner | 1 hour |
| 3 | Critical | Decide and document content rights (C4) | Owner, lawyer | — |
| 4 | High | Verify Search Console and Bing, submit the sitemap, request indexing | Owner | 30 minutes |
| 5 | High | Featured guides on the homepage; more links to the buyer's, Samsung/LG and Wi-Fi guides | Dev | 1 hour |
| 6 | High | About page from confirmed facts; link it from the footer and bylines | Dev + owner facts | 2 hours |
| 7 | High | Accurate sitemap `lastmod` | Dev | 30 minutes |
| 8 | High (ongoing) | Legitimate brand mentions and links (C3) | Owner | Ongoing |
| 9 | Medium | Per-article share images with `next/og` | Dev | 2 hours |
| 10 | Medium | Expand `/how-it-works` and `/features` | Dev + owner facts | 2 hours |
| 11 | Medium | Trim unused font weights; add llms.txt | Dev | 30 minutes |
| 12 | Low | After launch: PageSpeed Insights, Links report, 301s for old URLs | Owner / dev | 1 hour |

**What to expect.** Nobody can guarantee a first-page position. A new domain typically takes months to earn rankings for competitive terms, even with a good site. The fastest realistic wins are long-tail guide topics and low-difficulty commercial terms such as "iptv subscription" and "iptv free trial", once the site is live, indexed and has some genuine links.

## Sources

- Search Engine Land, "The Pirate Update: Google Will Penalize Sites Repeatedly Accused Of Copyright Infringement" (August 2012): https://searchengineland.com/dmca-requests-now-used-in-googles-ranking-algorithm-130118
- 9to5Google, "Google's latest moves to fight pirate sites" (October 2014): https://9to5google.com/2014/10/20/googles-latest-moves-to-fight-pirate-sites-will-visibly-affect-rankings-of-most-notorious-sites/
- Verisign RDAP, cenlix.com: https://rdap.verisign.com/com/v1/domain/cenlix.com
- Wayback Machine snapshots of cenlix.com (2004–2023): https://web.archive.org/web/*/cenlix.com

---

## Implementation log (December 16, 2026)

### Domain change: cenlixiptv.com (owner decision)

The owner will buy and use **cenlixiptv.com**. On December 16, Verisign RDAP returned 404 for it, so it wasn't registered yet.

**Correction: cenlix.com isn't the owner's domain.** It belongs to someone else (registered since 2010). Everything this report says about cenlix.com describes that other domain:
- its DNS records;
- its 2013–2021 history;
- its backlinks.

None of that affects this site. C1 (site not online) and C2 (no mailbox) now apply to cenlixiptv.com. The site doesn't link to, redirect from or mention cenlix.com.

- **One setting.** The domain now lives in `SITE_HOST` (`lib/seo.ts`). Canonicals, Open Graph, schema, the sitemap, robots.txt, llms.txt and the privacy policy all read from it.
- **Email.** The support address is now **support@cenlixiptv.com** (`BUSINESS.supportEmail`). That mailbox must exist, with MX, SPF, DKIM and DMARC records, before launch (C2).
- **Redirect.** `middleware.ts` 301-redirects `www.cenlixiptv.com` to `https://cenlixiptv.com`, keeping the path and query. It takes effect once `www` points at the deployment.
- **Staging guard.** Any host other than `cenlixiptv.com` still gets `X-Robots-Tag: noindex, nofollow`.
- **Updated launch checklist (C1).**
  1. Buy cenlixiptv.com.
  2. Deploy and point `cenlixiptv.com` and `www.cenlixiptv.com` at the site.
  3. Confirm `https://cenlixiptv.com` has no `X-Robots-Tag`.
  4. Verify cenlixiptv.com in Search Console and submit `https://cenlixiptv.com/sitemap.xml`.

### Fixes

| Finding | Change |
|---|---|
| H1 internal links | Homepage strip now shows chosen guides (`FEATURED_SLUGS`): buyer's guide, Fire TV, player apps. New links from `/pricing`, `/devices`, the FAQ and the cable and connections guides. |
| H2 About page | New `/about` (AboutPage schema), built only from `businessFacts` and `pricingData`. Linked from the footer and the article byline; in the sitemap. The company line appears only once `legalEntity` is set. |
| H3 sitemap dates | `app/sitemap.ts` uses a per-page `PAGE_UPDATED` map; policies use `BUSINESS.policiesUpdated`; posts use `updatedAtISO`. |
| M1 share images | `/og/<slug>` draws a 1200×630 image per article in Anton and Barlow Condensed (converted to TTF in `assets/og-fonts/`, OFL). Used for `og:image`, `twitter:image` and the Article schema image. |
| M2 thin pages | `/how-it-works` 328 → 598 words; `/features` 480 → 738 words. Both use confirmed facts only. |
| M3 fonts | Barlow Condensed 800 removed (unused: 169 bold, 18 regular, 5 semibold uses). |
| M5 llms.txt | `/llms.txt` generated from site data, so prices, facts and the guide list stay current. |

**Share images run on the Edge runtime.** The Node build of `next/og` fails on Windows: it builds a file path from a URL with `path.join`. On the edge, each image is drawn on first request and then served with `Cache-Control: public, immutable, max-age=31536000`.

**Unsourced cable figures removed from `/features`.** The comparison table claimed "12 - 24 Month Rigid Agreements", "Extra box fees per TV ($10-25/mo)" and "Often Requires Extra Guide Fee", with no source. They now match the IPTV vs cable article's wording.

**Still open.**
- C1: deploy.
- C2: mailbox and DNS records.
- C3: links and brand mentions.
- C4: content rights. The FAQ answer "What is CENLIX?" says customers "access authorized video feeds". Confirm that claim as part of C4, or remove it.

---

## Launch check (December 16, 2026)

The site is live on Vercel at https://cenlixiptv.com. The owner says it's verified in Google Search Console and the sitemap is submitted; I didn't have Search Console access to confirm this.

**Verified from outside:**
- **Redirects:** `http://` and `www` both permanent-redirect to `https://cenlixiptv.com`, keeping the path and query.
- **Redirect loop fixed:** the first deploy looped between `cenlixiptv.com` and `www`. Vercel's domain settings sent the bare domain to `www`, and `middleware.ts` sent `www` back. The owner changed the Vercel setting.
- **Indexing:** the production host sends no `X-Robots-Tag`. `robots.txt` allows all and points to the sitemap.
- **Sitemap pages:** all 26 return 200, carry `index, follow` and have a self-referencing canonical.
- **Share images:** all 11 article images at `/og/<slug>` return PNG.
- **Site files:** `og-image.jpg`, icons and `llms.txt` load; unknown URLs return 404; retired article slugs 301 to their replacements.

**Status of the critical findings:**
- **C1 (site not online): done.**
- **C2 (no mailbox): still open.** `cenlixiptv.com` has no MX, SPF or DMARC records, so mail to support@cenlixiptv.com bounces. That address is shown on every page and in the schema.
- **C3 (no links or brand mentions): open.**
- **C4 (content rights): open, owner decision.**
