import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HERO_STILL, HERO_VIDEO } from "./heroAsset";
import { buildLlmsTxt } from "./llms";
import { services, site, team } from "./site";

function jpegSize(buffer: Buffer) {
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2;
      continue;
    }
    const length = buffer.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + length;
  }
  throw new Error("JPEG size marker not found");
}

describe("llms.txt", () => {
  const text = buildLlmsTxt();

  it("copies the address and phone exactly as the site shows them, with the unsettled note", () => {
    expect(text).toContain(site.contact.officeAddress);
    expect(text).toContain(site.contact.postalAddress);
    expect(text).toContain(`Phone: ${site.contact.phone}`);
    expect(text).toContain(`Mobile: ${site.contact.mobile}`);
    expect(text).toContain(`Fax: ${site.contact.fax}`);
    expect(text).toContain(site.contact.email);
    expect(text).toContain(
      "Suite 70 versus 35/5, and which number is the main phone, are not settled.",
    );
  });

  it("lists only pages and people already on the site", () => {
    for (const service of services) {
      expect(text).toContain(service.title);
      expect(text).toContain(`${site.url}/services/${service.slug}`);
    }
    for (const member of team) {
      expect(text).toContain(member.name);
      expect(text).toContain(member.role);
    }
    expect(text).toContain(
      "He founded MS Accountants in 2010 and remains its sole director.",
    );
  });

  it("does not add prices, the unused mobile, dashes, or new claims", () => {
    expect(text).not.toMatch(/0485\s*014\s*841/);
    expect(text).not.toMatch(/\$|price|fee/i);
    expect(text).not.toMatch(/[—–]/);
    expect(text).not.toMatch(/\b(best|leading|guarantee|award)\b/i);
    expect(text).not.toMatch(/review|rating|stars/i);
  });
});

describe("homepage hero media weight", () => {
  it("keeps the hero still resized and the loop compressed", () => {
    const stillPath = join(process.cwd(), "public", HERO_STILL.replace(/^\//, ""));
    const videoPath = join(process.cwd(), "public", HERO_VIDEO.replace(/^\//, ""));
    const still = readFileSync(stillPath);
    const { width, height } = jpegSize(still);

    expect(width).toBe(2400);
    expect(height).toBe(1028);
    expect(statSync(stillPath).size).toBeLessThan(450_000);
    expect(statSync(videoPath).size).toBeLessThan(500_000);
  });
});
