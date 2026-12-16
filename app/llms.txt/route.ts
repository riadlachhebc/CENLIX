import { blogPosts } from "@/lib/blogData";
import { BUSINESS, paymentMethodsSentence } from "@/lib/businessFacts";
import { DURATION_OPTIONS, getSubscriptionPrice, SERVICE_CATALOG } from "@/lib/pricingData";
import { SITE_URL } from "@/lib/seo";

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and search
 * tools (https://llmstxt.org). Built from the same data as the pages, so
 * prices, facts and the guide list stay current.
 */
export const dynamic = "force-static";

export function GET() {
  const prices = DURATION_OPTIONS.map(({ months: d }) => {
    const p = getSubscriptionPrice(d, 1);
    return `- ${d} months, 1 connection: ${p.priceFormatted}`;
  }).join("\n");

  const guides = blogPosts
    .map((p) => `- [${p.metaTitle?.replace(/ \| CENLIX$/, "") ?? p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`)
    .join("\n");

  const body = `# CENLIX

> CENLIX is an IPTV subscription service for viewers in the United States: ${SERVICE_CATALOG.liveChannels} live channels, ${SERVICE_CATALOG.movies} movies and ${SERVICE_CATALOG.series} series, watched through a third-party player app on Fire TV, Android TV, Apple TV, Samsung and LG TVs, phones and computers.

## Key facts

- Free ${BUSINESS.freeTrial.hours}-hour trial, requested on ${BUSINESS.freeTrial.channel}.
- Plans of 3, 6 or 12 months with 1 to 4 simultaneous connections. Plans don't renew automatically.
- Login (Xtream Codes and M3U) emailed typically within ${BUSINESS.credentialDeliveryMinutes} minutes of payment confirmation.
- Payment: ${paymentMethodsSentence()}.
- Support: ${BUSINESS.supportEmail}

## Prices (USD)

${prices}

Every price, including 2 to 4 connections: ${SITE_URL}/pricing

## Main pages

- [Pricing](${SITE_URL}/pricing): plans and prices
- [Free trial](${SITE_URL}/free-trial): how the 24-hour trial works
- [Compatible devices](${SITE_URL}/devices): supported devices and setup
- [How it works](${SITE_URL}/how-it-works): ordering, delivery and renewals
- [FAQ](${SITE_URL}/faq)
- [About](${SITE_URL}/about)
- [IPTV speed calculator](${SITE_URL}/tools/iptv-speed-calculator)

## Guides

${guides}

## Policies

- [Terms of service](${SITE_URL}/terms)
- [Privacy policy](${SITE_URL}/privacy)
- [Refund policy](${SITE_URL}/refund-policy)
- [Cancellation policy](${SITE_URL}/cancellation-policy)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
