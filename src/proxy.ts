import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalRedirectUrl } from "@/lib/canonical-host";

/**
 * Next.js 16 replaced middleware.ts with proxy.ts. This is the request
 * gate: http and any non-canonical production host 308 to the indexed
 * https www origin. Preview hosts and localhost are left alone.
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
  return NextResponse.redirect(target, 308);
}
