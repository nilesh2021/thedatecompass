import { notFound } from "next/navigation";
import {
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";
import { australiaMilffinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "milffinder";
const offer = getAustraliaReviewOffer(SLUG);

export const metadata = australiaReviewMetadata(SLUG, "MilfFinder");

export default function MilfFinderAustraliaReviewPage() {
  if (!offer) {
    notFound();
  }

  return <AustraliaReviewDocument offer={offer} faqs={australiaMilffinderFaqs} />;
}