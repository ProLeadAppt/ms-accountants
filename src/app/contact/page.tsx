import { withPageSocial } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ClientStoryCard } from "@/components/proof/ClientStoryCard";
import { site } from "@/lib/site";
import { getClientStory } from "@/lib/testimonials";
import { FirmAnswer } from "@/components/sections/FirmAnswer";

const contactProof = getClientStory("dinah-eldridge")!;

export const metadata: Metadata = withPageSocial({
  title: "Contact",
  description:
    "Book a conversation with Dr Sridaran. A boutique Sydney tax firm where the principal does the work.",
  alternates: { canonical: "/contact" },
}, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a conversation"
        titleSegments={[
          { text: "When the tax question is hard," },
          { text: "start here.", em: true },
        ]}
        lede="Tell us what you are weighing up. You will be speaking with the director, not a call centre."
        answer={<FirmAnswer className="text-base leading-relaxed text-[var(--muted)]" />}
      />

      <section className="scheme-cream py-20 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            {/* Details */}
            <Reveal className="flex flex-col gap-10">
              <div>
                <EyebrowTag>Direct line</EyebrowTag>
                <div className="mt-6 space-y-5">
                  <ContactItem label="Phone" value={site.contact.phone} href={site.contact.phoneHref} />
                  <ContactItem label="Mobile (second contact)" value={site.contact.mobile} href={site.contact.mobileHref} />
                  <ContactItem label="Fax" value={site.contact.fax} />
                  <ContactItem label="Email" value={site.contact.email} href={site.contact.emailHref} />
                  <ContactItem label="Office" value={site.contact.officeAddress} />
                  <ContactItem label="Postal" value={site.contact.postalAddress} />
                </div>
                <iframe
                  title={`Map of ${site.contact.officeAddress}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(site.contact.officeAddress)}&z=16&output=embed`}
                  className="mt-8 aspect-[4/3] w-full rounded-2xl border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="max-w-sm text-[var(--muted)]">
                {site.footerTrust}
              </p>
              <ClientStoryCard
                story={contactProof}
                variant="compact"
                index="Client reference"
              />
            </Reveal>

            {/* Form */}
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <div className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-clay">
        {label}
      </div>
      {href ? (
        <a
          href={href}
          className="mt-1 inline-block font-serif text-xl text-espresso transition-colors duration-200 hover:text-brand-red"
          data-track-event={href.startsWith("tel:") || href.startsWith("mailto:") ? "contact_link_click" : undefined}
          data-track-category="conversion"
          data-track-label={`Contact page ${label}`}
        >
          {value}
        </a>
      ) : (
        <div className="mt-1 font-serif text-xl text-espresso">{value}</div>
      )}
    </div>
  );
}
