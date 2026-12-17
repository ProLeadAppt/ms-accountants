import { describe, expect, it, vi } from "vitest";
import {
  KEY,
  KEY_URL,
  SITEMAP_URL,
  INDEXNOW_ENDPOINT,
  buildPayload,
  classifySubmitStatus,
  collectCanonicalUrls,
  extractLocs,
  keyBodyMatches,
  run,
  selectCanonicalUrls,
} from "./indexnow-submit.mjs";

const HOME = "https://www.msaccountants.com.au";
const ABOUT = "https://www.msaccountants.com.au/about";

const URLSET = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${HOME}</loc></url>
  <url><loc>${ABOUT}</loc></url>
  <url><loc>https://www.msaccountants.com.au/contact?x=1&amp;y=2</loc></url>
  <url><loc>${HOME}</loc></url>
  <url><loc>https://msaccountants.com.au/about</loc></url>
  <url><loc>http://www.msaccountants.com.au/services</loc></url>
  <url><loc>https://www.msaccountants.com.au/${KEY}.txt</loc></url>
  <url><loc>https://evil.example/about</loc></url>
</urlset>`;

function jsonResponse(body, status) {
  return new Response(body, {
    status,
    headers: { "content-type": "application/json" },
  });
}

function textResponse(body, status = 200) {
  return new Response(body, { status });
}

describe("indexnow sitemap parsing", () => {
  it("reads canonical www URLs and decodes XML entities", () => {
    expect(extractLocs(URLSET)).toContain("https://www.msaccountants.com.au/contact?x=1&y=2");
    expect(selectCanonicalUrls(extractLocs(URLSET))).toEqual([
      HOME,
      ABOUT,
      "https://www.msaccountants.com.au/contact?x=1&y=2",
    ]);
  });

  it("keeps the homepage string without adding a trailing slash", () => {
    expect(selectCanonicalUrls([HOME])).toEqual([HOME]);
    expect(new URL(HOME).href.endsWith("/")).toBe(true);
  });

  it("follows a same-host sitemap index and skips other hosts", async () => {
    const child = `${HOME}/sitemap-pages.xml`;
    const fetched = [];
    const urls = await collectCanonicalUrls(async (url) => {
      fetched.push(url);
      if (url === SITEMAP_URL) {
        return {
          status: 200,
          body: `<sitemapindex><sitemap><loc>${child}</loc></sitemap><sitemap><loc>https://evil.example/sitemap.xml</loc></sitemap></sitemapindex>`,
        };
      }
      return { status: 200, body: `<urlset><url><loc>${ABOUT}</loc></url></urlset>` };
    });

    expect(fetched).toEqual([SITEMAP_URL, child]);
    expect(urls).toEqual([ABOUT]);
  });

  it("matches the key file with a trailing newline or BOM", () => {
    expect(keyBodyMatches(`\uFEFF${KEY}\n`)).toBe(true);
    expect(keyBodyMatches(`${KEY} extra`)).toBe(false);
  });

  it("treats 200 and 202 as accepted and 429 as transient", () => {
    expect(classifySubmitStatus(200)).toBe("ok");
    expect(classifySubmitStatus(202)).toBe("ok");
    expect(classifySubmitStatus(429)).toBe("transient");
    expect(classifySubmitStatus(503)).toBe("transient");
    expect(classifySubmitStatus(403)).toBe("rejected");
    expect(classifySubmitStatus(422)).toBe("rejected");
  });
});

describe("indexnow run", () => {
  function installFetch(handler) {
    const calls = [];
    const fetchImpl = vi.fn(async (url, init) => {
      calls.push({ url: String(url), init });
      return handler(String(url), init, calls);
    });
    return { calls, fetchImpl };
  }

  it("posts the sitemap urls after the key file matches", async () => {
    const { calls, fetchImpl } = installFetch((url) => {
      if (url === KEY_URL) return textResponse(`${KEY}\n`);
      if (url === SITEMAP_URL) return textResponse(URLSET);
      return jsonResponse("", 202);
    });

    const code = await run({ INDEXNOW_WAIT_MS: "0", INDEXNOW_ATTEMPTS: "1" }, fetchImpl);

    expect(code).toBe(0);
    const post = calls.find((call) => call.init?.method === "POST");
    expect(post.url).toBe(INDEXNOW_ENDPOINT);
    expect(post.init.headers["content-type"]).toBe("application/json; charset=utf-8");
    expect(JSON.parse(post.init.body)).toEqual(
      buildPayload([HOME, ABOUT, "https://www.msaccountants.com.au/contact?x=1&y=2"]),
    );
  });

  it("exits 0 when IndexNow rate limits the batch", async () => {
    const { fetchImpl } = installFetch((url) => {
      if (url === KEY_URL) return textResponse(KEY);
      if (url === SITEMAP_URL) return textResponse(`<urlset><url><loc>${HOME}</loc></url></urlset>`);
      return jsonResponse("Too Many Requests", 429);
    });

    const code = await run(
      { INDEXNOW_WAIT_MS: "0", INDEXNOW_ATTEMPTS: "2", INDEXNOW_RETRY_MS: "0" },
      fetchImpl,
    );
    expect(code).toBe(0);
  });

  it("exits 1 when the key file contents do not match", async () => {
    const { fetchImpl } = installFetch(() => textResponse("not-the-key"));
    const code = await run({ INDEXNOW_WAIT_MS: "0", INDEXNOW_ATTEMPTS: "1" }, fetchImpl);
    expect(code).toBe(1);
  });

  it("exits 1 when IndexNow rejects the payload", async () => {
    const { fetchImpl } = installFetch((url) => {
      if (url === KEY_URL) return textResponse(KEY);
      if (url === SITEMAP_URL) return textResponse(`<urlset><url><loc>${HOME}</loc></url></urlset>`);
      return jsonResponse("Invalid format", 400);
    });

    const code = await run({ INDEXNOW_WAIT_MS: "0", INDEXNOW_ATTEMPTS: "1" }, fetchImpl);
    expect(code).toBe(1);
  });

  it("retries a transient key-file failure and then submits", async () => {
    let keyAttempts = 0;
    const { fetchImpl } = installFetch((url) => {
      if (url === KEY_URL) {
        keyAttempts += 1;
        if (keyAttempts === 1) return textResponse("unavailable", 503);
        return textResponse(KEY);
      }
      if (url === SITEMAP_URL) return textResponse(`<urlset><url><loc>${ABOUT}</loc></url></urlset>`);
      return jsonResponse("", 200);
    });

    const code = await run(
      { INDEXNOW_WAIT_MS: "0", INDEXNOW_ATTEMPTS: "2", INDEXNOW_RETRY_MS: "0" },
      fetchImpl,
    );
    expect(code).toBe(0);
    expect(keyAttempts).toBe(2);
  });
});
