import { notFound } from "next/navigation";
import {
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";
import { australiaFuckfinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "fuckfinder";
const offer = getAustraliaReviewOffer(SLUG);

export const metadata = australiaReviewMetadata(SLUG, "FuckFinder");

export default function FuckFinderAustraliaReviewPage() {
  if (!offer) {
    notFound();
  }

  return <AustraliaReviewDocument offer={offer} faqs={australiaFuckfinderFaqs} />;
}