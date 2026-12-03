import { site } from "./site";

/** Indexed origin. Search snippets and schema already use this host. */
export const canonicalOrigin = site.url;
export const canonicalHost = new URL(site.url).host;

/**
 * Production hosts that must not be indexed as their own copy.
 * Preview hosts and localhost are omitted so drafts stay reachable.
 */
const PRODUCTION_HOSTS = new Set([
  canonicalHost,
  "msaccountants.com.au",
  "ms-accountants.vercel.app",
]);

const NON_CANONICAL_HOSTS = ["msaccountants.com.au", "ms-accountants.vercel.app"] as const;

/** Edge redirects for the common lowercase hosts. Permanent means HTTP 308. */
export const nonCanonicalHostRedirects = NON_CANONICAL_HOSTS.map((host) => ({
  source: "/:path*",
  has: [{ type: "host" as const, value: host }],
  destination: `${canonicalOrigin}/:path*`,
  permanent: true as const,
}));

export function canonicalRedirectUrl(input: {
  hostHeader: string | null;
  protocol: string;
  pathname: string;
  search: string;
}): string | null {
  const rawHost = input.hostHeader?.split(",")[0]?.trim() ?? "";
  const host = rawHost.replace(/:\d+$/, "");
  const hostKey = host.toLowerCase();
  if (!PRODUCTION_HOSTS.has(hostKey)) return null;

  const protocol = input.protocol.split(",")[0]?.trim().replace(/:$/, "").toLowerCase();
  const alreadyCanonical = host === canonicalHost && protocol === "https";
  if (alreadyCanonical) return null;

  const pathname = input.pathname.startsWith("/") ? input.pathname : `/${input.pathname}`;
  const search = input.search && !input.search.startsWith("?") ? `?${input.search}` : input.search;
  // Always an absolute URL. A relative path would resolve against the
  // caller's host and, for a casing-only change, redirect to itself.
  return `${canonicalOrigin}${pathname}${search}`;
}
