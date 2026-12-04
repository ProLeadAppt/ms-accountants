/**
 * Draft review banner for question-keyword preview branches only.
 * The live site is itself a preview deployment, so this must follow the git
 * ref and must not follow VERCEL_ENV.
 */
export function draftReviewFlag(ref: string | undefined): "1" | "" {
  return ref?.startsWith("qkw/") ? "1" : "";
}
