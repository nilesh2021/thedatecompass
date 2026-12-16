import { notFound } from "next/navigation";
import {
  UkReviewDocument,
  ukReviewMetadata,
  getUkReviewOffer,
} from "@/components/country/uk/ukReviewShared";
import { ukMilffinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "milffinder";
const offer = getUkReviewOffer(SLUG);

export const metadata = ukReviewMetadata(SLUG, "MilfFinder");

export default function MilfFinderUkReviewPage() {
  if (!offer) {
    notFound();
  }

  return <UkReviewDocument offer={offer} faqs={ukMilffinderFaqs} />;
}