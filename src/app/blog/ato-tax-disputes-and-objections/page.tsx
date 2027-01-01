import { withPageSocial } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { HubArticle } from "../HubArticle";
import { atoDisputesHub, hubGraph } from "../hubs";

export const metadata: Metadata = withPageSocial({
  title: { absolute: atoDisputesHub.documentTitle },
  description: atoDisputesHub.description,
  alternates: { canonical: atoDisputesHub.path },
  authors: [{ name: "MS Accountants" }],
  openGraph: {
    type: "article",
    title: atoDisputesHub.title,
    publishedTime: atoDisputesHub.published,
    description: atoDisputesHub.description,
    url: `${site.url}${atoDisputesHub.path}`,
    siteName: "MS Accountants",
    locale: "en_AU",
    images: [{
      url: atoDisputesHub.image,
      width: 1600,
      height: 900,
      alt: atoDisputesHub.imageAlt,
    }],
  },
}, atoDisputesHub.path);

export default function AtoDisputesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hubGraph(atoDisputesHub)).replace(/</g, "\\u003c"),
        }}
      />
      <HubArticle hub={atoDisputesHub} />
    </>
  );
}
