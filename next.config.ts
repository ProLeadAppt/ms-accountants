import type { NextConfig } from "next";
import { nonCanonicalHostRedirects } from "./src/lib/canonical-host";

const nextConfig: NextConfig = {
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
