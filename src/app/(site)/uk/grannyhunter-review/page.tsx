import { notFound } from "next/navigation";
import {
  UkReviewDocument,
  ukReviewMetadata,
  getUkReviewOffer,
} from "@/components/country/uk/ukReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "grannyhunter";
const PAGE_PATH = "/uk/grannyhunter-review";
const offer = getUkReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = ukReviewMetadata(SLUG, "Grannyhunter");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <UkReviewDocument offer={offer} faqs={faqs} />;
}
