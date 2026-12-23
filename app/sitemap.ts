import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogData";
import { BUSINESS } from "@/lib/businessFacts";
import { SITE_URL } from "@/lib/seo";

/**
 * Date each page's main content last changed (not footer or styling tweaks).
 * Update the date when you change a page's text, prices or facts: Google
 * only trusts lastmod if it's accurate. Blog posts and the policy pages take
 * their dates from blogData and BUSINESS.policiesUpdated automatically.
 */
const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-16",
  "/pricing": "2026-12-16",
  "/free-trial": "2026-12-23",
  "/features": "2026-12-16",
  "/devices": "2026-12-16",
  "/how-it-works": "2026-12-16",
  "/faq": "2026-12-16",
  "/about": "2026-12-16",
  "/contact": "2026-12-16",
  "/tools/iptv-speed-calculator": "2026-12-15",
};

const POLICY_PATHS = ["/privacy", "/terms", "/refund-policy", "/cancellation-policy"];

const PRIORITY: Record<string, number> = {
  "/": 1.0,
  "/pricing": 0.9,
  "/free-trial": 0.8,
  "/features": 0.8,
  "/devices": 0.8,
  "/how-it-works": 0.8,
  "/blog": 0.7,
  "/faq": 0.7,
  "/about": 0.6,
  "/contact": 0.6,
  "/tools/iptv-speed-calculator": 0.7,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);
  const newestPost = blogPosts.reduce((latest, p) => (p.updatedAtISO > latest ? p.updatedAtISO : latest), "");

  const staticRoutes: MetadataRoute.Sitemap = Object.entries(PAGE_UPDATED).map(([path, date]) => ({
    url: url(path),
    lastModified: new Date(`${date}T00:00:00Z`),
    changeFrequency: path === "/" || path === "/pricing" ? "weekly" : "monthly",
    priority: PRIORITY[path] ?? 0.5,
  }));

  // The blog index changes whenever a post is added or updated.
  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: url("/blog"),
      lastModified: new Date(newestPost > "2026-12-16" ? newestPost : "2026-12-16T00:00:00Z"),
      changeFrequency: "weekly",
      priority: PRIORITY["/blog"],
    },
  ];

  const policyRoutes: MetadataRoute.Sitemap = POLICY_PATHS.map((path) => ({
    url: url(path),
    lastModified: new Date(`${BUSINESS.policiesUpdated} 00:00:00 UTC`),
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAtISO),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogIndex, ...policyRoutes, ...blogRoutes];
}
