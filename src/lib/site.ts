// ---------------------------------------------------------------------------
// MS Accountants, site configuration & content
// Source of truth: WEBSITE-COPY-AND-BUILD-SPEC.md (sections 3 to 10).
// [[PLACEHOLDER]] = real-world fact to be supplied by the client (spec §9).
// ---------------------------------------------------------------------------

export const site = {
  name: "MS Accountants",
  tagline: "A boutique Sydney tax & accounting firm.",
  credentialLine: "Led by Dr Maheswaran Sridaran · Chartered Accountant · Lawyer · Registered Tax Agent · PhD in Australian tax law (Macquarie University)",
  url: "https://www.msaccountants.com.au",
  cta: "Book a conversation with Dr Sridaran",
  ctaHref: "/contact",
  footerTrust:
    "A boutique Sydney firm led by a chartered accountant and lawyer who also holds a doctorate in Australian tax law and has spent his career on the hardest tax questions. His team builds every file. He reviews every one.",
  contact: {
    phone: "02 9739 4837",
    phoneHref: "tel:+61297394837",
    mobile: "0410 588 536",
    mobileHref: "tel:+61410588536",
    fax: "02 8078 6640",
    email: "m.sridaran@msaccountants.com.au",
    emailHref: "mailto:m.sridaran@msaccountants.com.au",
    officeAddress: "Suite 70, WOTSO WorkSpace, 5 George Street, North Strathfield NSW 2137",
    postalAddress: "P O Box 2194, Hornsby Westfield Post Office, Hornsby NSW 1635",
    // Structured form of officeAddress above, for schema.org PostalAddress and
    // for NAP consistency across directory citations. Must stay in step with
    // officeAddress. The PO box is deliberately not modelled: Google matches
    // citations on the physical premises, and a PO box in the address graph
    // splits the NAP signal.
    officeAddressParts: {
      streetAddress: "Suite 70, WOTSO WorkSpace, 5 George Street",
      addressLocality: "North Strathfield",
      addressRegion: "NSW",
      postalCode: "2137",
      addressCountry: "AU",
    },
    // E.164 forms, taken from the tel: hrefs above. schema.org expects the
    // international form even though the site displays the local one.
    phoneE164: "+61297394837",
    mobileE164: "+61410588536",
  },
} as const;

/**
 * Plain who, what, where and how to contact. Built only from facts already
 * on the site. The phone is the main number. The mobile is a second contact.
 * Existing claim sentences are left as they are.
 */
export const firmAnswer = `${site.name} is a tax and accounting firm in ${site.contact.officeAddressParts.addressLocality}, Sydney. Dr Maheswaran Sridaran leads the firm. The work covers tax planning, tax disputes, tax returns, business advice and self-managed super funds. Call ${site.contact.phone}. The mobile number ${site.contact.mobile} is a second way to call. The office is ${site.contact.officeAddress}.`;

/**
 * Homepage questions. Answers reuse facts already published on the site.
 * FAQPage schema is built only from this list, and only on the homepage.
 */
export const homeFaqs = [
  {
    question: "What is MS Accountants?",
    answer: firmAnswer,
  },
  {
    question: "Who leads MS Accountants?",
    answer:
      "Dr Maheswaran Sridaran leads the firm. He is a chartered accountant, lawyer, registered tax agent, and PhD in Australian tax law.",
  },
  {
    question: "What work does MS Accountants do?",
    answer:
      "The work covers tax planning, tax disputes, tax returns, business advice and self-managed super funds.",
  },
  {
    question: "Where is the MS Accountants office?",
    answer: `The office is ${site.contact.officeAddress}.`,
  },
  {
    question: "How can I contact MS Accountants?",
    answer: `Call ${site.contact.phone}. The mobile number ${site.contact.mobile} is a second way to call. You can also email ${site.contact.email}.`,
  },
  {
    question: "Who reviews the work at MS Accountants?",
    answer:
      "The team prepares the work. Dr Sridaran personally reviews the quality on every engagement.",
  },
] as const;

/**
 * Services index questions. Answers reuse the published service list and
 * the existing review line. FAQPage schema is built only from this list.
 */
