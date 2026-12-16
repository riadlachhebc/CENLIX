import { NextResponse, type NextRequest } from "next/server";
import { SITE_HOST } from "@/lib/seo";

/**
 * 1. Host redirects: www.cenlixiptv.com and the old cenlix.com domain
 *    (with or without www) are sent to https://cenlixiptv.com with a 301,
 *    keeping the path and query, so links and rankings consolidate on one host.
 *    They only take effect once those domains point at this deployment.
 *
 * 2. Staging guard: tells search engines not to index any copy of the site that
 *    isn't served from the production domain (preview deployments, staging
 *    hosts, localhost). It's a response header rather than a robots.txt
 *    disallow on purpose: crawlers must be allowed to fetch a page to see its
 *    noindex.
 *
 * If the site sits behind a proxy, make sure the proxy passes the original
 * Host (or X-Forwarded-Host) header. Otherwise production would be treated as
 * a staging host. Check on launch day that https://cenlixiptv.com responses
 * carry no X-Robots-Tag header.
 */
const REDIRECT_TO_PRIMARY = new Set([`www.${SITE_HOST}`, "cenlix.com", "www.cenlix.com"]);

export function middleware(request: NextRequest) {
  const rawHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const host = rawHost.split(",")[0].trim().split(":")[0].toLowerCase();

  if (REDIRECT_TO_PRIMARY.has(host)) {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(`https://${SITE_HOST}${pathname}${search}`, 301);
  }

  const response = NextResponse.next();
  if (host !== SITE_HOST) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image).*)",
};
