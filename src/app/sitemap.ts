import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

/**
 * lastModified dates are the last significant content or structured-data
 * change for that URL, taken from git history. They are not build timestamps.
 *
 * 2026-12-20: Wave 3 added ATO disputes and SMSF answer hubs, and Wave 2
 * added homepage and services FAQs plus matching FAQPage markup.
 * 2026-12-14: local SEO and AI-answer drafts (#30) changed home, about,
 * services, contact, the five service pages, and both blog URLs.
 * 2026-12-04: the approved Rachel Jane Harvey reference updated client stories.
 * 2026-12-20: the approved Iynkaran Maheswaran and Leo Carr references updated client stories.
 * 2026-12-25: Home and About gained direct links to the three published tax and SMSF guides.
 * 2026-12-31: approved client wording updated the three published tax and SMSF guides.
 */
const LAST_MODIFIED = {
  home: "2026-12-25",
  about: "2026-12-25",
  services: "2026-12-20",
  clientStories: "2026-12-20",
  contact: "2026-12-14",
  service: "2026-12-14",
  blog: "2026-12-31",
  article: "2026-12-31",
  hub: "2026-12-31",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", lastModified: LAST_MODIFIED.home, priority: 1 },
    { path: "/about", lastModified: LAST_MODIFIED.about, priority: 0.8 },
    { path: "/services", lastModified: LAST_MODIFIED.services, priority: 0.8 },
    { path: "/client-stories", lastModified: LAST_MODIFIED.clientStories, priority: 0.8 },
    { path: "/contact", lastModified: LAST_MODIFIED.contact, priority: 0.8 },
  ].map(({ path, lastModified, priority }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: LAST_MODIFIED.service,
    changeFrequency: "monthly" as const,
    priority: s.flagship ? 0.9 : 0.7,
  }));

  const blogRoutes = [
    { path: "/blog", lastModified: LAST_MODIFIED.blog },
    { path: "/blog/what-to-do-ato-audit-letter", lastModified: LAST_MODIFIED.article },
    { path: "/blog/ato-tax-disputes-and-objections", lastModified: LAST_MODIFIED.hub },
    { path: "/blog/smsf-setup-compliance-and-audit", lastModified: LAST_MODIFIED.hub },
  ].map(({ path, lastModified }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...serviceRoutes, ...blogRoutes];
}
