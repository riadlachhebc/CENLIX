import { NextResponse, type NextRequest } from "next/server";

/**
 * Staging guard: tells search engines not to index any copy of the site that
 * isn't served from the production domain (preview deployments, staging
 * hosts, localhost). The production hosts are never affected.
 *
 * It's a response header rather than a robots.txt disallow on purpose:
 * crawlers must be allowed to fetch a page to see its noindex.
 *
 * If the site sits behind a proxy, make sure the proxy passes the original
 * Host (or X-Forwarded-Host) header. Otherwise production would be treated as
 * a staging host. Check on launch day that https://cenlix.com responses carry
 * no X-Robots-Tag header.
 */
const PRODUCTION_HOSTS = new Set(["cenlix.com", "www.cenlix.com"]);

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const rawHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const host = rawHost.split(",")[0].trim().split(":")[0].toLowerCase();

  if (!PRODUCTION_HOSTS.has(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image).*)",
};
