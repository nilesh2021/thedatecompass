import { notFound } from "next/navigation";
import {
  CanadaReviewDocument,
  canadaReviewMetadata,
  getCanadaReviewOffer,
} from "@/components/country/canada/canadaReviewShared";
import { canadaMilffinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "milffinder";
const offer = getCanadaReviewOffer(SLUG);

export const metadata = canadaReviewMetadata(SLUG, "MilfFinder");

export default function MilfFinderCanadaReviewPage() {
  if (!offer) {
    notFound();
  }

  return <CanadaReviewDocument offer={offer} faqs={canadaMilffinderFaqs} />;
}