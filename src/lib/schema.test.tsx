import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { services, site } from "./site";
import {
  MACQUARIE_ID,
  ORGANIZATION_ID,
  UNSW_ID,
  cleanSameAs,
  organizationSchema,
  principalSchema,
  rootGraph,
  serviceGraph,
  servicesIndexGraph,
} from "./schema";
import ServicePage from "@/app/services/[slug]/page";
import ServicesPage from "@/app/services/page";

const GBP_OR_MAPS =
  /(?:google\.[^/\s]+\/maps|maps\.google\.|maps\.app\.goo\.gl|g\.page\/|business\.google\.|search\.google\.com\/local)/i;

function collectSameAs(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    for (const item of value) collectSameAs(item, found);
    return found;
  }
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if ("sameAs" in record) {
      const sameAs = record.sameAs;
      if (typeof sameAs === "string") found.push(sameAs);
      if (Array.isArray(sameAs)) {
        for (const item of sameAs) if (typeof item === "string") found.push(item);
      }
    }
    for (const nested of Object.values(record)) collectSameAs(nested, found);
  }
  return found;
}

describe("sameAs cleaning", () => {
  it("deduplicates https identity URLs and drops GBP or Maps listings", () => {
    expect(
      cleanSameAs([
        "https://en.wikipedia.org/wiki/Macquarie_University",
        "https://en.wikipedia.org/wiki/Macquarie_University/",
        "https://www.google.com/maps/place/MS+Accountants",
        "https://maps.app.goo.gl/example",
        "https://g.page/ms-accountants",
        "http://example.com/insecure",
        "not-a-url",
      ]),
    ).toEqual(["https://en.wikipedia.org/wiki/Macquarie_University"]);
  });

  it("keeps university sameAs unique and leaves GBP off the firm and principal", () => {
    const sameAs = collectSameAs(rootGraph);
    expect(sameAs).toEqual([
      "https://en.wikipedia.org/wiki/Macquarie_University",
      "https://en.wikipedia.org/wiki/University_of_New_South_Wales",
    ]);
    expect(sameAs.every((url) => url.startsWith("https://"))).toBe(true);
    expect(sameAs.some((url) => GBP_OR_MAPS.test(url))).toBe(false);
    expect(JSON.stringify(rootGraph)).not.toMatch(GBP_OR_MAPS);
    expect(organizationSchema).not.toHaveProperty("sameAs");
    expect(principalSchema).not.toHaveProperty("sameAs");
    expect(principalSchema.alumniOf).toEqual([{ "@id": MACQUARIE_ID }, { "@id": UNSW_ID }]);
  });
});

describe("service page schema", () => {
  it("emits Service and BreadcrumbList markup from facts already on each service page", async () => {
    for (const service of services) {
      const graph = serviceGraph(service);
      const serviceNode = graph["@graph"].find((node) => node["@type"] === "Service");
      const crumbs = graph["@graph"].find((node) => node["@type"] === "BreadcrumbList");
      expect(serviceNode).toMatchObject({
        "@type": "Service",
        name: service.title,
        description: service.tagline,
        url: `${site.url}/services/${service.slug}`,
        serviceType: service.navTitle,
        provider: { "@id": ORGANIZATION_ID },
      });
      if (service.image) {
        expect(serviceNode).toMatchObject({ image: `${site.url}${service.image}` });
      }
      expect(crumbs).toMatchObject({
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: `${site.url}/services/${service.slug}` },
        ],
      });

      const html = renderToStaticMarkup(
        await ServicePage({ params: Promise.resolve({ slug: service.slug }) }),
      );
      expect(html).toContain(service.title);
      expect(html).toContain('"@type":"Service"');
      expect(html).toContain('"@type":"BreadcrumbList"');
      expect(html).not.toMatch(GBP_OR_MAPS);
    }
  });

  it("emits BreadcrumbList and Service items on the services index", () => {
    const graph = servicesIndexGraph();
    expect(graph["@graph"][0]).toMatchObject({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      ],
    });
    const list = graph["@graph"][1];
    expect(list["@type"]).toBe("ItemList");
    if (list["@type"] !== "ItemList") throw new Error("ItemList missing");
    expect(
      list.itemListElement.map((item) => (typeof item.item === "string" ? item.item : item.item.name)),
    ).toEqual(services.map((service) => service.title));

    const html = renderToStaticMarkup(<ServicesPage />);
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).not.toMatch(GBP_OR_MAPS);
  });
});
