import { withPageSocial } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { HubArticle } from "../HubArticle";
import { hubGraph, smsfHub } from "../hubs";

export const metadata: Metadata = withPageSocial({
  title: { absolute: smsfHub.documentTitle },
  description: smsfHub.description,
  alternates: { canonical: smsfHub.path },
  authors: [{ name: "MS Accountants" }],
  openGraph: {
    type: "article",
    title: smsfHub.title,
    publishedTime: smsfHub.published,
    description: smsfHub.description,
    url: `${site.url}${smsfHub.path}`,
    siteName: "MS Accountants",
    locale: "en_AU",
    images: [{
      url: smsfHub.image,
      width: 1600,
      height: 900,
      alt: smsfHub.imageAlt,
    }],
  },
}, smsfHub.path);

export default function SmsfHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hubGraph(smsfHub)).replace(/</g, "\\u003c"),
        }}
      />
      <HubArticle hub={smsfHub} />
    </>
  );
}
