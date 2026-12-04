import type { NextConfig } from "next";
import { nonCanonicalHostRedirects } from "./src/lib/canonical-host";
import { draftReviewFlag } from "./src/lib/draft-review";

const nextConfig: NextConfig = {
  // Question-keyword previews only. The live site is a preview build, so
  // VERCEL_ENV must not turn this on.
  env: {
    NEXT_PUBLIC_DRAFT_REVIEW: draftReviewFlag(process.env.VERCEL_GIT_COMMIT_REF),
  },
  // Keep proxy Location headers absolute. Next.js otherwise treats a
  // different casing of the same host as one origin and rewrites the
  // redirect to a relative path, which requests that host again.
  skipProxyUrlNormalize: true,
  async redirects() {
    return [
      { source: "/why-us.html", destination: "/about", permanent: true },
      { source: "/our-people.html", destination: "/about", permanent: true },
      { source: "/what-we-do.html", destination: "/services", permanent: true },
      { source: "/how-to-find-us.html", destination: "/contact", permanent: true },
      { source: "/what-our-clients-say.html", destination: "/client-stories", permanent: true },
      ...nonCanonicalHostRedirects,
    ];
  },
};

export default nextConfig;
