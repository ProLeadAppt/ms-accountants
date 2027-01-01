import { withPageSocial } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceProof } from "@/components/proof/ServiceProof";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { services, getService } from "@/lib/services";
import { serviceGraph } from "@/lib/schema";
import { FirmAnswer } from "@/components/sections/FirmAnswer";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return withPageSocial({
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${service.slug}` },
  }, `/services/${service.slug}`);
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceGraph(service)) }}
      />
      <PageHero
        eyebrow={service.flagship ? "Flagship service" : "Service"}
        titleSegments={[{ text: service.title }]}
        lede={service.tagline}
        answer={<FirmAnswer className="text-base leading-relaxed text-[var(--muted)]" />}
      />

      {/* Editorial image band */}
      {service.image && (
        <section className="scheme-cream pt-16 lg:pt-20">
          <Container>
            <Reveal>
              <figure className="relative aspect-[21/9] overflow-hidden rounded-2xl">
                <div data-speed="0.9" className="absolute inset-x-0 -inset-y-[11%]">
                  <Image
                    src={service.image}
                    alt={`${service.title} at MS Accountants.`}
                    fill
                    sizes="(min-width: 1280px) 1152px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-espresso/10" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgba(26,19,15,0.45),transparent)]" />
              </figure>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Intro */}
      <section className="scheme-cream py-20 lg:py-28">
        <Container size="narrow">
          <Reveal className="space-y-6 text-xl leading-relaxed text-espresso">
            {service.answer && (
              <div className="space-y-4">
                <h2 className="font-serif text-3xl leading-snug">{service.answer.question}</h2>
                <p>{service.answer.body}</p>
                <TextLink href={service.answer.link.href} className="text-brand-red">
                  {service.answer.link.label}
                </TextLink>
              </div>
            )}
            {service.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {service.topics?.map((topic) => (
              <div
                key={topic.heading}
                className="space-y-4 border-t border-[var(--hairline)] pt-8"
              >
                <h2 className="font-serif text-3xl leading-snug">{topic.heading}</h2>
                {topic.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {topic.link ? (
                  <TextLink href={topic.link.href} className="text-brand-red">
                    {topic.link.label}
                  </TextLink>
                ) : null}
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* What we help with */}
      <section className="scheme-sand py-20 lg:py-28">
        <Container>
          <Reveal>
            <h2><EyebrowTag>{service.helpHeading}</EyebrowTag></h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--hairline)] sm:grid-cols-2">
            {service.help.map((item, i) => {
              const term = typeof item === "string" ? item : item.term;
              const desc = typeof item === "string" ? null : item.desc;
              return (
                <div
                  key={i}
                  className="flex gap-4 bg-[color-mix(in_srgb,var(--color-cream)_50%,transparent)] p-7 lg:p-8"
                >
                  <Icon name="arrow" size={18} className="mt-1.5 shrink-0 text-brand-red" />
                  <div>
                    <h3 className="font-serif text-lg leading-snug text-espresso">
                      {term}
                    </h3>
                    {desc && (
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                        {desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </Stagger>

          {service.note && (
            <Reveal className="mt-10">
              <p className="max-w-3xl border-l-2 border-brand-red pl-6 text-lg leading-relaxed text-clay">
                {service.note}
              </p>
            </Reveal>
          )}
        </Container>
      </section>

      {service.faqs && service.faqs.length > 0 ? (
        <section className="scheme-cream py-20 lg:py-28" aria-labelledby={`${service.slug}-faqs`}>
          <Container size="narrow">
            <Reveal>
              <h2 id={`${service.slug}-faqs`} className="font-serif text-3xl leading-snug text-espresso">
                Common questions
              </h2>
              <div className="mt-10 space-y-8">
                {service.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-serif text-xl leading-snug text-espresso">{faq.question}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-clay">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* Why us */}
      <section className="scheme-espresso-deep py-24 lg:py-32">
        <Container size="narrow">
          <Reveal className="flex flex-col items-start">
            <EyebrowTag>Why us</EyebrowTag>
            <WordReveal
              text={service.why}
              className="mt-7 font-serif text-3xl leading-[1.12] text-cream sm:text-4xl"
            />
          </Reveal>
        </Container>
      </section>

      <ServiceProof slug={service.slug} />

      {service.slug === "tax-disputes-ato" && (
        <section className="scheme-sand py-12">
          <Container size="narrow">
            <p className="eyebrow">A practical starting point</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug">Received an ATO letter?</h2>
            <p className="mt-4 leading-relaxed">Read our general guide to checking the request, gathering records and understanding your next step.</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <TextLink href="/blog/what-to-do-ato-audit-letter" className="text-brand-red">What to do when ATO correspondence arrives</TextLink>
              <TextLink href="/blog/ato-tax-disputes-and-objections" className="text-brand-red">ATO tax disputes and objections guide</TextLink>
            </div>
          </Container>
        </section>
      )}

      {service.slug === "self-managed-super" && (
        <section className="scheme-sand py-12">
          <Container size="narrow">
            <p className="eyebrow">A practical starting point</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug">Need a general SMSF overview?</h2>
            <p className="mt-4 leading-relaxed">Read our general guide to setup, trustee duties, annual compliance and the independent audit.</p>
            <TextLink href="/blog/smsf-setup-compliance-and-audit" className="mt-6 text-brand-red">SMSF setup, compliance and audit guide</TextLink>
          </Container>
        </section>
      )}

      {/* Other services */}
      <section className="scheme-cream py-20 lg:py-28">
        <Container>
          <Reveal>
            <h2><EyebrowTag>Other services</EyebrowTag></h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group bg-[color-mix(in_srgb,var(--color-cream)_55%,transparent)] p-7 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--color-brand-red)_6%,transparent)]"
              >
                <h3 className="font-serif text-xl leading-snug transition-colors duration-300 group-hover:text-brand-red">
                  {s.navTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {s.teaserBlurb}
                </p>
                <span className="mt-4 inline-flex text-brand-red">
                  <Icon
                    name="arrow"
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <TextLink href="/services" className="text-brand-red">
              All services
            </TextLink>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
