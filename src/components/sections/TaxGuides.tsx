import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { guide } from "@/app/blog/guide";
import { atoDisputesHub, smsfHub } from "@/app/blog/hubs";

const taxGuides = [
  {
    path: guide.path,
    title: guide.title,
    summary: guide.summary,
    topic: "Tax disputes / ATO correspondence",
  },
  {
    path: atoDisputesHub.path,
    title: atoDisputesHub.title,
    summary: atoDisputesHub.description,
    topic: atoDisputesHub.breadcrumb,
  },
  {
    path: smsfHub.path,
    title: smsfHub.title,
    summary: smsfHub.description,
    topic: smsfHub.breadcrumb,
  },
] as const;

/**
 * Direct links from Home and About to the three published tax and SMSF guides.
 * Titles, paths and summaries come from the existing guide records.
 */
export function TaxGuides({
  scheme = "cream",
}: {
  scheme?: "cream" | "paper" | "sand";
}) {
  return (
    <section
      className={`scheme-${scheme} py-20 lg:py-28`}
      aria-label="Practical tax guides"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <EyebrowTag>The blog</EyebrowTag>
          <SplitHeadline
            as="h2"
            className="mt-7 font-serif text-4xl leading-[1.06] sm:text-5xl"
            segments={[{ text: "Practical tax guides" }]}
          />
          <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">
            Practical guidance to help you check the facts and understand your
            next step.
          </p>
        </Reveal>

        <Stagger className="mt-14 border-t border-[var(--hairline)]">
          {taxGuides.map((item, index) => (
            <Link
              key={item.path}
              href={item.path}
              className="group flex min-w-0 flex-col gap-3 border-b border-[var(--hairline)] py-7 sm:flex-row sm:items-baseline sm:gap-10 sm:py-8"
            >
              <span className="w-8 shrink-0 font-mono text-sm tabular-nums text-brand-red">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brand-red">
                  {item.topic}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug transition-colors duration-150 group-hover:text-brand-red sm:text-[1.75rem]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                  {item.summary}
                </p>
                <span className="mt-4 inline-flex items-center font-sans text-[0.95rem] font-medium text-brand-red">
                  <span className="link-underline">Read the guide</span>
                </span>
              </div>
            </Link>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
