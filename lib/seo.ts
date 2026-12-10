import type { Metadata } from "next";

export const SITE_URL = "https://cenlix.com";
export const SITE_NAME = "CENLIX";
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "CENLIX IPTV subscription service",
};

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

interface PageMetadataInput {
  /** Route path, e.g. "/pricing". Used for canonical and og:url. */
  path: string;
  title: string;
  description: string;
  robots?: Metadata["robots"];
  /** Extra Open Graph fields (e.g. article dates). */
  openGraph?: Record<string, unknown>;
}

/**
 * Builds complete per-page metadata. Next.js does not merge nested objects
 * such as `openGraph` with the root layout, so every page must set its own
 * og:url / og:title / twitter fields or it inherits the homepage values.
 */
export function pageMetadata({
  path,
  title,
  description,
  robots,
  openGraph,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
