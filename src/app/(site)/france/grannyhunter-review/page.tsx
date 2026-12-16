import { notFound } from "next/navigation";
import {
  FranceReviewDocument,
  franceReviewMetadata,
  getFranceReviewOffer,
} from "@/components/country/france/franceReviewShared";
import { getRemainingReviewFaqs } from "@/data/countries/remainingReviewEnrichment";

const SLUG = "grannyhunter";
const PAGE_PATH = "/france/grannyhunter-review";
const offer = getFranceReviewOffer(SLUG);
const faqs = getRemainingReviewFaqs(PAGE_PATH)!;

export const metadata = franceReviewMetadata(SLUG, "Grannyhunter");

export default function Page() {
  if (!offer || !faqs) {
    notFound();
  }

  return <FranceReviewDocument offer={offer} faqs={faqs} />;
}
