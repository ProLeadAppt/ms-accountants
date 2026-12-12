import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ServicePage from "./[slug]/page";
import { getService } from "@/lib/services";

async function pageHtml(slug: string) {
  return renderToStaticMarkup(
    await ServicePage({ params: Promise.resolve({ slug }) }),
  );
}

function visibleText(markup: string) {
  return markup
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/&#x27;|&apos;|&#39;/g, "'");
}

describe("visible service sections", () => {
  it("shows the dispute answers and the ATO guide link, without FAQ schema", async () => {
    const markup = await pageHtml("tax-disputes-ato");
    const visible = visibleText(markup);
    expect(visible).toContain("How does the firm assist with an ATO audit?");
    expect(visible).toContain("How does the firm assist with an objection?");
    expect(visible).toContain("How does the firm assist with a tax debt conversation?");
    expect(visible).toContain('href="/blog/what-to-do-ato-audit-letter"');
    expect(markup).not.toContain('"@type":"FAQPage"');
  });

  it("shows the capital gains section without FAQ schema", async () => {
    const markup = await pageHtml("tax-advisory-planning");
    const visible = visibleText(markup);
    expect(visible).toContain("How does the firm assist with capital gains tax?");
    expect(visible).toContain("does not promise a concession");
    expect(markup).not.toContain('"@type":"FAQPage"');
  });

  it("shows SMSF and CFO questions on the page and only those questions in FAQPage schema", async () => {
    for (const slug of ["self-managed-super", "business-cfo-advisory"]) {
      const markup = await pageHtml(slug);
      const visible = visibleText(markup);
      const service = getService(slug);
      const faqs = service?.faqs ?? [];
      expect(faqs.length).toBeGreaterThan(0);
      expect(visible).toContain("Common questions");
      expect(visible).toContain("Sydney");
      for (const faq of faqs) {
        expect(visible).toContain(`>${faq.question}</h3>`);
        expect(visible).toContain(faq.answer);
      }
      const match = markup.match(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
      );
      expect(match?.[1]).toBeTruthy();
      const data = JSON.parse(match?.[1] ?? "{}") as {
        "@graph": { "@type": string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }[];
      };
      const faqPage = data["@graph"].find((node) => node["@type"] === "FAQPage");
      expect(faqPage?.mainEntity?.map((item) => item.name)).toEqual(
        faqs.map((item) => item.question),
      );
      expect(faqPage?.mainEntity?.map((item) => item.acceptedAnswer.text)).toEqual(
        faqs.map((item) => item.answer),
      );
    }
  });

  it("does not add FAQ schema to compliance", async () => {
    const markup = await pageHtml("tax-compliance-returns");
    expect(markup).not.toContain('"@type":"FAQPage"');
    expect(markup).not.toContain("Common questions");
  });
});
