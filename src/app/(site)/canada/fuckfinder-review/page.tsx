import { notFound } from "next/navigation";
import {
  CanadaReviewDocument,
  canadaReviewMetadata,
  getCanadaReviewOffer,
} from "@/components/country/canada/canadaReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "fuckfinder";
const PAGE_PATH = "/canada/fuckfinder-review";
const offer = getCanadaReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = canadaReviewMetadata(SLUG, "FuckFinder");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <CanadaReviewDocument offer={offer} faqs={faqs} />;
}
