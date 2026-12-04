import { describe, expect, it } from "vitest";
import { homeDocumentTitle, withPageSocial } from "./page-metadata";
import { generateMetadata } from "@/app/services/[slug]/page";
import { metadata as servicesMetadata } from "@/app/services/page";
import { metadata as contactMetadata } from "@/app/contact/page";
import { organizationSchema } from "./schema";

function documentTitle(title: unknown): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title && typeof title.absolute === "string") return title.absolute;
  if (title && typeof title === "object" && "default" in title && typeof title.default === "string") return title.default;
  return "";
}

describe("page sharing metadata", () => {
  it("identifies the firm with its existing genuine logo", () => {
    expect(organizationSchema.logo).toBe("https://www.msaccountants.com.au/ms-accountants-logo.png");
  });
  it("shares the actual service URL and approved copy rather than the homepage", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "tax-advisory-planning" }) });
    expect(metadata.openGraph).toMatchObject({
      url: "https://www.msaccountants.com.au/services/tax-advisory-planning",
      title: "Tax Advisory & Planning · MS Accountants",
      description: "The expensive questions deserve the deepest expertise.",
      images: [{ url: "/share-image", width: 1200, height: 630 }],
    });
    expect(metadata.alternates?.canonical).toBe("/services/tax-advisory-planning");
  });

  it("preserves an absolute blog title and its own illustration", () => {
    const metadata = withPageSocial({
      title: { absolute: "Received an ATO Audit Letter? First Steps | MS Accountants" },
      description: "Approved article description",
      openGraph: { type: "article", publishedTime: "2026-10-12", images: [{ url: "/images/blog/ato-letter.png" }] },
    }, "/blog/what-to-do-ato-audit-letter");
    expect(metadata.openGraph).toMatchObject({ type: "article", publishedTime: "2026-10-12", images: [{ url: "/images/blog/ato-letter.png" }] });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", images: ["/images/blog/ato-letter.png"] });
    expect(metadata.title).toEqual({ absolute: "Received an ATO Audit Letter? First Steps | MS Accountants" });
  });

  it("keeps the homepage's approved social copy and supplies a brand preview", () => {
    const metadata = withPageSocial({ title: { default: "MS Accountants", template: "%s · MS Accountants" }, openGraph: { title: "Approved title", description: "Approved social description" } }, "");
    expect(metadata.openGraph).toMatchObject({ url: "https://www.msaccountants.com.au", title: "Approved title", description: "Approved social description" });
  });
});

describe("about and client stories search snippets", () => {
  it("uses a clearer About title and description without changing the approved social copy", () => {
    const metadata = withPageSocial({
      title: "About Dr Maheswaran Sridaran",
      description: "Approved about social wording",
      alternates: { canonical: "/about" },
    }, "/about");
    expect(metadata.title).toBe("Dr Sridaran, Accountant and Lawyer");
    expect(metadata.description).toBe(
      "Chartered accountant, lawyer and registered tax agent. Dr Maheswaran Sridaran holds a PhD in Australian tax law and leads MS Accountants in North Strathfield.",
    );
    expect(metadata.openGraph?.title).toBe("About Dr Maheswaran Sridaran · MS Accountants");
    expect(metadata.openGraph?.description).toBe("Approved about social wording");
    expect(metadata.alternates?.canonical).toBe("/about");
    expect(metadata.description).not.toMatch(/[—–]/);
    expect(String(metadata.title)).not.toMatch(/[—–]/);
  });

  it("uses a clearer Client Stories title and description without changing the approved social copy", () => {
    const metadata = withPageSocial({
      title: "Client Stories",
      description: "Approved stories social wording",
      alternates: { canonical: "/client-stories" },
    }, "/client-stories");
    expect(metadata.title).toBe("What Clients Say About the Firm");
    expect(metadata.description).toBe(
      "See what clients say about MS Accountants. Attributed references cover long-term advice, ATO reviews, audit, tax compliance and business advice.",
    );
    expect(metadata.openGraph?.title).toBe("Client Stories · MS Accountants");
    expect(metadata.openGraph?.description).toBe("Approved stories social wording");
    expect(metadata.alternates?.canonical).toBe("/client-stories");
    expect(metadata.description).not.toMatch(/[—–]/);
  });
});

