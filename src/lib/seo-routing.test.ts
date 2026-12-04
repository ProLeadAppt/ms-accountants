import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { draftReviewFlag } from "./draft-review";
import { nav, site } from "./site";

describe("legacy URLs and discovery", () => {
  it("permanently redirects the legacy firm-differentiation page to About", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects.filter(({ source }) => source === "/why-us.html")).toEqual([
      { source: "/why-us.html", destination: "/about", permanent: true },
    ]);
    expect(redirects.some(({ source }) => source === "/about")).toBe(false);
  });

  it("preserves the existing people redirect", async () => {
    expect(await nextConfig.redirects!()).toContainEqual({
      source: "/our-people.html", destination: "/about", permanent: true,
    });
  });

  it("sets the draft review flag from the git ref, not the deploy target", () => {
    expect(nextConfig.env?.NEXT_PUBLIC_DRAFT_REVIEW).toBe(
      draftReviewFlag(process.env.VERCEL_GIT_COMMIT_REF),
    );
  });

  it.each(["/services", "/contact"])("keeps %s discoverable from navigation and the sitemap", (path) => {
    expect(nav.map(({ href }) => href)).toContain(path);
    expect(sitemap().map(({ url }) => url)).toContain(`${site.url}${path}`);
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });
});
