/**
 * schema.org entity graph for MS Accountants.
 *
 * Everything here is derived from `src/lib/site.ts`, which is the source of
 * truth per the build spec. Nothing in this file may state a fact that is not
 * already recorded there.
 *
 * Deliberately absent, because the facts are not confirmed:
 *   - `geo` coordinates
 *   - `openingHoursSpecification`
 *   - `priceRange`
 *   - `aggregateRating` / `review`
 *   - `foundingDate`
 * Add each only once the real value is supplied. Inventing any of them on a
 * YMYL financial site is worse than omitting it: Google's Search Quality
 * Rater Guidelines weight Trust highest of the four E-E-A-T factors, and a
 * contradicted fact is a trust defect, not a missing-data one.
 *
 * The graph is @id-linked so pages can reference the firm and the principal
 * without restating them:
 *   {url}#organization  the firm (AccountingService)
 *   {url}#website       the site
 *   {url}#sridaran      the principal (Person)
 */
import { site, services, type Service, type ServiceFaq } from "./site";
import type { ClientStory } from "./testimonials";

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const PRINCIPAL_ID = `${site.url}/#sridaran`;
export const MACQUARIE_ID = `${site.url}/#macquarie-university`;
export const UNSW_ID = `${site.url}/#unsw-sydney`;

const GBP_SAME_AS =
  /(?:google\.[^/\s]+\/maps|maps\.google\.|maps\.app\.goo\.gl|g\.page\/|business\.google\.|search\.google\.com\/local)/i;

/**
 * Keep https identity URLs only, drop duplicates, and keep any Google
 * Business Profile or Maps listing off the graph until that listing is claimed.
 */
export function cleanSameAs(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const value of values) {
    const trimmed = value.trim();
    if (!/^https:\/\//i.test(trimmed) || GBP_SAME_AS.test(trimmed)) continue;
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
    } catch {
      continue;
    }
    const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
    const path = parsed.pathname.replace(/\/+$/, "");
    const key = `${host}${path}${parsed.search}`.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cleaned.push(`${parsed.protocol}//${parsed.host}${path}${parsed.search}`);
  }
  return cleaned;
}

function sameAsField(values: readonly string[]) {
  const cleaned = cleanSameAs(values);
  if (cleaned.length === 0) return {};
  if (cleaned.length === 1) return { sameAs: cleaned[0] };
  return { sameAs: cleaned };
}

const MACQUARIE = {
  "@type": "EducationalOrganization",
  "@id": MACQUARIE_ID,
  name: "Macquarie University",
  ...sameAsField(["https://en.wikipedia.org/wiki/Macquarie_University"]),
} as const;

const UNSW = {
  "@type": "EducationalOrganization",
  "@id": UNSW_ID,
  name: "UNSW Sydney",
  ...sameAsField(["https://en.wikipedia.org/wiki/University_of_New_South_Wales"]),
} as const;

/** Verified firm profiles only. Empty until a claimed listing or official profile is confirmed. */
const ORGANIZATION_SAME_AS = cleanSameAs([]);

/** Verified principal profiles only. Empty until an official profile URL is confirmed. */
const PRINCIPAL_SAME_AS = cleanSameAs([]);

const postalAddress = {
  "@type": "PostalAddress",
  ...site.contact.officeAddressParts,
} as const;

/**
 * The principal. On a YMYL financial site this is the single strongest
 * E-E-A-T signal available, so the credentials are modelled explicitly as
 * EducationalOccupationalCredential rather than left as prose.
 */
export const principalSchema = {
  "@type": "Person",
  "@id": PRINCIPAL_ID,
  name: "Dr Maheswaran Sridaran",
  jobTitle: "Principal",
  url: `${site.url}/about`,
  email: site.contact.email,
  telephone: site.contact.phoneE164,
  worksFor: { "@id": ORGANIZATION_ID },
  alumniOf: [{ "@id": MACQUARIE_ID }, { "@id": UNSW_ID }],
  ...sameAsField(PRINCIPAL_SAME_AS),
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "PhD in Australian tax law",
      educationalLevel: "Doctorate",
      recognizedBy: { "@id": MACQUARIE_ID },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "Bachelor of Laws (LLB)",
      recognizedBy: { "@id": MACQUARIE_ID },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "Master of Taxation",
      recognizedBy: { "@id": UNSW_ID },
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "professional certification",
      name: "Chartered Accountant",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "professional licence",
      name: "Registered Tax Agent",
    },
  ],
  knowsAbout: [
    "Australian tax law",
    "Capital gains tax",
    "Tax planning",
    "Tax disputes",
    "Tax litigation",
    "ATO audits and investigations",
    "Business and CFO advisory",
    "Self-managed superannuation",
  ],
} as const;

/** The firm. AccountingService is a LocalBusiness subtype, so the NAP
 *  properties below are what feeds map-pack and citation matching. */
