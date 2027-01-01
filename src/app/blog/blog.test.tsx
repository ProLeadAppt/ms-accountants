import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import BlogPage, { metadata as blogMetadata } from "./page";
import Article, { metadata } from "./what-to-do-ato-audit-letter/page";

describe("blog routes", () => {
  it("links the listing to the prepared article with its own canonical", () => {
    expect(blogMetadata.alternates?.canonical).toBe("/blog");
    const html = renderToStaticMarkup(<BlogPage />);
    expect(html).toContain('href="/blog/what-to-do-ato-audit-letter"');
    expect(html).toContain('href="/blog/ato-tax-disputes-and-objections"');
    expect(html).toContain('href="/blog/smsf-setup-compliance-and-audit"');
    expect(html.match(/<h1\b/g)).toHaveLength(1);
  });

  it("renders the complete educational article with existing service and contact links", () => {
    const html = renderToStaticMarkup(<Article />);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    for (const id of ["verify-contact", "understand-request", "gather-records", "more-time", "speak-to-adviser", "disagree-with-ato", "common-questions", "sources"]) {
      expect(html).toContain(`id="${id}"`);
      expect(html).toContain(`href="#${id}"`);
    }
    expect(html).toContain('href="/services/tax-disputes-ato"');
    expect(html).toContain("Tax Disputes, Investigations &amp; Litigation service");
    expect(html).toContain("highly concise description of the assistance");
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="tel:+61297394837"');
    expect(html).toContain('href="tel:+61410588536"');
    expect(html).toContain("02 97394837");
    expect(html).toContain("0410 588536");
    expect(html).not.toContain("You can discuss the scope of help needed before deciding how to proceed.");
    expect(html).toContain('href="/services"');
    expect(html).toContain('href="/contact"');
    expect(html).toContain("By MS Accountants");
    expect(html).toContain("General information only.");
    expect(html).toContain("Editorial illustration.");
    expect(html).toContain("our-formal-notice-powers");
    expect(html).not.toContain("in-detail/privacy-and-information-gathering");
    expect(html).not.toContain("PiT=20240503000001");
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? "{}");
    expect(graph["@graph"][0]).toMatchObject({
      "@type": "BlogPosting",
      headline: "What should you do if you receive an ATO audit letter?",
      author: { "@type": "Organization", "@id": "https://www.msaccountants.com.au/#organization", name: "MS Accountants" },
      publisher: {
        "@type": "Organization",
        name: "MS Accountants",
        logo: { "@type": "ImageObject", url: "https://www.msaccountants.com.au/ms-accountants-logo.png" },
      },
      datePublished: "2026-10-12",
      dateModified: "2026-12-31",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.msaccountants.com.au/blog/what-to-do-ato-audit-letter",
      },
    });
    expect(graph["@graph"][0]).toHaveProperty("dateModified", "2026-12-31");
    expect(graph["@graph"][0].citation).toHaveLength(4);
    expect(graph["@graph"][1]).toMatchObject({ "@type": "BreadcrumbList" });
    expect(graph["@graph"][1].itemListElement.map(({ name }: { name: string }) => name)).toEqual(["Home", "Blog", "ATO correspondence"]);
    expect(graph["@graph"][0]["@type"]).toBe("BlogPosting");
    const faq = graph["@graph"].find((node: { "@type": string; mainEntity?: { name: string; acceptedAnswer: { text: string } }[] }) => node["@type"] === "FAQPage");
    if (!faq?.mainEntity) throw new Error("FAQ schema missing");
    expect(faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => item.name)).toEqual([
      "Does an ATO letter mean I have done something wrong?",
      "How long do I have to respond?",
      "Can my accountant respond for me?",
      "What should I bring to the first meeting?",
    ]);
    for (const item of faq.mainEntity) {
      expect(html).toContain(item.name);
      expect(html).toContain(item.acceptedAnswer.text);
    }
  });

  it("uses the article canonical, business author and approved release date", () => {
    expect(metadata.alternates?.canonical).toBe("/blog/what-to-do-ato-audit-letter");
    expect(metadata.authors).toEqual([{ name: "MS Accountants" }]);
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      url: "https://www.msaccountants.com.au/blog/what-to-do-ato-audit-letter",
    });
    expect(metadata.openGraph).toHaveProperty("publishedTime", "2026-10-12");
    expect(metadata.openGraph).not.toHaveProperty("modifiedTime");
  });
});
