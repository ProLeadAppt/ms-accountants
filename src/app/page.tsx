import { Hero } from "@/components/sections/Hero";
import { ClientProofRail } from "@/components/proof/ClientProofRail";
import { Statement } from "@/components/sections/Statement";
import { MissionPrinciples } from "@/components/sections/MissionPrinciples";
import { ServiceList } from "@/components/sections/ServiceList";
import { PeopleAct } from "@/components/sections/PeopleAct";
import { ProofAct } from "@/components/sections/ProofAct";
import { HowRail } from "@/components/sections/HowRail";
import { ConversationAct } from "@/components/sections/ConversationAct";
import { FaqSection } from "@/components/sections/FaqSection";
import { TaxGuides } from "@/components/sections/TaxGuides";
import { homeFaqs } from "@/lib/site";
import { faqPageGraph } from "@/lib/schema";

// Seven acts: hook, thesis, the work, the people, proof, how, act.
// Scheme rhythm: dark, cream, paper, cream, dark, paper, cream, red.
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageGraph("", homeFaqs)).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <ClientProofRail />
      <Statement />
      <MissionPrinciples />
      <ServiceList />
      <PeopleAct />
      <ProofAct />
      <HowRail />
      <FaqSection
        id="home-faqs"
        heading="What should you know about MS Accountants?"
        faqs={homeFaqs}
        scheme="paper"
      />
      <TaxGuides scheme="cream" />
      <ConversationAct />
    </>
  );
}
