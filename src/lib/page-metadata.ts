import type { Metadata } from "next";
import { site } from "./site";

// Search snippets are separate from approved page and social copy. The
// summaries are grounded in the existing visible services and credentials;
// no changes to testimonials, approved claims, canonicals or routing.
/** Homepage document title. Kept under 60 characters. */
export const homeDocumentTitle = "MS Accountants · Sydney tax specialists";

type SearchTitle = string | { readonly absolute: string };

const searchTitles: Readonly<Record<string, SearchTitle>> = {
  "/about": "Dr Sridaran, Accountant and Lawyer",
  "/client-stories": "What Clients Say About the Firm",
  "/services": { absolute: "Tax and accounting services in North Strathfield" },
  "/contact": { absolute: "Contact a tax accountant in North Strathfield" },
  "/services/tax-disputes-ato": "ATO Audits & Tax Disputes Sydney",
  "/services/tax-advisory-planning": "Tax Advice & Capital Gains Tax Sydney",
  "/services/self-managed-super": "SMSF Accountant Sydney: Compliance",
};

const searchDescriptions: Readonly<Record<string, string>> = {
  "": "Sydney tax and accounting firm led by Dr Maheswaran Sridaran, a chartered accountant and lawyer with a doctorate in Australian tax law.",
  "/services": "Explore tax planning, tax disputes, compliance, CFO advisory and SMSF compliance at MS Accountants, a boutique Sydney tax and accounting firm.",
  "/client-stories": "See what clients say about MS Accountants. Attributed references cover long-term advice, ATO reviews, audit, tax compliance and business advice.",
  "/about": "Chartered accountant, lawyer and registered tax agent. Dr Maheswaran Sridaran holds a PhD in Australian tax law and leads MS Accountants in North Strathfield.",
  "/contact": "Speak with Dr Sridaran at MS Accountants in Sydney about your tax or accounting matter. Find our phone, email and North Strathfield office details.",
  "/blog": "Read practical tax guides from MS Accountants in Sydney, including what to check when you receive ATO correspondence and how to gather records.",
  "/services/tax-disputes-ato": "Got an ATO audit letter or want to dispute an assessment? Sydney help with audits, objections, appeals and tax litigation, led by an accountant and lawyer.",
  "/services/business-cfo-advisory": "Explore outsourced CFO support, due diligence, financial forecasts and loan finance support for corporate clients at MS Accountants in Sydney.",
  "/services/self-managed-super": "What does an SMSF accountant do? MS Accountants in Sydney helps self-managed super funds with contributions, pensions, records, compliance and lodgements.",
  "/services/tax-compliance-returns": "MS Accountants in Sydney assists with income tax returns, BAS, GST, FBT, payroll tax and other compliance obligations, with senior review.",
  "/services/tax-advisory-planning": "Specialist tax advice in Sydney on capital gains tax, transactions, restructures, estate planning and share valuations, modelled before you commit."
};

export const shareImage = {
  url: "/share-image",
  width: 1200,
  height: 630,
  alt: "MS Accountants — a boutique Sydney tax and accounting firm",
};

/** Keep approved page copy while giving each page its own sharing identity. */
export function withPageSocial(metadata: Metadata, path: string): Metadata {
  const rawTitle = typeof metadata.title === "string"
    ? metadata.title
    : metadata.title && "absolute" in metadata.title ? metadata.title.absolute
    : metadata.title && "default" in metadata.title ? metadata.title.default
    : site.name;
  const title = rawTitle.includes(site.name) ? rawTitle : `${rawTitle} · ${site.name}`;
  const images = metadata.openGraph?.images ?? [shareImage];
  const imageList = Array.isArray(images) ? images : [images];
  const imageUrls = imageList.map((image) => typeof image === "string" || image instanceof URL ? image : image.url);
  return {
    ...metadata,
    title: searchTitles[path] ?? metadata.title,
    description: searchDescriptions[path] ?? metadata.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_AU",
      ...metadata.openGraph,
      title: metadata.openGraph?.title ?? title,
      description: metadata.openGraph?.description ?? metadata.description ?? undefined,
      url: `${site.url}${path}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.openGraph?.title ?? title,
      description: metadata.openGraph?.description ?? metadata.description ?? undefined,
      images: imageUrls,
      ...metadata.twitter,
    },
  };
}
