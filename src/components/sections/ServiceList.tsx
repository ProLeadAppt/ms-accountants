import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button, TextLink } from "@/components/ui/Button";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { SplitHeadline } from "@/components/motion/SplitHeadline";
import { services } from "@/lib/services";

export function ServiceList() {
  return (
    <section className="scheme-paper section">
      <Container>
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <EyebrowTag>Services</EyebrowTag>
            <SplitHeadline
              as="h2"
              className="mt-6 max-w-[16ch] font-serif text-4xl leading-[1.05] sm:text-5xl"
              emClassName="text-brand-red"
              segments={[
                { text: "Five disciplines, one" },
                { text: "director", em: true },
                { text: "on every file." },
              ]}
            />
          </div>
          <Button href="/services" variant="secondary" className="shrink-0">
            Explore all services
          </Button>
        </Reveal>

        <Stagger className="mt-16 border-t border-[var(--hairline)]">
          {services.map((s, i) => (
            <div key={s.slug} className="border-b border-[var(--hairline)]">
              <Link
                href={`/services/${s.slug}`}
                className={`group flex items-baseline gap-6 sm:gap-10 ${s.slug === "tax-disputes-ato" ? "pt-8 pb-4" : "py-8"}`}
              >
                <span className="w-8 shrink-0 font-mono text-sm tabular-nums text-brand-red">
                  0{i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-2xl leading-tight transition-colors duration-150 group-hover:text-brand-red sm:text-[1.75rem]">
                    {s.navTitle}
                    {s.flagship && (
                      <span className="ml-3 align-middle font-mono text-[0.58rem] uppercase tracking-[0.18em] text-brand-red">
                        Flagship
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--muted)]">
                    {s.teaserBlurb}
                  </p>
                </div>
              </Link>
              {s.slug === "tax-disputes-ato" && (
                <p className="max-w-3xl pb-8 pl-14 pr-2 text-[0.95rem] leading-relaxed text-[var(--muted)] sm:pl-[4.5rem]">
                  Received a letter from the ATO? Read our guide:{" "}
                  <TextLink
                    href="/blog/what-to-do-ato-audit-letter"
                    inline
                    punctuation="."
                    className="text-brand-red"
                  >
                    What to do when ATO correspondence arrives
                  </TextLink>
                </p>
              )}
            </div>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
