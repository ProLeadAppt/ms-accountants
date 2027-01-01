import { describe, expect, it } from "vitest";
import vm from "node:vm";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AHREFS_ANALYTICS_SRC,
  AHREFS_DATA_KEY,
  AhrefsAnalytics,
  ahrefsAnalyticsBootstrap,
  installAhrefsAnalytics,
  isAhrefsProductionHost,
} from "./AhrefsAnalytics";

const VENDOR_SNIPPET =
  '<script src="https://analytics.ahrefs.com/analytics.js" data-key="XmI+6Ohg9JL/G/MOmZ/Yaw" async></script>';

type Installed = { src: string; async: boolean; dataKey: string };

function fields(scripts: Installed[]) {
  return scripts.map(({ src, async, dataKey }) => ({ src, async, dataKey }));
}

function install(hostname: string, existing: Installed[] = []): Installed[] {
  const scripts = [...existing];
  const doc = {
    querySelector(selector: string) {
      const src = /script\[src="([^"]+)"\]/.exec(selector)?.[1];
      return scripts.find((script) => script.src === src) ?? null;
    },
    createElement() {
      return {
        src: "",
        async: false,
        dataKey: "",
        setAttribute(name: string, value: string) {
          if (name === "data-key") this.dataKey = value;
        },
      };
    },
    head: {
      appendChild(node: { src: string; async: boolean; dataKey?: string }) {
        scripts.push({
          src: node.src,
          async: node.async,
          dataKey: node.dataKey ?? "",
        });
      },
    },
  };
  installAhrefsAnalytics(hostname, doc);
  return scripts;
}

function runBootstrap(hostname: string): Installed[] {
  const scripts: Installed[] = [];
  const document = {
    querySelector(selector: string) {
      const src = /script\[src="([^"]+)"\]/.exec(selector)?.[1];
      return scripts.find((script) => script.src === src) ?? null;
    },
    createElement() {
      return {
        src: "",
        async: false,
        dataKey: "",
        setAttribute(name: string, value: string) {
          if (name === "data-key") this.dataKey = value;
        },
      };
    },
    head: {
      appendChild(node: { src: string; async: boolean; dataKey?: string }) {
        scripts.push({
          src: node.src,
          async: node.async,
          dataKey: node.dataKey ?? "",
        });
      },
    },
  };
  vm.runInNewContext(ahrefsAnalyticsBootstrap(), {
    location: { hostname },
    document,
  });
  return scripts;
}

describe("Ahrefs Web Analytics", () => {
  it("keeps the vendor snippet values verbatim", () => {
    expect(AHREFS_ANALYTICS_SRC).toBe("https://analytics.ahrefs.com/analytics.js");
    expect(AHREFS_DATA_KEY).toBe("XmI+6Ohg9JL/G/MOmZ/Yaw");
    expect(VENDOR_SNIPPET).toContain(`src="${AHREFS_ANALYTICS_SRC}"`);
    expect(VENDOR_SNIPPET).toContain(`data-key="${AHREFS_DATA_KEY}"`);
    expect(VENDOR_SNIPPET).toContain(" async");
  });

  it("allows only the two production hosts", () => {
    expect(isAhrefsProductionHost("www.msaccountants.com.au")).toBe(true);
    expect(isAhrefsProductionHost("msaccountants.com.au")).toBe(true);
    expect(isAhrefsProductionHost("WWW.MSACCOUNTANTS.COM.AU")).toBe(true);
    expect(isAhrefsProductionHost("msaccountants.com.au:443")).toBe(true);

    for (const host of [
      "localhost",
      "localhost:3000",
      "127.0.0.1",
      "ms-accountants.vercel.app",
      "ms-accountants-git-cursor-seo-game-plan-5dfa1b-munyal-projects.vercel.app",
      "preview.msaccountants.com.au",
      "www.msaccountants.com.au.evil.com",
      "",
    ]) {
      expect(isAhrefsProductionHost(host)).toBe(false);
    }
  });

  it("inserts the verbatim script on production hosts and nowhere else", () => {
    for (const host of ["www.msaccountants.com.au", "msaccountants.com.au"]) {
      expect(fields(install(host))).toEqual([
        {
          src: "https://analytics.ahrefs.com/analytics.js",
          async: true,
          dataKey: "XmI+6Ohg9JL/G/MOmZ/Yaw",
        },
      ]);
    }

    expect(install("localhost")).toEqual([]);
    expect(install("ms-accountants-git-preview.vercel.app")).toEqual([]);
    expect(
      install("www.msaccountants.com.au", [
        {
          src: "https://analytics.ahrefs.com/analytics.js",
          async: true,
          dataKey: "XmI+6Ohg9JL/G/MOmZ/Yaw",
        },
      ]),
    ).toHaveLength(1);
  });

  it("ships a parse-time gate that does not emit a live script tag in the HTML", () => {
    const html = renderToStaticMarkup(<AhrefsAnalytics />);
    expect(html).toContain('id="ahrefs-analytics"');
    expect(html).not.toContain('<script src="https://analytics.ahrefs.com/analytics.js"');
    expect(html).toContain("https://analytics.ahrefs.com/analytics.js");
    expect(html).toContain("XmI+6Ohg9JL/G/MOmZ/Yaw");
    expect(fields(runBootstrap("www.msaccountants.com.au"))).toEqual([
      {
        src: "https://analytics.ahrefs.com/analytics.js",
        async: true,
        dataKey: "XmI+6Ohg9JL/G/MOmZ/Yaw",
      },
    ]);
    expect(runBootstrap("localhost")).toEqual([]);
    expect(runBootstrap("ms-accountants-git-preview.vercel.app")).toEqual([]);
  });
});
