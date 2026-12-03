import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalRedirectUrl } from "@/lib/canonical-host";

/**
 * Next.js 16 replaced middleware.ts with proxy.ts. HTTP and any
 * non-canonical production host, including a different casing of
 * www.msaccountants.com.au, 308 once to the absolute indexed origin.
 * Path and query are kept. The canonical lowercase https host is left
 * alone, as are preview hosts and localhost.
 *
 * The destination has to stay absolute. Next.js compares hosts after
 * lowercasing, so a relative Location would send the browser back to
 * the same uppercase host. skipProxyUrlNormalize in next.config keeps
 * this Location intact.
 */
export function proxy(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-proto");
  const target = canonicalRedirectUrl({
    hostHeader: request.headers.get("host"),
    protocol: forwarded ?? request.nextUrl.protocol,
    pathname: request.nextUrl.pathname,
    search: request.nextUrl.search,
  });
  if (!target) return NextResponse.next();
  const response = NextResponse.redirect(target, 308);
  response.headers.set("Location", target);
  return response;
}
