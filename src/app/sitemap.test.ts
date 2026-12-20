import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "./sitemap";

afterEach(() => {
  vi.useRealTimers();
});

const LASTMOD_BY_URL = {
  "https://www.msaccountants.com.au": "2026-12-20",
  "https://www.msaccountants.com.au/about": "2026-12-14",
  "https://www.msaccountants.com.au/services": "2026-12-20",
  "https://www.msaccountants.com.au/client-stories": "2026-12-04",
  "https://www.msaccountants.com.au/contact": "2026-12-14",
  "https://www.msaccountants.com.au/services/tax-advisory-planning": "2026-12-14",
  "https://www.msaccountants.com.au/services/tax-disputes-ato": "2026-12-14",
  "https://www.msaccountants.com.au/services/tax-compliance-returns": "2026-12-14",
  "https://www.msaccountants.com.au/services/business-cfo-advisory": "2026-12-14",
  "https://www.msaccountants.com.au/services/self-managed-super": "2026-12-14",
  "https://www.msaccountants.com.au/blog": "2026-12-20",
  "https://www.msaccountants.com.au/blog/what-to-do-ato-audit-letter": "2026-12-14",
  "https://www.msaccountants.com.au/blog/ato-tax-disputes-and-objections": "2026-12-20",
  "https://www.msaccountants.com.au/blog/smsf-setup-compliance-and-audit": "2026-12-20",
} as const;

describe("sitemap", () => {
  it("preserves all fourteen canonical route URLs, priorities and monthly frequency", () => {
    const entries = sitemap();
    expect(entries.map(({ url }) => url)).toEqual(Object.keys(LASTMOD_BY_URL));
    expect(entries.map(({ priority }) => priority)).toEqual([
      1, 0.8, 0.8, 0.8, 0.8, 0.9, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7,
    ]);
    expect(entries.every(({ changeFrequency }) => changeFrequency === "monthly")).toBe(true);
  });

  it("publishes a stable lastModified date on every sitemap URL", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-01T00:00:00Z"));
    const firstBuild = sitemap();
    vi.setSystemTime(new Date("2026-11-01T00:00:00Z"));
    const secondBuild = sitemap();

    expect(secondBuild).toEqual(firstBuild);
    expect(firstBuild).toHaveLength(14);
    for (const entry of firstBuild) {
      expect(entry.lastModified).toBe(LASTMOD_BY_URL[entry.url as keyof typeof LASTMOD_BY_URL]);
      expect(String(entry.lastModified)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
