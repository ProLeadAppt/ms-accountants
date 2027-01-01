#!/usr/bin/env node
/**
 * Submit the live MS Accountants sitemap to IndexNow after a production deploy.
 *
 * Zero dependencies (Node 18+ fetch). The host key is the public file
 * `public/789b85645630995740b9d0760068b9a4.txt`, already served at the site root.
 * Transient network and rate-limit failures exit 0 so a deploy is not marked
 * failed when IndexNow is briefly unavailable.
 *
 * Spec: https://www.indexnow.org/documentation
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE = "https://www.msaccountants.com.au";
export const HOST = "www.msaccountants.com.au";
export const KEY = "789b85645630995740b9d0760068b9a4";
export const KEY_FILE_NAME = `${KEY}.txt`;
export const KEY_URL = `${SITE}/${KEY_FILE_NAME}`;
export const SITEMAP_URL = `${SITE}/sitemap.xml`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const MAX_URLS_PER_REQUEST = 10_000;
const MAX_SITEMAP_DEPTH = 3;
const REQUEST_TIMEOUT_MS = 20_000;
const TRANSIENT_STATUSES = new Set([408, 429, 500, 502, 503, 504]);
const TRANSIENT_ERROR_NAMES = new Set(["AbortError", "TimeoutError"]);
const TRANSIENT_CODES = new Set([
  "ECONNRESET",
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ETIMEDOUT",
  "ECONNABORTED",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_SOCKET",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT",
]);

const thisFile = fileURLToPath(import.meta.url);
const repoRoot = dirname(dirname(thisFile));

export function keyBodyMatches(body) {
  return String(body).replace(/^\uFEFF/, "").trim() === KEY;
}

export function isTransientStatus(status) {
  return TRANSIENT_STATUSES.has(status);
}

export function classifySubmitStatus(status) {
  if (status === 200 || status === 202) return "ok";
  if (isTransientStatus(status)) return "transient";
  return "rejected";
}

export function isTransientError(error) {
  if (!error || typeof error !== "object") return false;
  if (error.transient === false) return false;
  if (error.transient === true) return true;
  if (typeof error.status === "number") return isTransientStatus(error.status);
  if (TRANSIENT_ERROR_NAMES.has(error.name)) return true;
  const code = error.code || error.cause?.code;
  if (typeof code === "string" && TRANSIENT_CODES.has(code)) return true;
  return false;
}

export function extractLocs(xml) {
  const locs = [];
  for (const match of String(xml).matchAll(/<loc\b[^>]*>\s*([^<]+?)\s*<\/loc>/gi)) {
    locs.push(decodeXml(match[1]));
  }
  return locs;
}

export function sitemapKind(xml) {
  return /<sitemapindex\b/i.test(xml) ? "index" : "urlset";
}

export function selectCanonicalUrls(locs) {
  const seen = new Set();
  const urls = [];
  for (const raw of locs) {
    const loc = raw.trim();
    if (!isCanonicalPageUrl(loc) || seen.has(loc)) continue;
    seen.add(loc);
    urls.push(loc);
  }
  return urls;
}

export function buildPayload(urls) {
  return {
    host: HOST,
    key: KEY,
    keyLocation: KEY_URL,
    urlList: urls,
  };
}

export async function collectCanonicalUrls(fetchText, sitemapUrl = SITEMAP_URL, depth = 0) {
  if (depth > MAX_SITEMAP_DEPTH) {
    throw hardError(`Sitemap index nested too deeply at ${sitemapUrl}`);
  }

  const response = await fetchText(sitemapUrl);
  if (response.status !== 200) {
    throw httpError(`Sitemap ${sitemapUrl}`, response.status);
  }

  const locs = extractLocs(response.body);
  if (sitemapKind(response.body) === "index") {
    const pages = [];
    for (const loc of locs) {
      if (!isSameSiteHttps(loc)) continue;
      const nested = await collectCanonicalUrls(fetchText, loc.trim(), depth + 1);
      pages.push(...nested);
    }
    return dedupe(pages);
  }

  return selectCanonicalUrls(locs);
}

export async function run(env = process.env, fetchImpl = globalThis.fetch) {
  try {
    return await submitSitemap(env, fetchImpl);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (isTransientError(error)) {
      console.warn(`IndexNow skipped after a transient error: ${message}`);
      return 0;
    }
    console.error(message);
    return 1;
  }
}

async function submitSitemap(env, fetchImpl) {
  assertLocalKeyFile();

  const waitMs = readNumber(env, "INDEXNOW_WAIT_MS", 90_000);
  const attempts = Math.max(1, Math.floor(readNumber(env, "INDEXNOW_ATTEMPTS", 3)));
  const retryMs = readNumber(env, "INDEXNOW_RETRY_MS", 20_000);

  if (waitMs > 0) {
    console.log(`Waiting ${waitMs}ms for the Vercel production deploy`);
    await sleep(waitMs);
  }

  await withRetries(() => verifyRemoteKey(fetchImpl), {
    attempts,
    retryMs,
    label: "Key verification",
  });
  console.log(`Key file verified at ${KEY_URL}`);

  const urls = await withRetries(() => collectCanonicalUrls((url) => request(fetchImpl, url)), {
    attempts,
    retryMs,
    label: "Sitemap fetch",
  });

  if (urls.length === 0) {
    throw hardError(`Sitemap ${SITEMAP_URL} contained no canonical ${SITE} URLs`);
  }

  console.log(`Submitting ${urls.length} canonical URL${urls.length === 1 ? "" : "s"}`);
  for (const url of urls) console.log(`  ${url}`);

  let sawTransient = false;
  for (const batch of splitBatches(urls, MAX_URLS_PER_REQUEST)) {
    try {
      const status = await withRetries(() => postUrls(fetchImpl, batch), {
        attempts,
        retryMs,
        label: "IndexNow submit",
      });
      console.log(`IndexNow accepted ${batch.length} URL${batch.length === 1 ? "" : "s"} with HTTP ${status}`);
    } catch (error) {
      if (!isTransientError(error)) throw error;
      sawTransient = true;
      console.warn(`IndexNow batch not confirmed (${error.message}). Deploy is unchanged.`);
    }
  }

  if (sawTransient) {
    console.warn("IndexNow had a transient error. The next production push will submit again.");
  }
  return 0;
}

function assertLocalKeyFile() {
  const path = join(repoRoot, "public", KEY_FILE_NAME);
  let body;
  try {
    body = readFileSync(path, "utf8");
  } catch (error) {
    throw hardError(`Unable to read ${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!keyBodyMatches(body)) {
    throw hardError(`public/${KEY_FILE_NAME} does not contain the IndexNow key`);
  }
}

async function verifyRemoteKey(fetchImpl) {
  const response = await request(fetchImpl, KEY_URL);
  if (response.redirected && !isKeyUrl(response.url)) {
    throw hardError(`Key URL redirected to ${response.url}`);
  }
  if (response.status !== 200) {
    throw httpError("Key file", response.status);
  }
  if (!keyBodyMatches(response.body)) {
    throw hardError("Live key file contents do not match the IndexNow key");
  }
}

async function postUrls(fetchImpl, urls) {
  const response = await request(fetchImpl, INDEXNOW_ENDPOINT, {
    method: "POST",
    body: JSON.stringify(buildPayload(urls)),
  });
  const outcome = classifySubmitStatus(response.status);
  if (outcome === "ok") return response.status;
  const preview = response.body.replace(/\s+/g, " ").trim().slice(0, 180);
  const detail = preview ? `: ${preview}` : "";
  if (outcome === "transient") {
    throw httpError("IndexNow", response.status);
  }
  throw hardError(`IndexNow rejected the submission with HTTP ${response.status}${detail}`);
}

async function request(fetchImpl, url, { method = "GET", body } = {}) {
  const headers = {
    accept: method === "POST" ? "application/json, text/plain, */*" : "application/xml, text/xml, text/plain, */*",
    "user-agent": "ms-accountants-indexnow/1.0",
  };
  if (body) headers["content-type"] = "application/json; charset=utf-8";

  let response;
  try {
    response = await fetchImpl(url, {
      method,
      body,
      headers,
      redirect: "follow",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    if (error && typeof error === "object") error.transient = true;
    throw error;
  }

  return {
    status: response.status,
    body: await response.text(),
    url: response.url,
    redirected: response.redirected,
  };
}

async function withRetries(action, { attempts, retryMs, label }) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await action();
    } catch (error) {
      lastError = error;
      if (!isTransientError(error) || attempt === attempts) throw error;
      console.warn(`${label} attempt ${attempt} failed (${error.message}); retrying in ${retryMs}ms`);
      await sleep(retryMs);
    }
  }
  throw lastError;
}

function isCanonicalPageUrl(loc) {
  if (!isSameSiteHttps(loc)) return false;
  let parsed;
  try {
    parsed = new URL(loc);
  } catch {
    return false;
  }
  const path = parsed.pathname.toLowerCase();
  if (path.endsWith(".xml") || path.endsWith(`/${KEY_FILE_NAME}`)) return false;
  return true;
}

function isSameSiteHttps(loc) {
  try {
    const parsed = new URL(loc.trim());
    return parsed.protocol === "https:" && parsed.hostname === HOST && parsed.username === "" && parsed.password === "";
  } catch {
    return false;
  }
}

function isKeyUrl(url) {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/+$/, "");
    return parsed.protocol === "https:" && parsed.hostname === HOST && path === `/${KEY_FILE_NAME}`;
  } catch {
    return false;
  }
}

function decodeXml(value) {
  return value
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&")
    .trim();
}

function dedupe(urls) {
  const seen = new Set();
  const unique = [];
  for (const url of urls) {
    if (seen.has(url)) continue;
    seen.add(url);
    unique.push(url);
  }
  return unique;
}

function splitBatches(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

function readNumber(env, name, fallback) {
  const raw = env?.[name];
  if (raw == null || raw === "") return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return fallback;
  return value;
}

function httpError(label, status) {
  const error = new Error(`${label} returned HTTP ${status}`);
  error.status = status;
  error.transient = isTransientStatus(status);
  return error;
}

function hardError(message) {
  const error = new Error(message);
  error.transient = false;
  return error;
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

const invokedDirectly = process.argv[1] === thisFile;
if (invokedDirectly) {
  run()
    .then((code) => {
      process.exit(code);
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    });
}
