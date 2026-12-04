import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const items = ["Search title and meta description"];

describe("DraftReviewNotice", () => {
  it("stays hidden unless the draft review flag is 1", async () => {
    vi.stubEnv("NEXT_PUBLIC_DRAFT_REVIEW", "");
    vi.resetModules();
    const { DraftReviewNotice } = await import("./DraftReviewNotice");
    const hidden = renderToStaticMarkup(<DraftReviewNotice items={items} />);
    expect(hidden).toBe("");

    vi.stubEnv("NEXT_PUBLIC_DRAFT_REVIEW", "1");
    vi.resetModules();
    const shown = await import("./DraftReviewNotice");
    const html = renderToStaticMarkup(<shown.DraftReviewNotice items={items} />);
    expect(html).toContain("DRAFT for Sri to approve. Preview only, not for publishing.");
    expect(html).toContain("Search title and meta description");
    vi.unstubAllEnvs();
  });
});