export const servicesFaqs = [
  {
    question: "What services does MS Accountants offer?",
    answer:
      "Tax Advisory and Planning; Tax Disputes, Investigations and Litigation; Tax Compliance and Returns; Business and CFO Advisory; and Self-Managed Super.",
  },
  {
    question: "What does tax advisory and planning cover?",
    answer:
      "The hard questions: capital gains, restructures, succession, transaction tax. Studied to doctoral level, applied to your situation.",
  },
  {
    question: "What does tax disputes work cover?",
    answer:
      "Audits, complex investigations, litigation. Your accountant is also a lawyer, so your case is argued by someone qualified to run it all the way.",
  },
  {
    question: "What does tax compliance and returns cover?",
    answer:
      "Every return, every obligation, handled accurately and on time. The published list includes income tax returns, BAS, IAS, FBT, GST, payroll tax, land tax and workers compensation insurance declarations.",
  },
  {
    question: "What does business and CFO advisory include?",
    answer:
      "Outsourced CFO support, due diligence before an acquisition, financial statements and forecasts, and the accounting treatment of a transaction. Dr Sridaran reviews the work.",
  },
  {
    question: "What SMSF work does MS Accountants handle?",
    answer:
      "MS Accountants helps with self-managed superannuation fund compliance, including contributions, pensions, records, lodgements and tax positions. The service focuses on the fund accounting and compliance obligations rather than investment recommendations.",
  },
  {
    question: "Who reviews each engagement?",
    answer:
      "Every engagement passes under Dr Sridaran personally, a chartered accountant who is also a lawyer that specialises in Australian tax law.",
  },
] as const;

export const directorProfile = {
  homeCredential:
    "Led by Dr Maheswaran Sridaran, chartered accountant, lawyer, registered tax agent, and PhD in Australian tax law.",
  aboutCredential:
    "Led by Dr Maheswaran Sridaran, chartered accountant, lawyer, registered tax agent, PhD Australian tax law (Macquarie University).",
  teaching:
    "He taught Australian tax law and commercial law at Macquarie University, Sydney, the third largest university in Sydney, where students chose him as “The most knowledgeable teacher in their chosen field”, an award made by the university.",
} as const;

// Quantified credential stats (spec §1), Quinn-style "value" band.
export const valueStats = [
  { figure: "PhD", unit: "in tax law", label: "Doctoral-level expertise in Australian tax law" },
  { figure: "CA", unit: "+ lawyer", label: "A chartered accountant who is also a lawyer" },
  { figure: "45+", unit: "years", label: "Across more than five countries, the last 25 in Australia" },
  { figure: "1", unit: "director", label: "Every file that leaves the firm passes across Dr Sridaran's desk" },
] as const;

