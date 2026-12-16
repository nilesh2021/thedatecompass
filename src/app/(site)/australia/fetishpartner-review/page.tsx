import { notFound } from "next/navigation";
import {
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "fetishpartner";
const PAGE_PATH = "/australia/fetishpartner-review";
const offer = getAustraliaReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = australiaReviewMetadata(SLUG, "FetishPartner");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <AustraliaReviewDocument offer={offer} faqs={faqs} />;
}
