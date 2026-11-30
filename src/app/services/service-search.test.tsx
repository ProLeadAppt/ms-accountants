import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import AboutPage from "@/app/about/page";
import ServicePage from "@/app/services/[slug]/page";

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
});
