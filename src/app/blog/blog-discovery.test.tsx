import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "../sitemap";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import ServicePage from "../services/[slug]/page";
import HomePage from "../page";
import AboutPage from "../about/page";
import { guide, sources } from "./guide";
import { atoDisputesHub, smsfHub } from "./hubs";
import { publications } from "@/lib/site";
import { clientStories } from "@/lib/testimonials";
import { TaxGuides } from "@/components/sections/TaxGuides";

const GUIDE_PATHS = [
  "/blog/what-to-do-ato-audit-letter",
  "/blog/ato-tax-disputes-and-objections",
  "/blog/smsf-setup-compliance-and-audit",
] as const;

const ATO_CITATIONS = [
  ...sources.map((source) => source.href),
  ...atoDisputesHub.sources.map((source) => source.href),
  ...smsfHub.sources.map((source) => source.href),
];

describe("approved blog discovery", () => {
  it("makes Blog available in the primary navigation", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain('aria-label="Primary"');
    expect(html).toContain('href="/blog"');
  });

  it("links the relevant service to the guide without adding it to unrelated services", async () => {
    const disputes = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "tax-disputes-ato" }) }));
    const compliance = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "tax-compliance-returns" }) }));
    expect(disputes).toContain('href="/blog/what-to-do-ato-audit-letter"');
    expect(compliance).not.toContain('href="/blog/what-to-do-ato-audit-letter"');
  });

  it("adds the blog URLs after the ten existing sitemap entries", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(14);
    expect(entries.slice(10)).toEqual([
      { url: "https://www.msaccountants.com.au/blog", lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.7 },
      { url: "https://www.msaccountants.com.au/blog/what-to-do-ato-audit-letter", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
      { url: "https://www.msaccountants.com.au/blog/ato-tax-disputes-and-objections", lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.7 },
      { url: "https://www.msaccountants.com.au/blog/smsf-setup-compliance-and-audit", lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.7 },
    ]);
  });

  it("adds a single Blog link in the footer without changing existing navigation", () => {
    const html = renderToStaticMarkup(<Footer />);
    expect(html.match(/href="\/blog"/g)).toHaveLength(1);
    for (const path of ["/services", "/client-stories", "/about", "/contact"]) {
      expect(html).toContain(`href="${path}"`);
    }
  });

  it("links Home and About directly to all three tax and SMSF guides", () => {
    const home = renderToStaticMarkup(<HomePage />);
    const about = renderToStaticMarkup(<AboutPage />);
    for (const html of [home, about]) {
      for (const path of GUIDE_PATHS) {
        expect(html).toContain(`href="${path}"`);
      }
      expect(html).toContain(guide.title);
      expect(html).toContain(atoDisputesHub.title);
      expect(html).toContain(smsfHub.title);
      expect(html).toContain(guide.summary);
      expect(html).toContain(atoDisputesHub.description);
      expect(html).toContain(smsfHub.description);
      expect(html).not.toContain("0485 014 841");
      expect(html).not.toMatch(/g\.page\/|business\.google\./i);
    }
    const guides = renderToStaticMarkup(<TaxGuides />);
    expect(guides).not.toMatch(/[\u2014\u2013]/);
    expect(guides).toContain("Practical tax guides");
    expect(guides).toContain("Practical guidance to help you check the facts and understand your next step.");
  });

  it("keeps the five Macquarie citations, fourteen ATO citations and thirty client references", () => {
    expect(publications).toHaveLength(5);
    expect(publications.every((item) => item.href.startsWith("https://researchers.mq.edu.au/"))).toBe(true);
    expect(ATO_CITATIONS).toHaveLength(14);
    expect(new Set(ATO_CITATIONS).size).toBe(14);
    expect(ATO_CITATIONS.every((href) => href.startsWith("https://www.ato.gov.au/"))).toBe(true);
    expect(clientStories).toHaveLength(30);
  });
});
