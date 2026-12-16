import { notFound } from "next/navigation";
import {
  CanadaReviewDocument,
  canadaReviewMetadata,
  getCanadaReviewOffer,
} from "@/components/country/canada/canadaReviewShared";
import { canadaManfinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "manfinder";
const offer = getCanadaReviewOffer(SLUG);

export const metadata = canadaReviewMetadata(SLUG, "Manfinder");

export default function ManfinderCanadaReviewPage() {
  if (!offer) {
    notFound();
  }

  return <CanadaReviewDocument offer={offer} faqs={canadaManfinderFaqs} />;
}