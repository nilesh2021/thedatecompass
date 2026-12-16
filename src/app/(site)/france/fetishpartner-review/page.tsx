import { notFound } from "next/navigation";
import {
  FranceReviewDocument,
  franceReviewMetadata,
  getFranceReviewOffer,
} from "@/components/country/france/franceReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "fetishpartner";
const PAGE_PATH = "/france/fetishpartner-review";
const offer = getFranceReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = franceReviewMetadata(SLUG, "FetishPartner");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <FranceReviewDocument offer={offer} faqs={faqs} />;
}
