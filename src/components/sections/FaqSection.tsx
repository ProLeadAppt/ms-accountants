import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { ServiceFaq } from "@/lib/site";

type Props = {
  id: string;
  heading: string;
  faqs: readonly ServiceFaq[];
  scheme?: "cream" | "paper";
};

/**
 * Visible questions and answers. FAQPage schema on the same page must
 * copy this list, in this order.
 */
export function FaqSection({ id, heading, faqs, scheme = "cream" }: Props) {
  return (
    <section
      className={`${scheme === "paper" ? "scheme-paper" : "scheme-cream"} py-20 lg:py-28`}
      aria-labelledby={id}
    >
      <Container size="narrow">
        <Reveal>
          <h2 id={id} className="font-serif text-3xl leading-snug text-espresso">
            {heading}
          </h2>
          <div className="mt-10 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-serif text-xl leading-snug text-espresso">{faq.question}</h3>
                <p className="mt-3 text-lg leading-relaxed text-clay">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
