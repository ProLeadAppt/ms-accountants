import { site } from "@/lib/site";
import { blogPostingGraph } from "@/lib/schema";

export const guide = {
  title: "What should you do if you receive an ATO audit letter?",
  path: "/blog/what-to-do-ato-audit-letter",
  published: "2026-10-12",
  modified: "2026-12-31",
  author: "MS Accountants",
  readingMinutes: 6, // 1,104 words, estimated at 200 words per minute.
  summary: "Check the contact, understand the request and organise your records before responding.",
  image: "/images/blog/ato-letter.png",
} as const;

export const sections = [
  { id: "verify-contact", label: "Check the contact" },
  { id: "understand-request", label: "Understand the request" },
  { id: "gather-records", label: "Gather your records" },
  { id: "more-time", label: "If you need more time" },
  { id: "speak-to-adviser", label: "When to seek advice" },
  { id: "disagree-with-ato", label: "If you disagree" },
  { id: "common-questions", label: "Common questions" },
  { id: "sources", label: "Official sources" },
] as const;

export const commonQuestions = [
  {
    question: "Does an ATO letter mean I have done something wrong?",
    answer:
      "Read what the letter actually says. A request for information asks for material to examine an issue; it should not be treated as a final conclusion about your position. If an assessment or decision has already been issued, review that document and its next steps separately.",
  },
  {
    id: "response-deadline",
    question: "How long do I have to respond?",
    answer:
      "Check the date in the letter or notice and confirm any uncertainty promptly. The relevant period depends on the request or decision. Do not assume a general online example gives you the right deadline.",
  },
  {
    question: "Can my accountant respond for me?",
    answer:
      "An appropriately authorised adviser may help organise records and communicate with the ATO. Confirm the scope of that authority and whether anything still needs your own response, approval or attendance.",
  },
  {
    question: "What should I bring to the first meeting?",
    answer:
      "The complete letter, its attachments, the response date, earlier correspondence and a short outline of the issue are a useful start. Ask for a secure way to provide the supporting records.",
  },
] as const;

export const sources = [
  { title: "How to stay scam safe", href: "https://www.ato.gov.au/online-services/scams-cyber-safety-and-identity-protection/how-to-stay-scam-safe" },
  { title: "Our formal notice powers", href: "https://www.ato.gov.au/about-ato/commitments-and-reporting/information-and-privacy/information-management/our-approach-to-information-gathering/our-formal-notice-powers" },
  { title: "Resolving information gathering disputes", href: "https://www.ato.gov.au/about-ato/commitments-and-reporting/information-and-privacy/information-management/our-approach-to-information-gathering/resolving-disputes" },
  { title: "Income tax: objections against income tax assessments (TR 2011/5)", href: "https://www.ato.gov.au/law/view/document?DocID=TXR/TR20115/NAT/ATO/00001" },
] as const;

export const articleGraph = {
  "@context": "https://schema.org",
  "@graph": [
    blogPostingGraph({
      headline: guide.title,
      path: guide.path,
      datePublished: guide.published,
      dateModified: guide.modified,
      description: guide.summary,
      imagePath: guide.image,
      citations: sources.map(({ href }) => href),
    }),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: "ATO correspondence", item: `${site.url}${guide.path}` },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}${guide.path}#faq`,
      mainEntity: commonQuestions.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};
