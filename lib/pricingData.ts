export type DurationMonths = 1 | 3 | 6 | 12;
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
 * Keys: Duration in months (1, 3, 6, 12)
 * Sub-keys: Simultaneous connection count (1, 2, 3, 4)
 *
 * Confirmed Base Prices (1 Connection):
 * - 1 Month:  $14.99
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
  1: {
    1: 14.99,
    2: 24.99,
    3: 34.99,
    4: 44.99,
  },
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
  savingsBadge?: string;
  badge?: string;
  highlight?: boolean;
  features: string[];
}

export const DURATION_OPTIONS: DurationOption[] = [
  {
    months: 1,
    label: "1 MONTH",
    planName: "1 Month Plan",
    basePrice: 14.99,
    displayPrice: "$14.99",
    fullLabel: "1 MONTH — $14.99",
    termSuffix: "/ 1 mo",
    monthlyEquivalent: "$14.99/mo (Standard)",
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
    months: 3,
    label: "3 MONTHS",
    planName: "3 Months Plan",
    basePrice: 33.99,
    displayPrice: "$33.99",
    fullLabel: "3 MONTHS — $33.99",
    termSuffix: "/ 3 mo",
    monthlyEquivalent: "Equivalent to $11.33/mo",
    savingsBadge: "Save 25%",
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
    savingsBadge: "Save 42%",
    badge: "POPULAR",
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
    savingsBadge: "Save 62%",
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
    badge: "Popular",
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
