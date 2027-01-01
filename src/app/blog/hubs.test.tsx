import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import BlogPage from "./page";
import AtoHubPage, { metadata as atoMetadata } from "./ato-tax-disputes-and-objections/page";
import SmsfHubPage, { metadata as smsfMetadata } from "./smsf-setup-compliance-and-audit/page";
import ServicesPage from "../services/page";
import { atoDisputesHub, smsfHub, wordCount } from "./hubs";
import { site } from "@/lib/site";

const longDash = /[\u2014\u2013]/;
const bannedPhone = "0485 014 841";

function visible(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/&#x27;|&apos;|&#39;/g, "'");
}

describe("Wave 3 answer hubs", () => {
  it("keeps titles under 60 characters and metas under 155", () => {
    for (const metadata of [atoMetadata, smsfMetadata]) {
      const title = typeof metadata.title === "object" && metadata.title && "absolute" in metadata.title
        ? metadata.title.absolute
        : String(metadata.title);
      expect(title.length).toBeLessThan(60);
      expect(String(metadata.description).length).toBeLessThan(155);
      expect(title).not.toMatch(longDash);
      expect(String(metadata.description)).not.toMatch(longDash);
    }
    expect(atoMetadata.alternates?.canonical).toBe(atoDisputesHub.path);
    expect(smsfMetadata.alternates?.canonical).toBe(smsfHub.path);
  });

  it("uses 40 to 60 word direct answers under each question heading", () => {
    for (const hub of [atoDisputesHub, smsfHub]) {
      expect(wordCount(hub.lead)).toBeGreaterThanOrEqual(40);
      expect(wordCount(hub.lead)).toBeLessThanOrEqual(60);
      for (const section of hub.sections) {
        expect(section.heading.endsWith("?")).toBe(true);
        if (section.id === "smsf-work") continue;
        expect(wordCount(section.answer)).toBeGreaterThanOrEqual(40);
        expect(wordCount(section.answer)).toBeLessThanOrEqual(60);
      }
    }
  });

  it("renders one H1, a comparison table, visible FAQs and matching JSON-LD", () => {
    for (const [Page, hub] of [
      [AtoHubPage, atoDisputesHub],
      [SmsfHubPage, smsfHub],
    ] as const) {
      const html = renderToStaticMarkup(<Page />);
      const text = visible(html);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(text).toContain(hub.title);
      expect(text).toContain("<table");
      expect(html).toContain(hub.imageAlt);
      expect(html).not.toContain(bannedPhone);
      expect(html).not.toMatch(longDash);
      expect(html).not.toMatch(/google\.[^/\s]+\/maps|g\.page\/|business\.google\./i);
      expect(html).toContain(site.contact.phone);
      expect(html).toContain("Suite 70");
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? "{}");
      expect(graph["@graph"].map((node: { "@type": string }) => node["@type"])).toEqual([
        "Article",
        "BreadcrumbList",
        "FAQPage",
      ]);
      expect(graph["@graph"][0]).toMatchObject({
        datePublished: hub.published,
        dateModified: "2026-12-31",
      });
      const faq = graph["@graph"].find((node: { "@type": string }) => node["@type"] === "FAQPage");
      expect(faq.mainEntity.map((item: { name: string }) => item.name)).toEqual(hub.faqs.map((item) => item.question));
      for (const item of hub.faqs) {
        expect(text).toContain(item.question);
        expect(text).toContain(item.answer);
      }
      for (const section of hub.sections) {
        expect(text).toContain(section.heading);
        expect(text.replace(/<[^>]+>/g, "")).toContain(section.answer);
        expect(html).toContain(`id="${section.id}"`);
        expect(html).toContain(`href="#${section.id}"`);
      }
      expect(html).toContain('href="/contact"');
      expect(html).toContain(`href="${site.contact.phoneHref}"`);
      expect(html).toContain(`href="${site.contact.mobileHref}"`);
      expect(html).toContain("Suite 70, Level 1, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137");
      if (hub.path === atoDisputesHub.path) {
        expect(html).toContain('href="/services/tax-disputes-ato"');
      }
      expect(html).not.toContain("Sydney and Burwood");
      expect(html).not.toContain("handle in Sydney?");
      expect(html).not.toContain('id="sydney-help"');
      expect(html).not.toContain('id="sydney-smsf"');
    }
  });

  it("links both hubs from services, the blog index and llms-full.txt", () => {
    const services = renderToStaticMarkup(<ServicesPage />);
    const blog = renderToStaticMarkup(<BlogPage />);
    const llms = readFileSync(resolve(process.cwd(), "public/llms-full.txt"), "utf8");
    for (const path of [atoDisputesHub.path, smsfHub.path]) {
      expect(services).toContain(`href="${path}"`);
      expect(blog).toContain(`href="${path}"`);
      expect(llms).toContain(`https://www.msaccountants.com.au${path}`);
    }
    expect(llms).not.toContain(bannedPhone);
    expect(llms).not.toMatch(longDash);
  });
});
