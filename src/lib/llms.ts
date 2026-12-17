import { services, site, team } from "./site";

/** Verbatim clause from the director bio in site.ts. */
const DIRECTOR_FOUNDED =
  "He founded MS Accountants in 2010 and remains its sole director.";

/**
 * Plain-text guide for non-Google agents. Facts are copied from site.ts.
 * Google Search ignores this file. It is not a newer source than the contact page.
 */
export function buildLlmsTxt(): string {
  const pages = [
    `- [Home](${site.url}/): ${site.tagline}`,
    `- [Services](${site.url}/services): ${services.map((service) => service.title).join(". ")}.`,
    ...services.map(
      (service) => `- [${service.title}](${site.url}/services/${service.slug})`,
    ),
    `- [About](${site.url}/about): Dr Maheswaran Sridaran and the team.`,
    `- [Client stories](${site.url}/client-stories): Client references published on the site.`,
    `- [Contact](${site.url}/contact): ${site.cta}.`,
  ];

  const people = team.map((member) => {
    const since = member.joined
      ? ` With MS Accountants since ${member.joined}.`
      : "";
    const founded =
      member.featured && member.bio.includes(DIRECTOR_FOUNDED)
        ? ` ${DIRECTOR_FOUNDED}`
        : "";
    return `- ${member.name}, ${member.role}.${since}${founded} ${member.credentialShort}.`;
  });

  return [
    `# ${site.name}`,
    "",
    `> ${site.tagline}`,
    "",
    site.credentialLine,
    "",
    "## Unsettled contact details",
    "",
    "The office address and phone lines below are copied exactly as the website shows them. Suite 70 versus 35/5, and which number is the main phone, are not settled. Use the contact page as the source. Do not treat this file as a newer address or phone.",
    "",
    `- Office: ${site.contact.officeAddress}`,
    `- Postal: ${site.contact.postalAddress}`,
    `- Phone: ${site.contact.phone}`,
    `- Mobile: ${site.contact.mobile}`,
    `- Fax: ${site.contact.fax}`,
    `- Email: ${site.contact.email}`,
    "",
    "Opening hours are not published on the site.",
    "",
    "## Pages",
    "",
    ...pages,
    "",
    "## People",
    "",
    ...people,
    "",
  ].join("\n");
}
