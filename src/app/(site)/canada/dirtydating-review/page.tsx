import { notFound } from "next/navigation";
import {
  CanadaReviewDocument,
  canadaReviewMetadata,
  getCanadaReviewOffer,
} from "@/components/country/canada/canadaReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "dirtydating";
const PAGE_PATH = "/canada/dirtydating-review";
const offer = getCanadaReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = canadaReviewMetadata(SLUG, "DirtyDating");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <CanadaReviewDocument offer={offer} faqs={faqs} />;
}
