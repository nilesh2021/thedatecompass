import { notFound } from "next/navigation";
import {
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "transdate";
const PAGE_PATH = "/australia/transdate-review";
const offer = getAustraliaReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = australiaReviewMetadata(SLUG, "TransDate");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <AustraliaReviewDocument offer={offer} faqs={faqs} />;
}
