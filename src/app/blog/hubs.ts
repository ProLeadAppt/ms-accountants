import { site } from "@/lib/site";
import { ORGANIZATION_ID } from "@/lib/schema";

export type HubFaq = {
  question: string;
  answer: string;
};

export type HubSection = {
  id: string;
  heading: string;
  answer: string;
  paragraphs: readonly string[];
};

export type HubTable = {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type HubSource = {
  title: string;
  href: string;
};

export type AnswerHub = {
  path: string;
  title: string;
  documentTitle: string;
  description: string;
  kicker: string;
  breadcrumb: string;
  published: string;
  modified: string;
  author: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  lead: string;
  sections: readonly HubSection[];
  table: HubTable;
  faqs: readonly HubFaq[];
  sources: readonly HubSource[];
  related: readonly { href: string; label: string }[];
};

export const atoDisputesHub: AnswerHub = {
  path: "/blog/ato-tax-disputes-and-objections",
  title: "How do ATO tax disputes and objections work in Australia?",
  documentTitle: "ATO Disputes and Objections Guide Sydney | MS Accountants",
  description:
    "How ATO tax disputes and objections work in Australia, with time limits, what to include and review options. A general Sydney guide from MS Accountants.",
  kicker: "Tax disputes / Answer hub",
  breadcrumb: "ATO disputes and objections",
  published: "2026-12-20",
  modified: "2026-12-31",
  author: "MS Accountants",
  readingMinutes: 9,
  image: "/generated/tax-disputes-1.jpg",
  imageAlt: "A wooden desk with stacked files, a legal pad and a fountain pen, with a city skyline beyond the window.",
  lead: "An ATO tax dispute starts when you disagree with a decision, assessment or position. Many decisions can be challenged by lodging an objection within the time limit on the notice. If you remain dissatisfied, some matters can go to the Administrative Review Tribunal or the Federal Court. This page is general information, not advice for your circumstances.",
  sections: [
    {
      id: "what-is-a-dispute",
      heading: "What is an ATO tax dispute?",
      answer:
        "An ATO tax dispute is a disagreement about a tax decision, assessment, ruling or related notice. It can start with an audit, a review, or an assessment you believe is wrong. The next step depends on the document you received. Read that notice first, then check which review or objection path applies.",
      paragraphs: [
        "The Australian Taxation Office can review returns, request information, issue assessments and make other decisions about tax, superannuation and related obligations. A dispute is not one single process. An information request, a proposed adjustment and a notice of assessment can each require a different response.",
        "Keep the original correspondence, note the date it was given to you, and identify the tax, period and decision named in the document. If the contact looks unexpected, check it through details you find yourself on ato.gov.au before you share personal information.",
      ],
    },
    {
      id: "can-you-object",
      heading: "Can you object to an ATO decision?",
      answer:
        "Yes. You can object to many ATO decisions if you lodge within the time limit for that decision. There is no fee to lodge an objection. The objection should identify the decision, explain why you disagree and include the facts and documents that support your position. Check the current ATO rules before you lodge.",
      paragraphs: [
        "Not every letter is an objectionable decision. A request for information is usually answered with records and explanations. An objection is the formal path used when you disagree with a decision the ATO has already made, such as an assessment, an amended assessment or certain rulings.",
        "The ATO publishes a checklist for lodging an objection and explains which decisions can be reviewed. Read that guidance with the notice in front of you. This page cannot tell you whether a particular decision is open to objection.",
      ],
    },
    {
      id: "time-limits",
      heading: "How long do you have to lodge an objection?",
      answer:
        "The time limit varies from 60 days to 4 years, depending on the decision. For most individuals and small businesses, an income tax assessment can usually be objected to within 2 years. Other taxpayers, including many companies and super funds, often have 4 years. Always check the notice and the current ATO time-limit table.",
      paragraphs: [
        "The ATO states that the period generally starts from the date the assessment, notice of decision, ruling, demand or other correspondence was given to you or your representative. For post, that is currently treated as 7 business days from the date of issue through Australia Post.",
        "Amended assessments, GST decisions, penalties, private rulings and superannuation decisions can have different periods. Some superannuation reviewable decisions have a 21-day limit. Do not rely on a general example if your notice states a different date.",
      ],
    },
    {
      id: "what-to-include",
      heading: "What should an objection include?",
      answer:
        "An objection should be in writing and set out fully and in detail the grounds you rely on. Include the decision you are objecting to, the facts, the reasons you disagree, and copies of supporting records. Incomplete objections can slow the process. If a deadline is close, lodge what you can and get advice on the remaining points.",
      paragraphs: [
        "Organise the file before you write. Keep the notice, earlier correspondence, the relevant returns or statements, and the documents that support each ground. Number the ATO issues and match each one to the records that answer it.",
        "Do not guess missing figures or recreate a document as if it were an original. If a record cannot be found, say what is missing and what alternative evidence may be available. Ask how documents should be sent before you share a full file.",
      ],
    },
    {
      id: "after-objection",
      heading: "What happens after the ATO decides an objection?",
      answer:
        "The ATO usually gives the objection decision and reasons in writing. If you are dissatisfied, some matters can go to the Administrative Review Tribunal or the Federal Court. In most cases you must object first. External review has its own time limits, so read the decision notice carefully and check the current rules.",
      paragraphs: [
        "The Administrative Review Tribunal, or ART, replaced the Administrative Appeals Tribunal from 14 October 2024. The ART can conduct a merits review of certain taxation decisions. At the ART or the Federal Court, you are expected to prove your claims with evidence.",
        "The Tax Ombudsman can look at complaints about ATO administration that you have not resolved with the ATO. That path is separate from tribunal or court review. The notice of decision should explain the review rights that apply to that decision.",
      ],
    },
    {
      id: "compare-steps",
      heading: "How is an objection different from an audit or a court review?",
      answer:
        "An information request or audit asks for records so the ATO can examine an issue. An objection is a formal challenge to a decision that has already been made. Tribunal or court review usually comes after an objection decision. These steps are not interchangeable, so match your response to the document in front of you.",
      paragraphs: [
        "If you received ATO correspondence and need a first-step checklist, start with the firm guide on what to do when an ATO letter arrives. That guide covers checking the contact, reading the request and gathering records. This hub covers the later question of disputes and objections.",
      ],
    },
    {
      id: "dispute-help",
      heading: "Where can clients (based anywhere in Australia or based overseas) get help with an ATO dispute?",
      answer:
        "MS Accountants work from Suite 70, Level 1, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137. They serve clients based anywhere in Australia (and clients based overseas) who can transmit an e-mail to them through the “Contact” tab of this website, or phone them at 02 97394837 or at 0410 588536 (which is Dr Sridaran’s mobile phone number).",
      paragraphs: [
        "MS Accountants' Tax Disputes, Investigations & Litigation service includes a highly concise description of the assistance that MS Accountants could provide their clients with tax-authority audits and disputed assessments, assistance which they have extensive experience and expertise in providing.",
      ],
    },
  ],
  table: {
    caption: "How common ATO dispute steps differ",
    headers: ["Step", "What it usually involves", "What to check first"],
    rows: [
      [
        "Information request or audit",
        "The ATO asks for records or explanations so it can examine an issue.",
        "Whether the contact is genuine, what is requested, and the response date.",
      ],
      [
        "Objection",
        "A written challenge to a decision, lodged within the time limit for that decision.",
        "The decision named in the notice, the grounds, and the supporting records.",
      ],
      [
        "Administrative Review Tribunal",
        "An independent merits review of certain taxation decisions, usually after an objection.",
        "The objection decision, the review period, and the evidence you will rely on.",
      ],
      [
        "Federal Court",
        "A court appeal of certain ATO decisions, with its own procedures and time limits.",
        "The decision notice, the applicable appeal path, and whether advice is needed.",
      ],
    ],
  },
  faqs: [
    {
      question: "Is there a fee to lodge an ATO objection?",
      answer:
        "The ATO states that there is no fee to lodge an objection. You still need to meet the form, content and time-limit rules for the decision you are challenging. Check the current ATO objection pages and the notice you received before you lodge.",
    },
    {
      question: "Can I go straight to the tribunal without objecting?",
      answer:
        "In most cases you must lodge an objection and be dissatisfied with the outcome before seeking external review. Some other decisions have different review paths. Check the notice, the objection decision and current ATO guidance before you apply for review.",
    },
    {
      question: "Does lodging an objection pause collection?",
      answer:
        "Do not assume that an objection changes payment or collection steps. Read the notice, check current ATO guidance, and get advice on the debt and the dispute as separate questions. A general article cannot confirm what applies to your account.",
    },
    {
      question: "Where is the MS Accountants office?",
      answer: "The office is Suite 70, Level 1, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137. Call 02 9739 4837.",
    },
  ],
  sources: [
    {
      title: "If you disagree with an ATO decision",
      href: "https://www.ato.gov.au/individuals-and-families/your-tax-return/if-you-disagree-with-an-ato-decision",
    },
    {
      title: "Object to a decision",
      href: "https://www.ato.gov.au/individuals-and-families/your-tax-return/if-you-disagree-with-an-ato-decision/object-to-a-decision",
    },
    {
      title: "What you can object to, and the time limits",
      href: "https://www.ato.gov.au/individuals-and-families/your-tax-return/if-you-disagree-with-an-ato-decision/object-to-a-decision/what-you-can-object-to-and-the-time-limits",
    },
    {
      title: "Seek an external review of ATO decisions",
      href: "https://www.ato.gov.au/individuals-and-families/your-tax-return/if-you-disagree-with-an-ato-decision/seek-an-external-review-of-ato-decisions",
    },
  ],
  related: [
    { href: "/blog/what-to-do-ato-audit-letter", label: "What to do when ATO correspondence arrives" },
    { href: "/services/tax-disputes-ato", label: "Tax Disputes, Investigations and Litigation" },
    { href: "/services", label: "All services" },
    { href: "/contact", label: "Book a conversation" },
  ],
};

export const smsfHub: AnswerHub = {
  path: "/blog/smsf-setup-compliance-and-audit",
  title: "How do SMSF setup, compliance and audit work in Australia?",
  documentTitle: "SMSF Setup, Compliance and Audit Guide | MS Accountants",
  description:
    "How SMSF setup, trustee duties, annual compliance and the independent audit work in Australia. General information from MS Accountants in Sydney.",
  kicker: "Self-managed super / Answer hub",
  breadcrumb: "SMSF setup, compliance and audit",
  published: "2026-12-20",
  modified: "2026-12-31",
  author: "MS Accountants",
  readingMinutes: 9,
  image: "/generated/smsf-2.jpg",
  imageAlt: "A sealed scroll on a wooden document box, with a compass, coins and a desk lamp beside it.",
  lead: "A self-managed super fund is run by its members for their own retirement benefit. Setup, annual compliance and the independent audit are separate duties. Trustees must keep records, follow super law and arrange the audit before lodging the SMSF annual return. This page is general information, not personal financial advice.",
  sections: [
    {
      id: "what-is-an-smsf",
      heading: "What is a self-managed super fund?",
      answer:
        "A self-managed super fund is a way of saving for retirement in which the members run the fund for their own benefit. Trustees, or directors of a corporate trustee, are responsible for the fund. That includes records, contributions, investments, lodgements and the annual audit. This page is general information, not personal advice.",
      paragraphs: [
        "Unlike a large APRA-regulated fund, an SMSF puts the trustee duties on the members. The ATO regulates SMSFs. Trustees must follow the trust deed, tax law and superannuation law. The firm can explain published rules. It cannot decide whether an SMSF is suitable for you.",
      ],
    },
    {
      id: "before-you-start",
      heading: "What should you consider before starting an SMSF?",
      answer:
        "Before you start, consider the time, skill and cost of running a fund, and whether you are willing to accept trustee responsibility. Compare an SMSF with other super funds. The ATO notes that professionals can help you decide whether to start a fund and how to set it up. This guide does not recommend an SMSF for any person.",
      paragraphs: [
        "Running a fund includes administration, investment decisions, record keeping and an annual audit. Those duties continue even in a year with no contributions or payments. Read the ATO material on what is involved before you treat setup as a simple form.",
      ],
    },
    {
      id: "how-to-set-up",
      heading: "How do you set up an SMSF in Australia?",
      answer:
        "Setup usually includes choosing individual trustees or a corporate trustee, preparing a trust deed, registering the fund with the ATO, opening a fund bank account, arranging an electronic service address and creating an investment strategy. Assets must be held in the fund's name. Check the current ATO setup steps before you act.",
      paragraphs: [
        "With individual trustees, each member is generally a trustee, and a single-member fund needs two trustees. With a corporate trustee, each member is generally a director, and directors need a director identification number. Some state laws limit how many individual trustees a trust can have.",
        "The fund must meet Australian super fund residency rules to access tax concessions. Keep fund assets separate from personal assets. This summary is not a complete setup checklist and is not a recommendation to use either trustee structure.",
      ],
    },
    {
      id: "ongoing-compliance",
      heading: "What ongoing compliance does an SMSF trustee have?",
      answer:
        "Trustees must keep accurate records, keep fund assets separate from personal assets, follow the trust deed and super law, notify the ATO of certain changes, and lodge the SMSF annual return. The fund generally needs an annual independent audit even if no contributions or payments were made. Rules change, so check current ATO guidance.",
      paragraphs: [
        "Annual work can include valuing assets, preparing financial statements, recording contributions and pensions, and reporting events such as transfer balance account changes where those rules apply. Contribution caps and other thresholds change. Check the current ATO rates rather than relying on a figure in a general article.",
        "MS Accountants helps with SMSF accounting and compliance, including contributions, pensions, records, lodgements and tax positions. The service does not recommend investments.",
      ],
    },
    {
      id: "annual-audit",
      heading: "Why does an SMSF need an annual audit?",
      answer:
        "An approved SMSF auditor must audit the fund each year. The auditor must be registered with ASIC and independent of the fund. Appoint the auditor no later than 45 days before the annual return is due, and finish the audit before you lodge. The auditor examines the financial statements and assesses compliance with superannuation law.",
      paragraphs: [
        "Before the audit starts, trustees must provide a statement of financial position and an operating statement for the previous financial year. If the auditor asks for more information, the ATO states that it must be provided within 14 days of the request.",
        "The auditor must give the trustees the audit report, advise of any breaches, and report certain contraventions to the ATO. An accountant who prepares the fund records is not a substitute for that independent auditor.",
      ],
    },
    {
      id: "compare-stages",
      heading: "How do setup, compliance and audit differ?",
      answer:
        "Setup creates the fund, trustee structure, deed, registrations and bank account. Ongoing compliance is the trustee work of records, contributions, reporting and lodgements. The annual audit is an independent check of the financial statements and super-law compliance. Each stage has different duties, and none of them is investment advice.",
      paragraphs: [
        "A fund can be set up correctly and still fail a later compliance or audit step if records, ownership or lodgements are incomplete. Treat the three stages as a sequence, then check the current ATO pages for the year in question.",
      ],
    },
    {
      id: "smsf-work",
      heading: "What SMSF work does MS Accountants handle?",
      answer:
        "From Suite 70, Level 1, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137, MS Accountants assist with SMSF setup, accounting and compliance, including contributions, pensions, records, lodgements and tax planning. The assistance provided by MS Accountants does not include recommendations on investments to be made by the SMSF, or the audit of the annual financial report of the SMSF, but MS Accountants can recommend to the SMSF investment advisors and auditors with whom MS Accountants have had longstanding working relationships.",
      paragraphs: [
        "MS Accountants serve clients based anywhere in Australia (and clients based overseas) who can transmit an e-mail to them through the “Contact” tab of this website, or phone them at 02 97394837 or at 0410 588536 (which is Dr Sridaran’s mobile phone number).",
      ],
    },
  ],
  table: {
    caption: "SMSF setup, compliance and audit compared",
    headers: ["Stage", "Main purpose", "Typical trustee focus"],
    rows: [
      [
        "Setup",
        "Create a fund that can operate under tax and super law.",
        "Trustee structure, trust deed, ATO registration, bank account, electronic service address and investment strategy.",
      ],
      [
        "Ongoing compliance",
        "Keep the fund's records, reporting and lodgements in order each year.",
        "Contributions, pensions, asset records, valuations, ATO notifications and the SMSF annual return.",
      ],
      [
        "Annual audit",
        "Have an independent approved auditor examine the accounts and super-law compliance.",
        "Appoint the auditor on time, provide the statements, and finish the audit before lodging the return.",
      ],
    ],
  },
  faqs: [
    {
      question: "Does every SMSF need an annual audit?",
      answer:
        "Yes. The ATO states that an audit is required even if no contributions or payments are made in the financial year. The audit must be complete before the SMSF annual return is lodged. Appoint an approved auditor within the published timeframe.",
    },
    {
      question: "Can the fund's accountant also be the SMSF auditor?",
      answer:
        "The auditor must be independent. The ATO states that the auditor should not audit a fund in which they hold a financial interest, or where they have a close personal or business relationship with members or trustees. Check the SMSF auditor register.",
    },
    {
      question: "Does MS Accountants recommend SMSF investments?",
      answer:
        "No. The published SMSF service covers accounting and compliance, including contributions, pensions, records, lodgements and tax positions. It does not recommend investments. Trustees remain responsible for the fund investment decisions and records.",
    },
    {
      question: "Where is the MS Accountants office?",
      answer: "The office is Suite 70, Level 1, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137. Call 02 9739 4837.",
    },
  ],
  sources: [
    {
      title: "Self-managed super funds",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf",
    },
    {
      title: "Before you start an SMSF",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/before-you-start-an-smsf",
    },
    {
      title: "Setting up an SMSF",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/setting-up-an-smsf",
    },
    {
      title: "Choose your SMSF trustee structure",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/setting-up-an-smsf/choose-your-smsf-trustee-structure",
    },
    {
      title: "SMSF administration and reporting",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/smsf-administration-and-reporting",
    },
    {
      title: "Your SMSF auditor",
      href: "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/self-managed-super-funds-smsf/smsf-administration-and-reporting/your-smsf-auditor",
    },
  ],
  related: [
    { href: "/services/self-managed-super", label: "Self-Managed Super" },
    { href: "/services", label: "All services" },
    { href: "/contact", label: "Book a conversation" },
  ],
};

export const answerHubs = [atoDisputesHub, smsfHub] as const;

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function hubGraph(hub: AnswerHub) {
  const pageUrl = `${site.url}${hub.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: hub.title,
        description: hub.description,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        author: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: site.name,
        },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: site.name,
        },
        datePublished: hub.published,
        dateModified: hub.modified,
        image: `${site.url}${hub.image}`,
        inLanguage: "en-AU",
        citation: hub.sources.map((source) => source.href),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: hub.breadcrumb, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: hub.faqs.map((item) => ({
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
}