describe("search descriptions", () => {
  it("supplies specific, unique 120–160 character search summaries for the audited routes without changing sharing copy", () => {
    const paths = ["", "/services", "/client-stories", "/about", "/contact", "/blog", "/services/tax-disputes-ato", "/services/business-cfo-advisory", "/services/self-managed-super", "/services/tax-compliance-returns", "/services/tax-advisory-planning"];
    const descriptions = paths.map((path) => {
      const metadata = withPageSocial({ title: "Title", description: "Approved social wording" }, path);
      expect(metadata.openGraph?.description).toBe("Approved social wording");
      expect(metadata.twitter?.description).toBe("Approved social wording");
      expect(metadata.description?.length).toBeGreaterThanOrEqual(120);
      expect(metadata.description?.length).toBeLessThanOrEqual(160);
      return metadata.description;
    });
    expect(new Set(descriptions).size).toBe(paths.length);
  });
  it("preserves the description of pages outside the audited set", () => {
    expect(withPageSocial({ description: "Approved existing article" }, "/blog/what-to-do-ato-audit-letter").description).toBe("Approved existing article");
  });
});

describe("search title length", () => {
  it("keeps the homepage title within 60 characters with the firm name and Sydney tax intent", () => {
    expect(homeDocumentTitle.length).toBeLessThanOrEqual(60);
    expect(homeDocumentTitle).toContain("MS Accountants");
    expect(homeDocumentTitle).toMatch(/Sydney/i);
    expect(homeDocumentTitle).toMatch(/tax/i);
    expect(homeDocumentTitle).not.toMatch(/[—–]/);
  });

  it("expands the services and contact titles to the phrases people search for", () => {
    const services = documentTitle(servicesMetadata.title);
    const contact = documentTitle(contactMetadata.title);
    expect(services).toBe("Tax and accounting services in North Strathfield");
    expect(contact).toBe("Contact a tax accountant in North Strathfield");
    for (const title of [services, contact]) {
      expect(title.length).toBeGreaterThanOrEqual(45);
      expect(title.length).toBeLessThanOrEqual(60);
      expect(title).not.toMatch(/[—–]/);
    }
    expect(servicesMetadata.openGraph?.title).toBe("Services · MS Accountants");
    expect(contactMetadata.openGraph?.title).toBe("Contact · MS Accountants");
  });
});

describe("service search intent", () => {
  it("targets capital gains tax advice while preserving the approved social title", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "tax-advisory-planning" }) });
    expect(metadata.title).toBe("Tax Advice & Capital Gains Tax Sydney");
    expect(`${metadata.title} · MS Accountants`.length).toBeLessThanOrEqual(60);
    expect(metadata.description).toBe(
      "Specialist tax advice in Sydney on capital gains tax, transactions, restructures, estate planning and share valuations, modelled before you commit.",
    );
    expect(metadata.openGraph?.title).toBe("Tax Advisory & Planning · MS Accountants");
    expect(metadata.alternates?.canonical).toBe("/services/tax-advisory-planning");
  });
  it("targets ATO audits and tax disputes while preserving the approved social title", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "tax-disputes-ato" }) });
    expect(metadata.title).toBe("ATO Audits & Tax Disputes Sydney");
    expect(`${metadata.title} · MS Accountants`.length).toBeLessThanOrEqual(60);
    expect(metadata.description).toBe(
      "Got an ATO audit letter or want to dispute an assessment? Sydney help with audits, objections, appeals and tax litigation, led by an accountant and lawyer.",
    );
    expect(metadata.openGraph?.title).toBe("Tax Disputes, Investigations & Litigation · MS Accountants");
    expect(metadata.alternates?.canonical).toBe("/services/tax-disputes-ato");
  });
  it("targets SMSF accountant wording rather than investment advice", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "self-managed-super" }) });
    expect(metadata.title).toBe("SMSF Accountant Sydney: Compliance");
    expect(`${metadata.title} · MS Accountants`.length).toBeLessThanOrEqual(60);
    expect(metadata.description).toBe(
      "What does an SMSF accountant do? MS Accountants in Sydney helps self-managed super funds with contributions, pensions, records, compliance and lodgements.",
    );
    expect(metadata.description).not.toMatch(/investment/i);
    expect(metadata.openGraph?.title).toBe("Self-Managed Superannuation · MS Accountants");
    expect(metadata.alternates?.canonical).toBe("/services/self-managed-super");
  });
});
