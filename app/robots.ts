import { MetadataRoute } from "next";

// /checkout is intentionally NOT disallowed: it carries a `noindex` meta tag,
// which Google can only see if it is allowed to crawl the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://cenlix.com/sitemap.xml",
  };
}
