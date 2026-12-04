import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import AboutPage from "@/app/about/page";
import HomePage from "@/app/page";
import ServicePage from "@/app/services/[slug]/page";
import { ServiceList } from "@/components/sections/ServiceList";
import { serviceGraph } from "@/lib/schema";
import { getService } from "@/lib/services";

describe("service search answers and internal links", () => {
  it("renders a direct advisory answer with a link to director credentials", async () => {
    const html = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "tax-advisory-planning" }) }));
    expect(html).toContain("When should a business seek specialist tax advice?</h2>");
    expect(html).toContain("Seek advice before committing");
    expect(html).toMatch(/href="\/about"[^>]*>.*?Meet Dr Sridaran/);
  });
  it("renders a clear SMSF compliance answer and credentials link", async () => {
    const html = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "self-managed-super" }) }));
    expect(html).toContain("What SMSF compliance work does MS Accountants handle?</h2>");
    expect(html).toContain("records, lodgements and tax positions");
    expect(html).toMatch(/href="\/about"[^>]*>.*?Meet Dr Sridaran/);
  });
  it("links from the director profile to the relevant flagship service", () => {
    const html = renderToStaticMarkup(<AboutPage />);
    expect(html).toContain('href="/services/tax-advisory-planning"');
  });

  it("keeps the visible service headings and adds the SMSF accountant answer above them", async () => {
    const html = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "self-managed-super" }) }));
    const heading = html.indexOf("What does an SMSF accountant do?</h2>");
    const existing = html.indexOf("What SMSF compliance work does MS Accountants handle?</h2>");
    expect(heading).toBeGreaterThan(-1);
    expect(existing).toBeGreaterThan(heading);
    expect(html).toContain("independent, ASIC-registered SMSF auditor");
    expect(html).toContain("Self-Managed Superannuation");
    expect(html).not.toContain("DRAFT for Sri");
    expect(html).not.toContain('"@type":"FAQPage"');
  });

  it("renders the tax disputes questions once, above the ATO letter block, with one matching FAQPage", async () => {
    const service = getService("tax-disputes-ato");
    const html = renderToStaticMarkup(await ServicePage({ params: Promise.resolve({ slug: "tax-disputes-ato" }) }));
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("Tax Disputes, Investigations &amp; Litigation");
    const questions = html.indexOf(">Common questions</h2>");
    const letter = html.indexOf(">Received an ATO letter?</h2>");
    expect(questions).toBeGreaterThan(-1);
    expect(letter).toBeGreaterThan(questions);
    expect(html.match(/>Common questions<\/h2>/g)).toHaveLength(1);
    for (const question of service?.faqs ?? []) {
      expect(html).toContain(`${question.question}</h3>`);
      const label = question.link?.label;
      if (label && question.answer.includes(label)) {
        const [before, after] = question.answer.split(label);
        expect(html).toContain(before);
        expect(html).toContain(after);
      } else {
        expect(html).toContain(question.answer);
      }
    }
    expect(html).toContain('href="/blog/what-to-do-ato-audit-letter"');
    expect(html.replace(/<[^>]+>/g, "")).toContain("ATO letter guide");
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(blocks).toHaveLength(1);
    const graph = JSON.parse(blocks[0][1]);
    const faqPages = graph["@graph"].filter((node: { "@type"?: string }) => node["@type"] === "FAQPage");
    expect(faqPages).toHaveLength(1);
    expect(faqPages[0].mainEntity).toEqual(
      service?.faqs?.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    );
    expect(serviceGraph(service!)["@graph"].filter((node) => node["@type"] === "FAQPage")).toEqual(faqPages);
    expect(html).not.toContain("DRAFT for Sri");
  });

  it("links the home services list to the ATO guide under Tax Disputes", () => {
    const html = renderToStaticMarkup(<ServiceList />);
    expect(html).toContain("Received a letter from the ATO? Read our guide:");
    expect(html.replace(/<[^>]+>/g, "").replace(/\u00A0/g, "")).toContain("What to do when ATO correspondence arrives.");
    expect(html).toContain('href="/blog/what-to-do-ato-audit-letter"');
    const home = renderToStaticMarkup(<HomePage />);
    expect(home.replace(/<[^>]+>/g, "")).toContain("Received a letter from the ATO? Read our guide:");
    expect(home.replace(/<[^>]+>/g, "").replace(/\u00A0/g, "")).toContain("What to do when ATO correspondence arrives.");
    expect(home).not.toContain("DRAFT for Sri");
  });
});