export const organizationSchema = {
  "@type": "AccountingService",
  "@id": ORGANIZATION_ID,
  name: site.name,
  logo: `${site.url}/ms-accountants-logo.png`,
  description:
    "Boutique Sydney tax and accounting firm led by Dr Maheswaran Sridaran, a chartered accountant and lawyer with a PhD in Australian tax law.",
  url: site.url,
  address: postalAddress,
  telephone: site.contact.phoneE164,
  faxNumber: site.contact.fax,
  email: site.contact.email,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Sydney, New South Wales, Australia",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.contact.phoneE164,
      email: site.contact.email,
      areaServed: "AU",
      availableLanguage: "en-AU",
    },
    {
      "@type": "ContactPoint",
      contactType: "mobile",
      telephone: site.contact.mobileE164,
      areaServed: "AU",
      availableLanguage: "en-AU",
    },
  ],
  founder: { "@id": PRINCIPAL_ID },
  employee: { "@id": PRINCIPAL_ID },
  ...sameAsField(ORGANIZATION_SAME_AS),
  knowsAbout: principalSchema.knowsAbout,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tax and accounting services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `${site.url}/services/${s.slug}`,
      },
    })),
  },
} as const;

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: site.url,
  name: site.name,
  inLanguage: "en-AU",
  publisher: { "@id": ORGANIZATION_ID },
} as const;

/** Emitted once, in the root layout. Every other page references it by @id. */
export const rootGraph = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema, principalSchema, MACQUARIE, UNSW],
};

/**
 * Question and answer text already rendered on the service page, in the
 * same order: the answer block, then topic headings, then the FAQ list.
 * FAQPage schema is built only from this list.
 */
export function visibleServiceFaqs(service: Service): { question: string; answer: string }[] {
  const items: { question: string; answer: string }[] = [];
  if (service.answer) {
    items.push({ question: service.answer.question, answer: service.answer.body });
  }
  for (const topic of service.topics ?? []) {
    items.push({ question: topic.heading, answer: topic.paragraphs.join(" ") });
  }
  for (const faq of service.faqs ?? []) {
    items.push({ question: faq.question, answer: faq.answer });
  }
  return items;
}

/**
 * Per-service graph: the Service itself plus its place in the hierarchy.
 * FAQPage is added only when the page shows those questions, and the text
 * is copied from the same fields the page renders.
 */
export function serviceGraph(service: Service) {
  const url = `${site.url}/services/${service.slug}`;
  const faqs = visibleServiceFaqs(service);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.tagline,
        url,
        serviceType: service.navTitle,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: organizationSchema.areaServed,
        ...(service.image ? { image: `${site.url}${service.image}` } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${site.url}/services`,
          },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage" as const,
              "@id": `${url}#faq`,
              mainEntity: faqs.map((item) => ({
                "@type": "Question" as const,
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer" as const,
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}

/**
 * FAQPage markup copied from the questions already rendered on the page.
 * The homepage uses the site origin. Other pages use their canonical path.
 */
export function faqPageGraph(path: "" | "/services", faqs: readonly ServiceFaq[]) {
  const url = path === "" ? site.url : `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage" as const,
        "@id": `${url}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question" as const,
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer" as const,
            text: item.answer,
          },
        })),
      },
    ],
  };
}

/** Services index: hierarchy plus the five Service entities already listed on the page. */
export function servicesIndexGraph() {
  const url = `${site.url}/services`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: url },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        numberOfItems: services.length,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${site.url}/services/${service.slug}#service`,
            name: service.title,
            url: `${site.url}/services/${service.slug}`,
            provider: { "@id": ORGANIZATION_ID },
          },
        })),
      },
    ],
  };
}

/**
 * The one published guide. BlogPosting is the Article type for this post,
 * so a second Article entity is not added. The author is the firm, matching
 * the visible byline. dateModified is included only when a real modification
 * date is supplied.
 */
export function blogPostingGraph(article: {
  headline: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  description: string;
  imagePath: string;
  citations?: readonly string[];
}) {
  const pageUrl = `${site.url}${article.path}`;
  return {
    "@type": "BlogPosting" as const,
    "@id": `${pageUrl}#article`,
    headline: article.headline,
    description: article.description,
    mainEntityOfPage: {
      "@type": "WebPage" as const,
      "@id": pageUrl,
    },
    author: {
      "@type": "Organization" as const,
      "@id": ORGANIZATION_ID,
      name: site.name,
    },
    publisher: {
      "@type": "Organization" as const,
      "@id": ORGANIZATION_ID,
      name: site.name,
      logo: {
        "@type": "ImageObject" as const,
        url: organizationSchema.logo,
      },
    },
    datePublished: article.datePublished,
    ...(article.dateModified ? { dateModified: article.dateModified } : {}),
    image: article.imagePath.startsWith("http")
      ? article.imagePath
      : `${site.url}${article.imagePath}`,
    inLanguage: "en-AU",
    ...(article.citations ? { citation: [...article.citations] } : {}),
  };
}

/**
 * First-party publication of client-authored references. Each item is a
 * Quotation, not a Review. These are attributed words, and the site does
 * not infer or aggregate ratings from them. Do not add reviewRating,
 * aggregateRating, or star markup.
 */
export function clientStoriesGraph(stories: ClientStory[]) {
  const url = `${site.url}/client-stories`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: "Client Stories",
        description:
          "Attributed client references describing long-term accounting relationships, complex tax matters, ATO reviews, audit, compliance, and business advisory work.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": `${url}#references` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#references`,
        numberOfItems: stories.length,
        itemListElement: stories.map((story, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Quotation",
            name: `Client reference from ${story.name}`,
            text: story.fullQuote,
            creator: { "@type": "Person", name: story.name },
            about: { "@id": ORGANIZATION_ID },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Client Stories", item: url },
        ],
      },
    ],
  };
}
