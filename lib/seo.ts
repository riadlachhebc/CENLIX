import type { Metadata } from "next";

/** Production domain. Change it here and everything else follows. */
export const SITE_HOST = "cenlixiptv.com";
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = "CENLIX";
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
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
  /** Share image; defaults to the site-wide og-image.jpg. */
  image?: { url: string; width: number; height: number; alt: string };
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
  image = DEFAULT_OG_IMAGE,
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
      images: [image],
      ...openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
