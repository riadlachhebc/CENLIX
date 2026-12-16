import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /checkout is intentionally NOT disallowed: it carries a `noindex` meta tag,
// which Google can only see if it is allowed to crawl the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
