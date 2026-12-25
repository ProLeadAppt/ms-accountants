import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { firmAnswer, homeFaqs, servicesFaqs, site, team } from "./site";
import { faqPageGraph, organizationSchema } from "./schema";
import { FirmAnswer } from "@/components/sections/FirmAnswer";
import ContactPage from "@/app/contact/page";
import HomePage from "@/app/page";
import ServicesPage from "@/app/services/page";

const banned = /\b(best|leading|number one|number 1|#1|guarantee)\b/i;
const longDash = /[\u2014\u2013]/;

describe("local facts and llms.txt", () => {
  it("keeps the settled main phone, second mobile and Suite 70 address", () => {
    expect(site.contact.phone).toBe("02 9739 4837");
    expect(site.contact.mobile).toBe("0410 588 536");
    expect(site.contact.officeAddress).toBe("Suite 70, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137");
    expect(organizationSchema.telephone).toBe(site.contact.phoneE164);
    expect(organizationSchema.contactPoint.map((point) => point.telephone)).toEqual([
      site.contact.phoneE164,
      site.contact.mobileE164,
    ]);
    expect(JSON.stringify(organizationSchema)).not.toContain("openingHours");
  });

  it("renders the answer-first facts without a new claim or a long dash", () => {
    const html = renderToStaticMarkup(<FirmAnswer />);
    const text = html.replace(/<[^>]+>/g, "");
    expect(text).toBe(firmAnswer);
    expect(text).not.toMatch(banned);
    expect(text).not.toMatch(longDash);
    expect(html).toContain(`href="${site.contact.phoneHref}"`);
    expect(html).toContain(`href="${site.contact.mobileHref}"`);
  });

  it("publishes llms.txt from facts already on the site", () => {
    const file = readFileSync(resolve(process.cwd(), "public/llms.txt"), "utf8");
    expect(file).toContain(site.contact.officeAddress);
    expect(file).toContain(site.contact.postalAddress);
    expect(file).toContain(site.contact.phone);
    expect(file).toContain(site.contact.mobile);
    expect(file).toContain(site.contact.fax);
    expect(file).toContain(site.contact.email);
    expect(file).toContain("main phone number is 02 9739 4837");
    expect(file).toContain("second way to call");
    for (const member of team) {
      expect(file).toContain(member.name);
      expect(file).toContain(member.role);
    }
    expect(file).not.toMatch(banned);
    expect(file).not.toMatch(longDash);
    expect(file).not.toMatch(/opening hours|Monday|10am|sameAs/i);
    expect(file).not.toContain("35/5");
    expect(file).toContain("https://www.msaccountants.com.au/llms-full.txt");
  });

  it("publishes llms-full.txt with entity, service and contact coverage", () => {
    const file = readFileSync(resolve(process.cwd(), "public/llms-full.txt"), "utf8");
    expect(file).toContain("# MS Accountants");
    expect(file).toContain("## Entity");
    expect(file).toContain("## Principal");
    expect(file).toContain("## Contact");
    expect(file).toContain("## Services");
    expect(file).toContain(site.contact.officeAddress);
    expect(file).toContain(site.contact.phone);
    expect(file).toContain(site.contact.mobile);
    expect(file).toContain(site.contact.email);
    expect(file).toContain("https://www.msaccountants.com.au/services/tax-advisory-planning");
    expect(file).toContain("https://www.msaccountants.com.au/services/self-managed-super");
    expect(file).toContain("https://www.msaccountants.com.au/blog/ato-tax-disputes-and-objections");
    expect(file).toContain("https://www.msaccountants.com.au/blog/smsf-setup-compliance-and-audit");
    expect(file).not.toMatch(banned);
    expect(file).not.toMatch(longDash);
    expect(file).not.toMatch(/opening hours|Monday|10am|sameAs/i);
    expect(file).not.toContain("35/5");
    expect(file).not.toContain("0485 014 841");
    expect(file).not.toMatch(/google\.[^/\s]+\/maps|g\.page\/|business\.google\./i);
  });

  it("puts a Suite 70 map on the contact page and does not add hours", () => {
    const html = renderToStaticMarkup(<ContactPage />);
    expect(html).toContain("maps.google.com/maps?q=");
    expect(html).toContain(encodeURIComponent(site.contact.officeAddress));
    expect(html).toContain('loading="lazy"');
    expect(html).toContain("Mobile (second contact)");
    expect(html).toContain(site.contact.phone);
    expect(html).not.toMatch(/openingHours|Monday to Friday|10am/i);
  });
});

describe("homepage and services FAQs", () => {
  it("shows homepage questions and matching FAQPage schema from published facts", () => {
    const html = renderToStaticMarkup(<HomePage />);
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<wbr\/>/g, "");
    expect(visible).toContain("What should you know about MS Accountants?");
    expect(visible).toContain("What services does");
    expect(visible).toContain("How does an engagement");
    for (const faq of homeFaqs) {
      expect(visible).toContain(faq.question);
      expect(visible).toContain(faq.answer);
    }
    const graph = faqPageGraph("", homeFaqs);
    expect(graph["@graph"][0]?.mainEntity.map((item) => item.name)).toEqual(
      homeFaqs.map((item) => item.question),
    );
    expect(html).toContain('"@type":"FAQPage"');
    expect(JSON.stringify(homeFaqs)).not.toMatch(longDash);
    expect(html).not.toContain("0485 014 841");
    expect(JSON.stringify(organizationSchema)).not.toContain("geo");
    expect(JSON.stringify(organizationSchema)).not.toContain("openingHours");
  });

  it("shows services questions and matching FAQPage schema from published services", () => {
    const html = renderToStaticMarkup(<ServicesPage />);
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
    expect(visible).toContain("What services does MS Accountants offer?");
    expect(visible).toContain("Which questions come up about these services?");
    for (const faq of servicesFaqs) {
      expect(visible).toContain(faq.question);
      expect(visible).toContain(faq.answer);
    }
    expect(html).toContain('"@type":"FAQPage"');
    expect(JSON.stringify(servicesFaqs)).not.toMatch(longDash);
    expect(html).not.toContain("0485 014 841");
  });
});

describe("header call button", () => {
  it("uses the main phone and keeps the mobile as a labelled second contact", () => {
    const source = readFileSync(resolve(process.cwd(), "src/components/layout/Header.tsx"), "utf8");
    expect(source).toContain("Call {site.contact.phone}");
    expect(source).toContain("href={site.contact.phoneHref}");
    expect(source).not.toContain("Call {site.contact.mobile}");
    expect(source).toContain("Mobile {site.contact.mobile}");
    expect(source).toContain("href={site.contact.mobileHref}");
  });
});
