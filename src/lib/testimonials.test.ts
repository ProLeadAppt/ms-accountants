import { describe, expect, it } from "vitest";
import approvedBodies from "./approved-reference-bodies.json";
import { ORGANIZATION_ID, clientStoriesGraph } from "./schema";
import {
  clientStories,
  featuredStoryIds,
  getClientStory,
  getClientStoriesForService,
  storyChapters,
} from "./testimonials";

const retiredNames = [
  "Mr Ambi Thind",
  "Ms Neda Morris",
  "Ms Anne Truong",
  "Ms Manya Scheftsik",
];

const normalise = (value: string) => value.replace(/\s+/g, " ").trim();

describe("client testimonial proof corpus", () => {
  it("matches all approved source bodies, allowing only display whitespace", () => {
    for (const [id, body] of Object.entries(approvedBodies)) {
      expect(normalise(getClientStory(id)!.fullQuote)).toBe(normalise(body));
    }
  });

  it("keeps Kanini legal coordination outside operational and CFO proof", () => {
    const kanini = getClientStory("srinivasan-karunakaran")!;
    expect(kanini.fullQuote).toContain("not at all with respect to any operational matters");
    expect(kanini.excerpt).toContain("not at all with respect to any operational matters");
    expect(kanini.serviceSlugs).toEqual([]);
    expect(getClientStoriesForService("business-cfo-advisory")).not.toContain(kanini);
    expect(kanini.chapter).toBe("entity-establishment");
    expect(getClientStoriesForService("tax-compliance-returns").map(s => s.id)).toContain("poomahal-kumar");
  });
  it("contains the 30 approved references with unique IDs", () => {
    expect(clientStories).toHaveLength(30);
    expect(new Set(clientStories.map((story) => story.id)).size).toBe(clientStories.length);
    expect(getClientStory("ken-su")?.name).toBe("Ms Jian He Su (Ken)");
  });

  it("preserves Jayne and Prashanthan's approved words and document-body dates", () => {
    const jayne = getClientStory("jayne-hyde")!;
    const prashanthan = getClientStory("prashanthan-ranjan")!;
    expect(jayne).toMatchObject({ name: "Ms Jayne Hyde", location: "Sydney", date: "26 September 2026" });
    expect(prashanthan).toMatchObject({ name: "Mr Prashanthan Ranjan", location: "Sydney", date: "28 July 2026" });
    expect(jayne.fullQuote).toBe(approvedBodies["jayne-hyde"]);
    expect(prashanthan.fullQuote).toBe(approvedBodies["prashanthan-ranjan"]);
    expect(jayne.fullQuote).toContain("they should strives to serve their clients");
    for (const story of [jayne, prashanthan]) {
      expect(story.role).toBeUndefined();
      expect(story.company).toBeUndefined();
      expect(story.serviceSlugs).toEqual([]);
      expect(story.chapter).toBe("personal-accounting-advice");
      expect(featuredStoryIds).not.toContain(story.id);
      expect(getClientStoriesForService("business-cfo-advisory")).not.toContain(story);
      expect(getClientStoriesForService("self-managed-super")).not.toContain(story);
    }
    expect(storyChapters.find((chapter) => chapter.id === "personal-accounting-advice")?.storyIds).toEqual([
      "jayne-hyde",
      "prashanthan-ranjan",
      "leonard-david-pauling",
      "rachel-jane-harvey",
    ]);
    const longView = storyChapters.find((chapter) => chapter.id === "long-view")!;
    expect(longView.storyIds).not.toContain(jayne.id);
    expect(longView.storyIds).not.toContain(prashanthan.id);
  });

  it("publishes Leonard's original approved reference with his sole attribution and document-body date", () => {
    const leonard = getClientStory("leonard-david-pauling")!;
    expect(leonard).toMatchObject({
      name: "Mr Leonard David Pauling",
      location: "Sydney",
      date: "28 July 2026",
      chapter: "personal-accounting-advice",
      serviceSlugs: [],
    });
    expect(leonard.fullQuote).toBe(approvedBodies["leonard-david-pauling"]);
    expect(leonard.role).toBeUndefined();
    expect(leonard.company).toBeUndefined();
    expect(JSON.stringify(leonard)).not.toContain("Danielle");
    expect(featuredStoryIds).not.toContain(leonard.id);
  });

  it("publishes Rachel's exact approved personal accounting reference", () => {
    const rachel = getClientStory("rachel-jane-harvey")!;
    expect(rachel).toMatchObject({ name: "Ms Rachel Jane Harvey", location: "Sydney", date: "28 July 2026", chapter: "personal-accounting-advice", serviceSlugs: [] });
    expect(rachel.fullQuote).toBe(approvedBodies["rachel-jane-harvey"]);
    expect(rachel.role).toBeUndefined();
    expect(rachel.company).toBeUndefined();
    expect(featuredStoryIds).not.toContain(rachel.id);
    expect(JSON.stringify(clientStoriesGraph(clientStories))).toContain("Client reference from Ms Rachel Jane Harvey");
  });

  it("publishes Iynkaran Maheswaran's exact approved long-view reference", () => {
    const iynkaran = getClientStory("iynkaran-maheswaran")!;
    expect(iynkaran).toMatchObject({ name: "Iynkaran Maheswaran", location: "Sydney", date: "December 2026", chapter: "long-view", serviceSlugs: [] });
    expect(iynkaran.fullQuote).toBe(approvedBodies["iynkaran-maheswaran"]);
    expect(iynkaran.role).toBeUndefined();
    expect(iynkaran.company).toBeUndefined();
    expect(featuredStoryIds).not.toContain(iynkaran.id);
    expect(JSON.stringify(clientStoriesGraph(clientStories))).toContain("Client reference from Iynkaran Maheswaran");
    expect(storyChapters.find((chapter) => chapter.id === "long-view")?.storyIds.at(-1)).toBe(iynkaran.id);
  });

  it("publishes Leo Carr's exact approved reference with his supplied role", () => {
    const leo = getClientStory("leo-carr")!;
    expect(leo).toMatchObject({
      name: "Leo Carr",
      role: "Founder and director of ABZ Investments Pty Ltd",
      location: "Sydney",
      date: "December 2026",
      chapter: "difficult-matters",
      serviceSlugs: [],
    });
    expect(leo.fullQuote).toBe(approvedBodies["leo-carr"]);
    expect(leo.fullQuote).toContain("28 years ago");
    expect(leo.fullQuote).toContain("Sridaran’s dedication");
    expect(leo.fullQuote).toContain("accountants—apart from Sridaran, and his firm, MS Accountants—that I will choose");
    expect(leo.company).toBeUndefined();
    expect(featuredStoryIds).not.toContain(leo.id);
    expect(JSON.stringify(clientStoriesGraph(clientStories))).toContain("Client reference from Leo Carr");
  });

  it("publishes P Rogers in Chapter 01 with approved attribution and no extra identifiers", () => {
    const rogers = getClientStory("p-rogers")!;
    expect(rogers).toMatchObject({ name: "P Rogers", location: "NSW", date: "23 November 2026", chapter: "difficult-matters", serviceSlugs: [] });
    expect(rogers.fullQuote).toBe(approvedBodies["p-rogers"]);
    expect(rogers.role).toBeUndefined();
    expect(rogers.company).toBeUndefined();
    expect(featuredStoryIds).not.toContain(rogers.id);
    const chapter = storyChapters.find(c => c.id === "difficult-matters")!;
    expect(chapter.storyIds).toHaveLength(8);
    expect(chapter.storyIds.at(-1)).toBe("leo-carr");
    expect(chapter.storyIds).toContain(rogers.id);
    const graph = JSON.stringify(clientStoriesGraph(clientStories));
    expect(graph).toContain("Client reference from P Rogers");
  });

  it("keeps every excerpt inside its approved full reference", () => {
    for (const story of clientStories) {
      expect(normalise(story.fullQuote)).toContain(normalise(story.excerpt));
      expect(story.fullQuote.length).toBeGreaterThanOrEqual(story.excerpt.length);
    }
  });

  it("preserves Satyendra and Raguharan's approved bodies, attribution and limited service relevance", () => {
    const satyendra = getClientStory("vallipuram-satyendra")!;
    const raguharan = getClientStory("raguharan-kathiresu")!;
    expect(satyendra).toMatchObject({ name: "Mr Vallipuram Satyendra", location: "Sydney and Colombo", date: "7 October 2026", chapter: "long-view" });
    expect(raguharan).toMatchObject({ name: "Dr Raguharan Kathiresu", company: "NQ Geriatrics Pty Ltd", location: "Townsville", date: "24 July 2026", chapter: "business-side" });
    expect(satyendra.fullQuote).toBe(approvedBodies["vallipuram-satyendra"]);
    expect(raguharan.fullQuote).toBe(approvedBodies["raguharan-kathiresu"]);
    expect(satyendra.fullQuote).toContain("Coopers & Lybrand");
    expect(satyendra.fullQuote).toContain("PricewaterhouseCoopers “PwC”");
    expect(satyendra.fullQuote).not.toContain("PriceWaterhouseCoopers");
    expect(raguharan.fullQuote).toContain("anyone apart them");
    expect(satyendra.role).toBeUndefined();
    expect(raguharan.role).toBeUndefined();
    expect(satyendra.serviceSlugs).toEqual(["tax-advisory-planning"]);
    expect(raguharan.serviceSlugs).toEqual(["tax-compliance-returns"]);
    expect(getClientStoriesForService("tax-advisory-planning")).toContain(satyendra);
    expect(getClientStoriesForService("tax-compliance-returns")).toContain(raguharan);
    expect(getClientStoriesForService("business-cfo-advisory")).not.toContain(raguharan);
    expect(featuredStoryIds).not.toContain(satyendra.id);
    expect(featuredStoryIds).not.toContain(raguharan.id);
  });

  it("requires complete public attribution and forbids client logos", () => {
    for (const story of clientStories) {
      expect(story.name).toBeTruthy();
      expect(story.approvalStatus).toBe("approved");
      expect(story.useLogo).toBe(false);
      expect(story.source).toBeTruthy();
      expect(story.sourceType).toMatch(/client-reference|client-email|client-supplied-text/);
    }
  });

  it("applies Sri's three editorial corrections to full references and relevant excerpts", () => {
    const subramaniam = getClientStory("subramaniam-nirmalananda")!;
    expect(subramaniam.fullQuote).toContain("his own firm, MS Accountants, which as I remember happened around early 2010, at North Strathfield");
    const raguharan = getClientStory("raguharan-kathiresu")!;
    for (const copy of [raguharan.fullQuote, raguharan.excerpt]) {
      expect(copy).toContain("anyone apart them");
      expect(copy).toContain("Sridaran’s team at MS Accountants serves as almost an");
      expect(copy).not.toContain("any one apart them");
      expect(copy).not.toContain("Sridaran’s team at MS Accountants serve as almost an");
    }
  });

  it("keeps Subramaniam distinct from Logan and retains the quote date and personal/professional distinction", () => {
    const story = getClientStory("subramaniam-nirmalananda")!;
    const logan = getClientStory("logan-nirmalananda")!;
    expect(story).toMatchObject({ name: "Dr Subramaniam Nirmalananda", location: "Strathfield", date: "6 October 2026", chapter: "difficult-matters" });
    expect(story).not.toBe(logan);
    expect(story.fullQuote).toBe(approvedBodies["subramaniam-nirmalananda"]);
    expect(story.fullQuote.split("\n\n")).toHaveLength(3);
    expect(story.fullQuote).toContain("in the capacity of a friend (not in any professional capacity of his)");
    expect(story.fullQuote).toContain("I appointed Sridaran, and his firm, MS Accountants, as my accountants about five years ago");
    expect(story.excerpt).toBe("an appointment which Sridaran discharged at a very high level of proficiency, ensuring that audit did not result in a single finding by the ATO that was adverse to me or any of the businesses in which I had a controlling ownership interest");
    expect(story.serviceSlugs).toEqual(["tax-disputes-ato"]);
    expect(story.role).toBeUndefined();
    expect(story.company).toBeUndefined();
    expect(getClientStoriesForService("tax-disputes-ato")).toContain(story);
    expect(featuredStoryIds).not.toContain(story.id);
    expect(storyChapters.find(chapter => chapter.id === "long-view")?.storyIds).not.toContain(story.id);
  });

  it("contains no retired website testimonials", () => {
    const corpus = JSON.stringify(clientStories);
    for (const name of retiredNames) expect(corpus).not.toContain(name);
  });

  it("preserves the approved identity corrections", () => {
    const amarjit = getClientStory("amarjit-singh-thind");
    expect(amarjit?.name).toBe("Mr Amarjit Singh Thind");
    expect(amarjit?.fullQuote).toContain("man for all seasons");
    expect(amarjit?.excerpt).toContain("man for all seasons");
    const murali = getClientStory("murali-pitchai");
    expect(murali?.company).toBe("HTC Global Services");
    expect(murali?.role).toBe("CFO - ROW (Rest of the world)");
    expect(murali?.date).toBe("30 July 2026");
    expect(murali?.sourceType).toBe("client-email");
    expect(murali?.source).toBe("Murali Pitchai approval email - 30 July 2026");
    expect(murali?.fullQuote).toBe(
      "Dr. Sridaran and his team at MS Accountants have been our trusted advisors for all our accounting, taxation, and compliance requirements across Australasia (Australia and New Zealand) for more than ten consecutive years. Throughout this long-standing association, they have consistently delivered services of the highest professional standard, demonstrating exceptional reliability, technical expertise, and responsiveness. What distinguishes Dr. Sridaran and his team is their ability to work seamlessly with our finance and operations teams, most of whom are based in Chennai, India. Their proactive approach, clear communication, and deep understanding of our business have enabled them to integrate effortlessly with our organization. In many respects, we regard MS Accountants as an extension of our own team rather than an external professional firm. Dr. Sridaran and the team at MS Accountants have consistently exceeded our expectations. Best Wishes.",
    );

    const facilio = getClientStory("krishnamoorthi-rangasamy");
    expect(facilio?.fullQuote).toContain("MS Accountants has been our trusted partner");
    expect(facilio?.fullQuote).toContain("Sridaran's attention to detail");
    expect(facilio?.fullQuote).toContain("compliance standpoint");
    expect(facilio?.fullQuote).not.toContain("MS Accountant has");
    expect(facilio?.fullQuote).not.toContain("Sridharan");
    expect(facilio?.fullQuote).not.toContain("stand point");

    const daniel = getClientStory("daniel-jones");
    expect(daniel?.name).toBe("Daniel Jones");
    expect(daniel?.company).toBe("The DAN JONES Label Pty Ltd");
    expect(JSON.stringify(daniel)).not.toContain("Daniel Robert Jones");

    const logan = getClientStory("logan-nirmalananda");
    expect(logan?.role).toBe("CEO");
    expect(logan?.company).toBe("AEQURA");
  });

  it("preserves the three new references without manufacturing a rating or outcome", () => {
    expect(normalise(getClientStory("shanthini-tambimuttu")!.fullQuote)).toBe(
      "Sridaran was a good friend of my late husband’s, and my late husband and I have known Sridaran for nearly 40 years, since 1987, when Sridaran, and my late husband and I, were living and working in Port Moresby, the capital of Papua New Guinea. Even as far back as then, my late husband considered Sridaran to be an accountant who displayed promise. Sridaran and his firm, MS Accountants, have served as my accountants from the very inception of his firm in February 2010, and, throughout that long period that they have served me, I have always found Sridaran to be highly reliable, professional, and respectful, and his team of staff at MS Accountants to bear those same attributes.",
    );
    expect(getClientStory("daniel-jones")?.fullQuote).toBe(
      "For at least four consecutive years up to now, Sridaran has both been a friend and an adviser to me in relation to tax and legal matters applicable to myself personally and my businesses, even at times my businesses were facing some severe problems (during the Covid pandemic). During that same period, Sridaran’s firm, MS Accountants, has been the accountants of myself and my business, a responsibility which that firm, as has Sridaran, always discharged at a high standard. I have always found Sridaran and his team at MS Accountants to be professionals who are both “people” that one can very easily relate to and professionals whose competence that one can entirely rely on.",
    );
    const dinah = getClientStory("dinah-eldridge");
    expect(dinah?.fullQuote).toBe(
      "⭐⭐⭐⭐⭐\n\nI am pleased to recommend Dr Sridaran whom I consulted regarding an accumulated income tax issue. His firm, MS Accountants, appointed as my accountants, managed this matter with exceptional expertise. This issue had been a significant concern for me over an extended period, and I have been thoroughly impressed by Dr Sridaran’s reliability, kindness and unwavering professionalism.",
    );
    expect(dinah?.fullQuote).toContain("⭐⭐⭐⭐⭐");
    expect(dinah?.fullQuote).not.toContain("Australian Taxation Office");
  });

  it("does not invent a date or location for Priyantha Cooray", () => {
    const story = getClientStory("priyantha-cooray");
    expect(story?.name).toBe("Mr Priyantha Cooray");
    expect(story?.role).toBe("Director");
    expect(story?.company).toBe("Opt-Us Holdings Pty Ltd");
    expect(story?.date).toBeUndefined();
    expect(story?.location).toBeUndefined();
  });

  it("uses only approved stories in each editorial chapter", () => {
    const storyIds = new Set(clientStories.map((story) => story.id));
    const chapterIds = storyChapters.flatMap((chapter) => chapter.storyIds);
    for (const chapter of storyChapters) {
      expect(chapter.storyIds.length).toBeGreaterThan(0);
      for (const id of chapter.storyIds) expect(storyIds.has(id)).toBe(true);
    }
    expect(chapterIds).toHaveLength(clientStories.length);
    expect(new Set(chapterIds).size).toBe(clientStories.length);
    expect(storyChapters.find((chapter) => chapter.id === "difficult-matters")?.storyIds).toContain(
      "dinah-eldridge",
    );
    expect(storyChapters.find((chapter) => chapter.id === "long-view")?.storyIds).toContain(
      "shanthini-tambimuttu",
    );
    expect(storyChapters.find((chapter) => chapter.id === "business-side")?.storyIds).toContain(
      "daniel-jones",
    );
  });

  it("maps relevant proof to every service without inventing service-specific claims", () => {
    const slugs = [
      "tax-advisory-planning",
      "tax-disputes-ato",
      "tax-compliance-returns",
      "business-cfo-advisory",
      "self-managed-super",
    ];
    for (const slug of slugs) {
      const stories = getClientStoriesForService(slug);
      expect(stories.length).toBeGreaterThan(0);
      expect(stories.length).toBeLessThanOrEqual(3);
    }
    expect(getClientStoriesForService("tax-disputes-ato").map((story) => story.id)).toEqual([
      "bianca-fletcher",
      "priyantha-cooray",
      "subramaniam-nirmalananda",
    ]);
    expect(getClientStoriesForService("tax-advisory-planning").map((story) => story.id)).toEqual([
      "qing-ouyang",
      "daniel-jones",
      "vallipuram-satyendra",
    ]);
  });

  it("has three distinct approved voices for the homepage proof rail", () => {
    expect(featuredStoryIds).toHaveLength(3);
    expect(new Set(featuredStoryIds).size).toBe(3);
    for (const id of featuredStoryIds) expect(getClientStory(id)).toBeDefined();
    expect(featuredStoryIds).toContain("murali-pitchai");
    expect(featuredStoryIds).toContain("daniel-jones");
  });

  it("publishes every reference as a quotation without inferred ratings", () => {
    const graph = JSON.stringify(clientStoriesGraph(clientStories));
    const data = clientStoriesGraph(clientStories) as {
      "@graph": Array<{ itemListElement?: Array<{ item: Record<string, unknown> }> }>;
    };
    const items = data["@graph"].find((node) => node.itemListElement)?.itemListElement ?? [];
    expect(items).toHaveLength(clientStories.length);
    for (const entry of items) {
      expect(entry.item["@type"]).toBe("Quotation");
      expect(entry.item).toHaveProperty("text");
      expect(entry.item).toHaveProperty("creator");
      expect(entry.item.about).toEqual({ "@id": ORGANIZATION_ID });
      expect(entry.item).not.toHaveProperty("reviewBody");
      expect(entry.item).not.toHaveProperty("author");
      expect(entry.item).not.toHaveProperty("itemReviewed");
      expect(entry.item).not.toHaveProperty("reviewRating");
    }
    expect(graph).toContain(`"numberOfItems":${clientStories.length}`);
    expect(graph).toContain('"Client reference from Daniel Jones"');
    expect(graph).toContain('"@type":"Quotation"');
    expect(graph).not.toContain('"@type":"Review"');
    expect(graph).not.toContain("reviewBody");
    expect(graph).not.toContain("reviewRating");
    expect(graph).not.toContain("aggregateRating");
    expect(graph).not.toContain("itemReviewed");
    expect(graph).toContain("Ms Jian He Su (Ken)");
    expect(graph).toContain('"Client reference from Ms Jayne Hyde"');
    expect(graph).toContain('"Client reference from Mr Prashanthan Ranjan"');
  });
});
