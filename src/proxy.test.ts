import { NextRequest } from "next/server";
import { NextURL } from "next/dist/server/web/next-url.js";
import { getRelativeURL } from "next/dist/shared/lib/router/utils/relativize-url.js";
import { describe, expect, it } from "vitest";
import { proxy } from "@/proxy";

function request(url: string, host: string, protocol = "https") {
  return new NextRequest(url, {
    headers: { host, "x-forwarded-proto": protocol },
  });
}

describe("proxy host redirect", () => {
  it("sends a non-canonical casing to one absolute https URL and keeps the path and query", () => {
    const response = proxy(request(
      "https://WWW.MSACCOUNTANTS.COM.AU/about?ref=1",
      "WWW.MSACCOUNTANTS.COM.AU",
    ));
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://www.msaccountants.com.au/about?ref=1");
  });

  it("does not redirect the canonical lowercase host", () => {
    const response = proxy(request(
      "https://www.msaccountants.com.au/about?ref=1",
      "www.msaccountants.com.au",
    ));
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("would loop if Next.js rewrote the casing redirect to a relative path", () => {
    const requestUrl = new NextURL("https://WWW.MSACCOUNTANTS.COM.AU/about?ref=1");
    const target = "https://www.msaccountants.com.au/about?ref=1";
    const redirectUrl = new NextURL(target);
    expect(requestUrl.host).toBe(redirectUrl.host);
    expect(getRelativeURL(redirectUrl, requestUrl)).toBe("/about?ref=1");
    const response = proxy(request(
      "https://WWW.MSACCOUNTANTS.COM.AU/about?ref=1",
      "WWW.MSACCOUNTANTS.COM.AU",
    ));
    expect(response.headers.get("location")).toBe(target);
  });
});
