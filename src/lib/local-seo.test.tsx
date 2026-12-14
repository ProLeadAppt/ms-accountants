import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { firmAnswer, site, team } from "./site";
import { organizationSchema } from "./schema";
import { FirmAnswer } from "@/components/sections/FirmAnswer";
import ContactPage from "@/app/contact/page";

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
