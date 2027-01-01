/**
 * Ahrefs Web Analytics, production hosts only.
 *
 * Vendor snippet, inserted with these exact attributes:
 * <script src="https://analytics.ahrefs.com/analytics.js" data-key="XmI+6Ohg9JL/G/MOmZ/Yaw" async></script>
 *
 * GA4 is rendered on every host by @next/third-parties. This snippet is
 * separate: the page asks analytics.ahrefs.com only when the hostname is
 * msaccountants.com.au or www.msaccountants.com.au. Preview deployments
 * and localhost leave before a script element is created.
 */
export const AHREFS_ANALYTICS_SRC = "https://analytics.ahrefs.com/analytics.js";
export const AHREFS_DATA_KEY = "XmI+6Ohg9JL/G/MOmZ/Yaw";

export const AHREFS_PRODUCTION_HOSTS = [
  "msaccountants.com.au",
  "www.msaccountants.com.au",
] as const;

export function isAhrefsProductionHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/:\d+$/, "");
  return (AHREFS_PRODUCTION_HOSTS as readonly string[]).includes(host);
}

type ScriptElement = {
  src: string;
  async: boolean;
  setAttribute: (name: string, value: string) => void;
};

type ScriptDocument = {
  querySelector: (selector: string) => unknown;
  createElement: (tag: "script") => ScriptElement;
  head: { appendChild: (node: ScriptElement) => void };
};

/** Insert the vendor snippet. Returns false when the host is not production or the tag is already present. */
export function installAhrefsAnalytics(hostname: string, doc: ScriptDocument): boolean {
  if (!isAhrefsProductionHost(hostname)) return false;
  if (doc.querySelector(`script[src="${AHREFS_ANALYTICS_SRC}"]`)) return false;
  const script = doc.createElement("script");
  script.src = AHREFS_ANALYTICS_SRC;
  script.async = true;
  script.setAttribute("data-key", AHREFS_DATA_KEY);
  doc.head.appendChild(script);
  return true;
}

/** Runs at parse time so the gate does not wait for hydration, and static pages stay static. */
export function ahrefsAnalyticsBootstrap(): string {
  return `(function(){var host=location.hostname.toLowerCase().replace(/:\\d+$/,"");if(host!==${JSON.stringify(AHREFS_PRODUCTION_HOSTS[0])}&&host!==${JSON.stringify(AHREFS_PRODUCTION_HOSTS[1])})return;var src=${JSON.stringify(AHREFS_ANALYTICS_SRC)};if(document.querySelector('script[src="'+src+'"]'))return;var script=document.createElement("script");script.src=src;script.async=true;script.setAttribute("data-key",${JSON.stringify(AHREFS_DATA_KEY)});document.head.appendChild(script);})();`;
}

export function AhrefsAnalytics() {
  return (
    <script
      id="ahrefs-analytics"
      dangerouslySetInnerHTML={{ __html: ahrefsAnalyticsBootstrap() }}
    />
  );
}
