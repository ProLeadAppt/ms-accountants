export function isDraftReview(): boolean {
  return process.env.NEXT_PUBLIC_DRAFT_REVIEW === "1";
}

export function DraftReviewNotice({ items }: { items: readonly string[] }) {
  if (!isDraftReview()) return null;

  return (
    <aside
      role="note"
      className="mb-8 max-w-xl rounded-lg border border-amber-300 bg-amber-100 px-4 py-3 text-sm leading-snug text-amber-950"
    >
      <p className="font-medium">DRAFT for Sri to approve. Preview only, not for publishing.</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
