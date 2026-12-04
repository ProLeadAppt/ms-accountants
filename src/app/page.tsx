import { DraftReviewNotice, isDraftReview } from "@/components/layout/DraftReviewNotice";
import { Hero } from "@/components/sections/Hero";
import { ClientProofRail } from "@/components/proof/ClientProofRail";
import { Statement } from "@/components/sections/Statement";
import { MissionPrinciples } from "@/components/sections/MissionPrinciples";
import { ServiceList } from "@/components/sections/ServiceList";
import { PeopleAct } from "@/components/sections/PeopleAct";
import { ProofAct } from "@/components/sections/ProofAct";
import { HowRail } from "@/components/sections/HowRail";
import { ConversationAct } from "@/components/sections/ConversationAct";

// Seven acts: hook → thesis → the work → the people → proof → how → act.
// Scheme rhythm: dark → cream → paper → cream → dark → paper → red.
const homeDraftItems = ["ATO guide link under the Tax Disputes service card"] as const;

export default function HomePage() {
  return (
    <>
      <Hero notice={isDraftReview() ? <DraftReviewNotice items={homeDraftItems} /> : undefined} />
      <ClientProofRail />
      <Statement />
      <MissionPrinciples />
      <ServiceList />
      <PeopleAct />
      <ProofAct />
      <HowRail />
      <ConversationAct />
    </>
  );
}
