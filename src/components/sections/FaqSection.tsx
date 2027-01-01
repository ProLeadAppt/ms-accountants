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
 * Long email addresses do not wrap on their own, which pushed the homepage
 * 5px past a 320px viewport. A <wbr> after each "@" adds a break opportunity
 * without changing any visible text.
 */
function withEmailBreaks(answer: string) {
  const parts = answer.split("@");
  if (parts.length === 1) return answer;
  return parts.flatMap((part, index) =>
    index === 0 ? [part] : ["@", <wbr key={index} />, part],
  );
}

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
                <p className="mt-3 text-lg leading-relaxed text-clay">{withEmailBreaks(faq.answer)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