export const missionPrinciples = {
  eyebrow: "How the firm works",
  heading: "Timely care, responsible judgement, and work the team can be proud of.",
  paragraphs: [
    "Ours is a professional services firm that seeks to always employ the best staff, staff who are committed to serving all our clients to the highest standard (irrespective of the stations of our clients). To provide our staff a working environment in which they have access to all the resources they need for optimally serving our clients, we must generate sufficient profits to fulfil the commitments we owe to all our stakeholders: all our clients, staff, suppliers, government, community, and owners.",
    "Our clients and our staff are our most important assets. We will always do our utmost to provide our clients timely care, which is responsible, constructive, and respectful. We will never charge our clients a fee they cannot sustain. Through our unfailing adherence to these principles, we strive to ensure that all our staff can rightly feel proud of their work, and thereby find their voice.",
  ],
  values: [
    "Trustworthiness",
    "Responsibility",
    "Professionalism",
    "Teamwork",
    "Learning from the work",
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Client stories", href: "/client-stories" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

// Borrowed-authority band (spec §3)
export const authorityItems = [
  "Australian Financial Review",
  "The Sydney Morning Herald",
  "Macquarie University",
  "UNSW",
  "McKell Institute",
  "Chifley Research Centre",
] as const;

// Published-thinking strip: show what he has written, not only where he is
// cited. Titles are verbatim and real (AFR/SMH op-eds + the book); ordered to
// lead with fairness and the willingness to question the received view.
export const publications = [
  {
    title: "Tax reforms for the best and fairest",
    outlet: "Australian Financial Review",
    year: "2008",
    href: "https://researchers.mq.edu.au/en/publications/tax-reforms-for-the-best-and-fairest/",
  },
  {
    title: "High Court gets it right on GST",
    outlet: "Australian Financial Review",
    year: "2008",
    href: "https://researchers.mq.edu.au/en/publications/high-court-gets-it-right-on-gst/",
  },
  {
    title: "There's a different way to view takeover concerns",
    outlet: "Australian Financial Review",
    year: "2007",
    href: "https://researchers.mq.edu.au/en/publications/theres-a-different-way-to-view-takeover-concerns/",
  },
  {
    title: "Tax agents deserve a better deal",
    outlet: "Australian Financial Review",
    year: "2007",
    href: "https://researchers.mq.edu.au/en/publications/tax-agents-deserve-a-better-deal/",
  },
  {
    title: "Top universities serve students first",
    outlet: "The Sydney Morning Herald",
    year: "2008",
    href: "https://researchers.mq.edu.au/en/publications/top-universities-serve-students-first/",
  },
] as const;

export const book = {
  title: "Are Capital Gains Equitably Taxed in Australia?",
  detail: "His first book, published in 2012.",
} as const;

// His published voice, single source of truth. Rendered as the Act II thesis's
// single red emphasis (Statement.tsx) and reused verbatim by VoicePullQuote on
// inner pages.
export const voiceQuote = {
  text: "Are Capital Gains Equitably Taxed in Australia?",
  attribution: "Dr Maheswaran Sridaran · his first book, 2012",
} as const;

// Credential-translation grid (spec §3)
export const credentialCards = [
  {
    title: "A doctorate in Australian tax law.",
    body: "His doctorate looked past how Australia taxes capital gains to whether it taxes them fairly, or whether the rules quietly treat equals unequally. The same expensive questions arise when a business sells, restructures, or passes to the next generation, and the ATO's hardest positions on them are familiar ground here, not new research.",
  },
  {
    title: "A chartered accountant who is also a lawyer.",
    body: "Most accountants stop where the law begins. Dr Sridaran does not. He holds the complete complement of skills to handle any tax problem at every level, from the day-to-day advice through to complex tax-authority investigations and litigation.",
  },
  {
    title: "Over 45 years, across more than five countries.",
    body: "Mostly with two of the Big Four, the last 25 in Australia. You get that seniority applied to your file directly, without big-firm overhead, handoffs, or a rotating cast of account managers.",
  },
  {
    title: "Taught Australian tax law and commercial law. Published in the AFR and SMH. Wrote the book.",
    body: "If your accountant can teach the law, publish on it nationally, and argue it when it is tested, they can explain your position clearly enough for you to act, and defend it when it counts.",
  },
] as const;

export type HelpItem = { term: string; desc: string } | string;

/** Answer-first section rendered on the service page. Descriptive only. */
export type ServiceTopic = {
  heading: string;
  paragraphs: readonly string[];
  link?: { href: string; label: string };
};

/**
 * Visible question and answer. FAQPage schema is built only from this list,
 * and only on pages that render it.
 */
export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  navTitle: string;
  teaserTitle: string;
  teaserBlurb: string;
  flagship?: boolean;
  title: string;
  tagline: string;
  intro: string[];
  answer?: { question: string; body: string; link: { href: string; label: string } };
  topics?: readonly ServiceTopic[];
  faqs?: readonly ServiceFaq[];
  helpHeading: string;
  help: HelpItem[];
  note?: string;
  why: string;
  image?: string;
};

export const servicesPageDescription =
  "Tax advisory and planning; disputes, investigations and litigation; compliance; CFO advisory; and SMSF compliance. Five disciplines, led by a chartered accountant who is also a lawyer, with Dr Sridaran reviewing every engagement personally.";

export const services: Service[] = [
  {
    slug: "tax-advisory-planning",
    navTitle: "Tax Advisory & Planning",
    teaserTitle: "Tax Advisory & Planning",
    teaserBlurb:
      "The hard questions: capital gains, restructures, succession, transaction tax. Studied to doctoral level, applied to your situation.",
    flagship: true,
    title: "Tax Advisory & Planning",
    tagline: "The expensive questions deserve the deepest expertise.",
    intro: [
      "Selling a business. Restructuring. Passing assets to the next generation. These are the moments where the tax bill is largest, and where a generalist working it out as they go can cost you more than they save.",
      "This is the work Dr Maheswaran Sridaran built his career on. His doctoral thesis examined how Australia taxes capital gains; his book asked the harder question still, whether it taxes them fairly. As both a chartered accountant and a lawyer, he reads the rules the way the courts do, not just the way the form does, and he has spent a career asking whether the rules, as written, produce the right answer. You feel that difference when your position is the one being tested.",
    ],
    answer: {
      question: "When should a business seek specialist tax advice?",
      body: "Seek advice before committing to a major sale, restructure or succession decision so the tax implications can be considered as part of the planning process.",
      link: { href: "/about", label: "Meet Dr Sridaran" },
    },
    // Draft for Sri: a standalone capital gains section. It restates the
    // capital gains work already listed below, and the thesis and book
    // already published on this site. No concession is named.
    topics: [
      {
        heading: "How does the firm assist with capital gains tax?",
        paragraphs: [
          "When a sale, restructure or succession raises a capital gains question, the firm reads the proposed transaction and sets out the issues it can see in the documents, before you commit.",
          "Dr Sridaran's doctoral thesis examined how Australia taxes capital gains. His book asked whether it taxes them fairly. That background informs the explanation. The firm does not promise a concession, a smaller gain, or any particular tax result.",
        ],
      },
    ],
    helpHeading: "What we help with",
    help: [
      {
        term: "Tax minimisation, federal and state",
        desc: "finding every legitimate way to reduce what you owe, across income tax, GST, payroll tax, land tax and more.",
      },
      {
        term: "Transaction tax, modelled before you commit",
        desc: "the tax consequences of a deal, sale or restructure worked out in advance, so there are no surprises after you sign.",
      },
      {
        term: "Capital gains",
        desc: "on business sales, asset disposals, restructures and succession. The hardest CGT positions are familiar ground here.",
      },
      {
        term: "Estate planning with tax built in",
        desc: "passing on wealth and assets in the way that protects the most value for the people you're passing it to.",
      },
      {
        term: "Valuation of company shares",
        desc: "defensible valuations for transactions, disputes and succession.",
      },
    ],
    why: "Dr Sridaran did not stop at applying the capital gains rules. He studied them to doctoral level, then published on whether they are even fair. When a question is hard enough to matter, that is the difference between a position you can defend and an expensive guess.",
    image: "/generated/tax-advisory-2.jpg",
  },
  {
    slug: "tax-disputes-ato",
    navTitle: "Tax Disputes, Investigations & Litigation",
    teaserTitle: "Tax Disputes, Investigations & Litigation",
    teaserBlurb:
      "Audits, complex investigations, litigation. Your accountant is also a lawyer, so your case is argued by someone qualified to run it all the way.",
    title: "Tax Disputes, Investigations & Litigation",
    tagline: "When the tax authorities come knocking, your accountant being a lawyer is your best defence.",
    intro: [
      "An audit. A complex investigation. A disputed assessment you need to fight, and may have to litigate. These are the moments where it pays to have someone who knows the law cold and is qualified to argue your case all the way, not hand you off to a barrister at the first sign of a courtroom.",
      "Dr Maheswaran Sridaran is a chartered accountant and a lawyer. He taught Australian tax law and commercial law at Macquarie University and led a national tax practice before founding MS Accountants. He does not just know the rules; he understands the reasoning behind them, and where that reasoning is weaker than it looks. Because he is qualified on both sides, your matter can go from the first audit query to the courtroom in the same hands. He has represented clients in tax disputes before the Administrative Appeals Tribunal and, with leave, the New South Wales District Court. That is what it takes to push back on the tax authorities and be taken seriously.",
    ],
    // Draft for Sri. Audits and objections restate help items already on
    // this page. Tax debt conversations are not in that list and need
    // confirmation before this wording is treated as published scope.
    topics: [
      {
        heading: "How does the firm assist with an ATO audit?",
        paragraphs: [
          "The firm reads the letter with you, lists the records it asks for, and manages the correspondence while the matter is open. Dr Maheswaran Sridaran, a chartered accountant and a lawyer, reviews the file.",
          "The firm does not predict what the ATO will decide. A general guide to checking the request and gathering records is linked below.",
        ],
        link: {
          href: "/blog/what-to-do-ato-audit-letter",
          label: "What to do when ATO correspondence arrives",
        },
      },
      {
        heading: "How does the firm assist with an objection?",
        paragraphs: [
          "The firm reads the assessment, assembles the records and explanations, and prepares the objection for lodgement. It then manages the correspondence that follows.",
          "The firm discusses the document with you before anything is lodged. It does not promise that an objection will change the assessment.",
        ],
      },
      {
        heading: "How does the firm assist with a tax debt conversation?",
        paragraphs: [
          "When correspondence is about an amount owed, the firm helps you read the notice, set the figures out clearly, and prepare for a conversation with the ATO about that debt.",
          "The firm does not agree payment terms for you, and it does not promise that the ATO will accept a proposal. Any agreement is the ATO's decision.",
        ],
      },
    ],
    helpHeading: "What we help with",
    help: [
      {
        term: "ATO and state revenue audits",
        desc: "guiding you through the process, managing the correspondence, and protecting your position from start to finish.",
      },
      {
        term: "Complex tax-authority investigations",
        desc: "handling the hard, high-stakes investigations the tax authorities reserve for the cases that matter, with a lawyer's eye on every step.",
      },
      {
        term: "Challenging assessments",
        desc: "building and arguing the case, through objections and appeals, when the tax office gets it wrong.",
      },
      {
        term: "Tax litigation",
        desc: "running the dispute through to the tribunals and the courts when it has to go that far, argued by someone qualified to do it.",
      },
      {
        term: "Private ruling applications",
        desc: "getting certainty from the ATO before you commit to a transaction, so you act with confidence rather than hope.",
      },
    ],
    why: "Arguing a tax position is part technical, part advocacy. Few accountants have taught the law, published on it, and argued the disputes; fewer still are also lawyers, qualified to take a matter all the way to litigation. Dr Sridaran is, and he has questioned in print whether the High Court, the Full Federal Court and the Commissioner got it right. The tax authority's position is not the last word; it is an argument, and arguments can be answered, and if necessary, litigated. You want someone who works that way before you respond, not after.",
    image: "/generated/tax-disputes-1.jpg",
  },
  {
    slug: "tax-compliance-returns",
    navTitle: "Tax Compliance & Returns",
    teaserTitle: "Tax Compliance & Returns",
    teaserBlurb: "Every return, every obligation, handled accurately and on time.",
    title: "Tax Compliance & Returns",
    tagline: "Every obligation, handled accurately and on time.",
    intro: [
      "Compliance is the part no one thanks you for, until it goes wrong. Late lodgements, missed obligations and small errors carry real cost. The job is to make all of it quiet and predictable, so you can stop thinking about it.",
      "At MS Accountants, routine work still passes under Dr Sridaran personally, a chartered accountant who is also a lawyer that specialises in Australian tax law. Even your compliance benefits from that standard.",
    ],
    helpHeading: "What we help with",
    help: [
      "Income tax returns",
      "Business activity statements (BAS)",
      "Instalment activity statements (IAS)",
      "Fringe benefits tax (FBT) returns",
      "Annual GST returns",
      "Payroll tax returns",
      "Land tax returns",
      "Workers' compensation insurance declarations",
    ],
    note: "More than ticking boxes: even clients who come to us only for compliance receive at least an hour of senior time each year on strategic issues, at no charge. Because the point of doing the returns is to spot the opportunities hiding in them.",
    why: "Accuracy is the floor, not the ceiling. Compliance here is the starting point, not the whole job. Your returns are prepared by a supervised, credentialled team, reviewed by Dr Sridaran, then read for the opportunities most people file away without noticing.",
    image: "/generated/tax-compliance-1.jpg",
  },
  {
    slug: "business-cfo-advisory",
    navTitle: "Business & CFO Advisory",
    teaserTitle: "Business & CFO Advisory",
    teaserBlurb:
      "The strategic financial support of an in-house CFO, without the headcount.",
    title: "Business & CFO Advisory",
    tagline: "An in-house CFO's judgement, without the headcount.",
    intro: [
      "Growing businesses hit a point where they need senior financial thinking, someone to weigh a major decision, scrutinise an acquisition, or raise finance, but aren't ready to carry a full-time chief financial officer.",
      "That's the gap MS Accountants fills for corporate clients in Sydney. From the North Strathfield office, we offer the assistance an in-house CFO would, grounded in over 45 years at the senior end of accounting and finance.",
    ],
    faqs: [
      {
        question: "What does business and CFO advisory include?",
        answer:
          "Outsourced CFO support, due diligence before an acquisition, financial statements and forecasts, and the accounting treatment of a transaction. Dr Sridaran reviews the work.",
      },
      {
        question: "Does the firm lend money or promise that finance will be approved?",
        answer:
          "No. The firm prepares financial information and coordinates with established loans professionals and banking contacts when clients need finance. It does not lend, and it does not promise that a lender will approve finance.",
      },
      {
        question: "Is this support available in Sydney?",
        answer:
          "Yes. The work is done from the firm's office in North Strathfield, Sydney.",
      },
    ],
    helpHeading: "What we help with",
    help: [
      {
        term: "Outsourced CFO support",
        desc: "the strategic financial management an in-house chief financial officer would provide, on demand.",
      },
      {
        term: "Due diligence for acquisitions",
        desc: "knowing exactly what you're buying before you buy it.",
      },
      {
        term: "Loan finance support and introductions",
        desc: "preparing financial information and coordinating with established loans professionals and banking contacts when clients need finance.",
      },
      {
        term: "Financial statements and forecasts",
        desc: "clear numbers you can actually make decisions on.",
      },
      {
        term: "Accounting policy and transaction treatment",
        desc: "getting the technical accounting right on the decisions that matter.",
      },
    ],
    why: "Does that calibre of financial judgement only come with a full-time hire? It does not. Dr Sridaran has sat at the senior end of global firms and advised property conglomerates, listed companies and financial services licensees. You get that judgement applied to your business, at boutique scale, with direct access to the principal.",
    image: "/generated/cfo-advisory-1.jpg",
  },
  {
    slug: "self-managed-super",
    navTitle: "Self-Managed Super",
    teaserTitle: "Self-Managed Super",
    teaserBlurb: "Your SMSF compliance work done properly.",
    title: "Self-Managed Superannuation",
    tagline: "Your SMSF compliance work done properly.",
    intro: [
      "A self-managed super fund gives you control, and a set of obligations that have to be met precisely. Contributions, pensions, records, lodgements, and tax positions all have to stand up to scrutiny.",
      "From its Sydney office in North Strathfield, MS Accountants handles SMSF compliance to the standard you'd expect from a firm led by a chartered accountant, lawyer, registered tax agent, and PhD in Australian tax law.",
    ],
    faqs: [
      {
        question: "Does SMSF work include investment advice?",
        answer:
          "No. The service covers the fund's accounting and compliance, including contributions, pensions, records, lodgements and tax positions. It does not recommend investments.",
      },
      {
        question: "Where is the SMSF compliance work done?",
        answer:
          "At the firm's office in North Strathfield, Sydney: Suite 70, WOTSO WorkSpace, 5 George Street. You can also call 02 9739 4837.",
      },
      {
        question: "Who reviews the SMSF file?",
        answer:
          "Dr Maheswaran Sridaran reviews every engagement. He is a chartered accountant, a lawyer and a registered tax agent, and he holds a PhD in Australian tax law.",
      },
    ],
    answer: {
      question: "What SMSF compliance work does MS Accountants handle?",
      body: "MS Accountants helps with self-managed superannuation fund compliance, including contributions, pensions, records, lodgements and tax positions. The service focuses on the fund’s accounting and compliance obligations rather than investment recommendations.",
      link: { href: "/about", label: "Meet Dr Sridaran" },
    },
    helpHeading: "What we help with",
    help: [
      {
        term: "SMSF compliance",
        desc: "handled by people who understand both the superannuation rules and the tax consequences behind them.",
      },
    ],
    why: "SMSF work is easy to treat as routine, which is exactly why funds get exposed. It sits where superannuation, tax and compliance meet, areas Dr Sridaran has worked across his entire career. Your fund is reviewed by someone who understands the whole position, not just one part of it.",
    image: "/generated/smsf-2.jpg",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export type TeamMember = {
  slug: string;
  name: string;
  /** Given name (or "Dr Sridaran") for compact contexts. */
  shortName: string;
  role: string;
  /** Full credential list, shown on the About roster. */
  credentials: readonly string[];
  /** Compact credential line for the homepage bench strip. */
  credentialShort: string;
  bio: string;
  /** Prior-firm pedigree, e.g. "EY, Sri Lanka". */
  lineage?: string;
  /** Year they joined MS Accountants. */
  joined?: string;
  /** Monogram initials shown until real photography lands. */
  initials: string;
  /** Slug of the person they report to. */
  reportsTo?: string;
  /** Path to an approved real portrait or client-authorised identity-preserving edit. */
  photo?: string;
  /** Client-approved work contact shown on the About roster. */
  email: string;
  /** The principal's featured treatment on the roster. */
  featured?: boolean;
};

export const team: readonly TeamMember[] = [
  {
    slug: "maheswaran-sridaran",
    name: "Dr Maheswaran Sridaran",
    shortName: "Dr Sridaran",
    role: "Director",
    credentials: ["PhD (Tax), Macquarie University", "LLB, Macquarie University", "Master of Taxation, UNSW", "Chartered Accountant", "Lawyer (admitted in NSW)", "Registered Tax Agent"],
    credentialShort: "CA · Lawyer · PhD (Tax)",
    bio: "A chartered accountant, lawyer, registered tax agent, and the holder of a doctorate in Australian tax law, with over 45 years across more than five countries, mostly with two of the Big Four, the last 25 in Australia. His doctoral thesis examined Australian capital gains tax; his first book asked whether capital gains are taxed equitably in Australia. He founded MS Accountants in 2010 and remains its sole director. Ask him what the firm rests on and he will not point to his own credentials. He will tell you a firm is only as good as the people it hires, which is why he hires carefully, and why every engagement that leaves the practice is reviewed by him first.",
    initials: "MS",
    photo: "/images/team/dr-maheswaran-sridaran-editorial.webp",
    email: "m.sridaran@msaccountants.com.au",
    featured: true,
  },
  {
      slug: "niroshi-rathnayakage",
      name: "Ms Niroshi Rathnayakage",
      shortName: "Niroshi",
      role: "Senior Accountant",
      credentials: ["CPA (Australia)", "Registered Tax Agent (Australia)", "BSc Management, University of Sri Jayewardenepura"],
      credentialShort: "CPA (Aust) · Registered Tax Agent",
      bio: "The senior accountant of the firm, with MS Accountants since 2013. Every accountant on the team works under Niroshi's direct supervision, and she reports only to Dr Sridaran. A CPA and a registered tax agent in her own right, she built her Australian tax experience across several firms after immigrating, on top of nearly a decade as an accountant in Sri Lanka, latterly with one of that country's largest fund managers. She began her career as an auditor at EY in Sri Lanka, holds a bachelor's degree in management from the University of Sri Jayewardenepura, and was formerly an associate member of the Institute of Chartered Accountants of Sri Lanka.",
      lineage: "EY, Sri Lanka",
      joined: "2013",
      initials: "NR",
      reportsTo: "maheswaran-sridaran",
      photo: "/images/team/niroshi-sewwandika-editorial.webp",
      email: "niroshi@msaccountants.com.au",
    },
    {
      slug: "anne-tran",
      name: "Ms Anne Tran",
      shortName: "Anne",
      role: "Practice Manager",
      credentials: ["Bachelor of Commerce (Accounting), Macquarie University"],
      credentialShort: "BCom (Accounting), Macquarie",
      bio: "The practice manager of the firm since 2024, responsible for everything administrative so the accountants can stay on client work; by design she carries out none of the client engagements herself. Anne's working career began in 1999 and includes founding her own branded garments business in greater Sydney, so she runs the firm's operations with an owner's eye. She holds a Bachelor of Commerce in accounting from Macquarie University and reports directly to Dr Sridaran.",
      joined: "2024",
      initials: "AT",
      reportsTo: "maheswaran-sridaran",
      photo: "/images/team/anne-tran-editorial.webp",
      email: "anne@msaccountants.com.au",
    },
    {
      slug: "lakshika-subramaniam",
      name: "Ms Lakshika Subramaniam",
      shortName: "Lakshika",
      role: "Accountant",
      credentials: ["CPA (Australia)", "ACMA, Chartered Institute of Management Accountants (UK)", "Registered BAS Agent", "Advanced Diploma in Business Administration, Association of Business Executives (UK)"],
      credentialShort: "CPA (Aust) · ACMA (UK) · BAS Agent",
      bio: "An accountant with the firm since 2024, bringing at least 15 years of working experience in Australia, preceded by many years in Sri Lanka in the commercial sector and in professional accounting firms, including EY. A CPA, an associate of the Chartered Institute of Management Accountants in the UK, and a registered BAS agent, Lakshika is currently studying to become a registered tax agent. She prepares compliance work for the firm's clients, largely independently, under Niroshi's supervision.",
      lineage: "EY, Sri Lanka",
      joined: "2024",
      initials: "LS",
      reportsTo: "niroshi-rathnayakage",
      photo: "/images/team/lakshika-subramaniam-editorial.webp",
      email: "lakshika.subramaniam@msaccountants.com.au",
    },
    {
      slug: "eshani-rathnayake",
      name: "Ms Eshani Rathnayake",
      shortName: "Eshani",
      role: "Assistant Accountant",
      credentials: ["CPA (Australia)", "ACA, Institute of Chartered Accountants of Sri Lanka", "BSc Accounting (Special, First Class), University of Sri Jayewardenepura"],
      credentialShort: "CPA (Aust) · ACA (Sri Lanka)",
      bio: "An assistant accountant with the firm since 2024, joining soon after immigrating to Australia. Eshani spent nearly ten years as an accountant across Sri Lanka, Jamaica, where she worked for KPMG, and the United Kingdom. She graduated with first-class honours in accounting from the University of Sri Jayewardenepura, widely regarded as Sri Lanka's preeminent university for business education, and is an associate member of the Institute of Chartered Accountants of Sri Lanka. Since arriving in Australia she has gained membership of CPA Australia and is studying for the Chartered Tax Adviser credential conferred by The Tax Institute. She prepares compliance work for the firm's clients under Niroshi's supervision.",
      lineage: "KPMG, Jamaica",
      joined: "2024",
      initials: "ER",
      reportsTo: "niroshi-rathnayakage",
      photo: "/images/team/eshani-rathnayake-editorial.webp",
      email: "eshani@msaccountants.com.au",
    },
    {
      slug: "lakshika-senaviratne",
      name: "Ms Lakshika Senaviratne",
      shortName: "Lakshika",
      role: "Assistant Accountant",
      credentials: ["Associate member, CPA Australia", "Master of Professional Accounting & Finance, Deakin University", "BSc Accounting & Finance (Special), Rajarata University, Sri Lanka"],
      credentialShort: "CPA Australia (Assoc.) · MPAF, Deakin",
      bio: "An assistant accountant with the firm since 2024, a couple of years after arriving in Australia. Lakshika worked for nearly ten years as an accountant in Sri Lanka, in the commercial sector and in professional accounting firms including EY. Since arriving in Australia she has added a Master of Professional Accounting & Finance from Deakin University to her bachelor's degree in accounting and finance from Rajarata University, Sri Lanka, and is completing the CPA Australia program. She prepares compliance work for the firm's clients under Niroshi's supervision.",
      lineage: "EY, Sri Lanka",
      joined: "2024",
      initials: "LS",
      reportsTo: "niroshi-rathnayakage",
      photo: "/images/team/lakshika-senaviratne-editorial.webp",
      email: "lakshika@msaccountants.com.au",
    },
] as const;

export function getTeamMember(slug: string): TeamMember | undefined {
  return team.find((m) => m.slug === slug);
}

// Collective proof lines for the homepage bench strip. Both claims are
// verbatim-verifiable against the resumes in docs/ (see memory/decisions.md
// entry 25 for the phrasing constraints).
export const teamCollective = {
  eyebrow: "The bench",
  heading: "He reviews every file. These are the people who build them.",
  hooks: [
    "Every accountant on the team came through EY or KPMG before arriving here.",
    "Every one of them holds, or is completing, the CPA Australia credential.",
  ],
  cta: "Meet the whole team",
  ctaHref: "/about#team",
} as const;

// The approved 2026 client-proof corpus lives in `testimonials.ts`. Keeping it
// separate from general site copy makes verbatim references easy to audit.

// Act VII promise headline + body, single source of truth. Rendered by
// ConversationAct (homepage, red crescendo) and PromiseBlock (inner pages).
export const promiseCopy = {
  headlineLead: "You hired the expert. You should",
  headlineEm: "get",
  headlineTail: "the expert",
  body: "Elsewhere, a partner wins the work and a junior does it. Here, Dr Sridaran reviews the quality on every engagement himself. That is the whole point of a boutique firm built on trustworthiness, responsibility, and professional care. The person whose name is on the door is the person on your file.",
} as const;

// Act VI "How it works" steps, single source of truth. Rendered by HowRail
// (homepage, compressed to one rail) and HowItWorks (inner pages, full detail).
export const howItWorksSteps = [
  {
    title: "You speak with the director.",
    body: "Not an account manager, and not a rotating cast. From the first conversation, you deal with Dr Sridaran.",
  },
  {
    title: "The position is modelled before you commit.",
    body: "The tax consequences of a sale or restructure are worked out in advance, as the courts would read them, with no surprises after you sign.",
  },
  {
    title: "He stays on the file.",
    body: "The team prepares the work; he signs off on all of it. Even compliance-only clients receive senior time on the strategic issues each year.",
  },
] as const;
