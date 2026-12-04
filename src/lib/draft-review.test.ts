import { describe, expect, it } from "vitest";
import { draftReviewFlag } from "./draft-review";

describe("draft review flag", () => {
  it("is on only when the git ref starts with qkw/", () => {
    expect(draftReviewFlag("qkw/question-keyword-fixes-dec-2026")).toBe("1");
    expect(draftReviewFlag("qkw/")).toBe("1");
    expect(draftReviewFlag("codex/sri-testimonial-wording-20261202")).toBe("");
    expect(draftReviewFlag("redesign-v2")).toBe("");
    expect(draftReviewFlag("preview")).toBe("");
    expect(draftReviewFlag(undefined)).toBe("");
    expect(draftReviewFlag("")).toBe("");
  });
});
