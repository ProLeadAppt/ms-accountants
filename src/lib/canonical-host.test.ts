import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import {
  canonicalHost,
  canonicalOrigin,
  canonicalRedirectUrl,
  nonCanonicalHostRedirects,
} from "./canonical-host";

describe("canonical host redirects", () => {
  it("sends the apex and the Vercel alias to the indexed https origin", () => {
    expect(canonicalOrigin).toBe("https://www.msaccountants.com.au");
    expect(canonicalHost).toBe("www.msaccountants.com.au");
    expect(nonCanonicalHostRedirects).toEqual([
      {
        source: "/:path*",
        has: [{ type: "host", value: "msaccountants.com.au" }],
        destination: "https://www.msaccountants.com.au/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ms-accountants.vercel.app" }],
        destination: "https://www.msaccountants.com.au/:path*",
        permanent: true,
      },
    ]);
  });

  it("keeps the same permanent redirects in next.config and vercel.json", async () => {
    const configured = await nextConfig.redirects!();
    for (const redirect of nonCanonicalHostRedirects) {
      expect(configured).toContainEqual(redirect);
    }
    const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      redirects: typeof nonCanonicalHostRedirects;
    };
    expect(vercel.redirects).toEqual(nonCanonicalHostRedirects);
  });

  it("308s http, mixed-case www, and the apex straight to the canonical URL", () => {
    expect(canonicalRedirectUrl({
      hostHeader: "www.msaccountants.com.au",
      protocol: "http",
      pathname: "/",
      search: "",
    })).toBe("https://www.msaccountants.com.au/");

    expect(canonicalRedirectUrl({
      hostHeader: "WWW.MSACCOUNTANTS.COM.AU",
      protocol: "https",
      pathname: "/",
      search: "",
    })).toBe("https://www.msaccountants.com.au/");

    expect(canonicalRedirectUrl({
      hostHeader: "msaccountants.com.au",
      protocol: "https",
      pathname: "/about",
      search: "?ref=1",
    })).toBe("https://www.msaccountants.com.au/about?ref=1");

    expect(canonicalRedirectUrl({
      hostHeader: "ms-accountants.vercel.app",
      protocol: "https:",
      pathname: "/client-stories",
      search: "",
    })).toBe("https://www.msaccountants.com.au/client-stories");
  });

  it("leaves the canonical https host, previews, and localhost in place", () => {
    expect(canonicalRedirectUrl({
      hostHeader: "www.msaccountants.com.au",
      protocol: "https",
      pathname: "/",
      search: "",
    })).toBeNull();
    expect(canonicalRedirectUrl({
      hostHeader: "ms-accountants-git-preview.vercel.app",
      protocol: "https",
      pathname: "/",
      search: "",
    })).toBeNull();
    expect(canonicalRedirectUrl({
      hostHeader: "localhost:3000",
      protocol: "http",
      pathname: "/",
      search: "",
    })).toBeNull();
  });
});
