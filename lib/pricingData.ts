/** The 1-month plan was withdrawn on December 15, 2026 and replaced by the free 24-hour trial. */
export type DurationMonths = 3 | 6 | 12;
export type ConnectionCount = 1 | 2 | 3 | 4;

/**
 * Verified Service Catalog Metrics (Subject to availability & distribution rights)
 */
export const SERVICE_CATALOG = {
  liveChannels: "27,000+",
  movies: "150,000+",
  series: "50,000+",
  labelLiveChannels: "27,000+ International Live TV Channels",
  labelMovies: "150,000+ Movies",
  labelSeries: "50,000+ TV Series",
};

/**
 * CENTRALIZED PRICING CONFIGURATION
 *
 * Keys: Duration in months (3, 6, 12). The 1-month plan was withdrawn on
 * December 15, 2026; the free 24-hour trial takes its place.
 * Sub-keys: Simultaneous connection count (1, 2, 3, 4)
 *
 * Confirmed Base Prices (1 Connection):
 * - 3 Months: $33.99
 * - 6 Months: $51.99
 * - 12 Months: $68.99
 *
 * Additional connection pricing (2, 3, 4) confirmed and active.
 * Displayed in USD with two decimal places.
 */
export const subscriptionPricing: Record<
  DurationMonths,
  Record<ConnectionCount, number | null>
> = {
  3: {
    1: 33.99,
    2: 54.99,
    3: 74.99,
    4: 94.99,
  },
  6: {
    1: 51.99,
    2: 84.99,
    3: 109.99,
    4: 139.99,
  },
  12: {
    1: 68.99,
    2: 109.99,
    3: 149.99,
    4: 179.99,
  },
};

export interface DurationOption {
  months: DurationMonths;
  label: string;
  planName: string;
  basePrice: number;
  displayPrice: string;
  fullLabel: string;
  termSuffix: string;
  monthlyEquivalent: string;
  badge?: string;
  highlight?: boolean;
  features: string[];
}

export const DURATION_OPTIONS: DurationOption[] = [
  {
    months: 3,
    label: "3 MONTHS",
    planName: "3 Months Plan",
    basePrice: 33.99,
    displayPrice: "$33.99",
    fullLabel: "3 MONTHS — $33.99",
    termSuffix: "/ 3 mo",
    monthlyEquivalent: "Equivalent to $11.33/mo",
    badge: "QUARTERLY",
    features: [
      "27,000+ Live Channels in HD & FHD",
      "150,000+ Movies & 50,000+ TV Series",
      "Electronic Program Guide (EPG) Included",
      "All Major Live Sports & PPV Events",
      "Xtream Codes API & M3U Playlist Formats",
      "Compatible with All Major Players & Devices",
      "Dedicated US Stream Routing",
      "1 to 4 Simultaneous Connections Supported",
      "Responsive Customer Support",
    ],
  },
  {
    months: 6,
    label: "6 MONTHS",
    planName: "6 Months Plan",
    basePrice: 51.99,
    displayPrice: "$51.99",
    fullLabel: "6 MONTHS — $51.99",
    termSuffix: "/ 6 mo",
    monthlyEquivalent: "Equivalent to $8.67/mo",
    features: [
      "27,000+ Live Channels in HD & FHD",
      "150,000+ Movies & 50,000+ TV Series",
      "Electronic Program Guide (EPG) Included",
      "All Major Live Sports & PPV Events",
      "Xtream Codes API & M3U Playlist Formats",
      "Compatible with All Major Players & Devices",
      "Dedicated US Stream Routing",
      "1 to 4 Simultaneous Connections Supported",
      "Priority Customer Support Assistance",
    ],
  },
  {
    months: 12,
    label: "12 MONTHS",
    planName: "1 Year Plan",
    basePrice: 68.99,
    displayPrice: "$68.99",
    fullLabel: "12 MONTHS — $68.99",
    termSuffix: "/ 1 year",
    monthlyEquivalent: "Equivalent to $5.75/mo",
    badge: "BEST VALUE",
    highlight: true,
    features: [
      "27,000+ Live Channels in HD & FHD",
      "150,000+ Movies & 50,000+ TV Series",
      "Electronic Program Guide (EPG) Included",
      "All Major Live Sports & PPV Events",
      "Xtream Codes API & M3U Playlist Formats",
      "Compatible with All Major Players & Devices",
      "Dedicated US Stream Routing",
      "1 to 4 Simultaneous Connections Supported",
      "Priority Customer Support Assistance",
    ],
  },
];

export interface ConnectionOption {
  count: ConnectionCount;
  label: string;
  badge?: string;
  description: string;
}

export const CONNECTION_OPTIONS: ConnectionOption[] = [
  {
    count: 1,
    label: "1 Connection",
    badge: "Solo",
    description: "Stream on 1 device at the same time",
  },
  {
    count: 2,
    label: "2 Connections",
    badge: "Duo",
    description: "Stream on 2 devices at the same time",
  },
  {
    count: 3,
    label: "3 Connections",
    badge: "Family",
    description: "Stream on 3 devices at the same time",
  },
  {
    count: 4,
    label: "4 Connections",
    badge: "Whole Home",
    description: "Stream on 4 devices at the same time",
  },
];

/**
 * Calculates pricing details for a given duration and connection count.
 * Formats all USD prices with two decimal places.
 */
export function getSubscriptionPrice(
  duration: DurationMonths,
  connections: ConnectionCount
) {
  const priceValue = subscriptionPricing[duration]?.[connections] ?? null;

  if (priceValue === null || typeof priceValue !== "number" || priceValue <= 0) {
    return {
      price: null,
      priceFormatted: "PRICE COMING SOON",
      pricePerMonth: null,
      isAvailable: false,
    };
  }

  const perMonth = priceValue / duration;

  return {
    price: priceValue,
    priceFormatted: `$${priceValue.toFixed(2)}`,
    pricePerMonth: `$${perMonth.toFixed(2)}/mo`,
    isAvailable: true,
  };
}

/**
 * Percentage saved per month compared with the 3-month plan at the same
 * number of connections, or null for the 3-month plan itself. The comparison
 * is always against a plan that is actually sold.
 */
export function savingsVsQuarterly(duration: DurationMonths, connections: ConnectionCount): number | null {
  if (duration === 3) return null;
  const base = getSubscriptionPrice(3, connections);
  const plan = getSubscriptionPrice(duration, connections);
  if (!base.price || !plan.price) return null;
  const pct = Math.floor((1 - plan.price / duration / (base.price / 3)) * 100);
  return pct > 0 ? pct : null;
}
