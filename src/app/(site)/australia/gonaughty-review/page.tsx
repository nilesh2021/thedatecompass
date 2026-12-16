import { notFound } from "next/navigation";
import {
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";
import { australiaGonaughtyFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "gonaughty";
const offer = getAustraliaReviewOffer(SLUG);

export const metadata = australiaReviewMetadata(SLUG, "GoNaughty");

export default function GoNaughtyAustraliaReviewPage() {
  if (!offer) {
    notFound();
  }

  return <AustraliaReviewDocument offer={offer} faqs={australiaGonaughtyFaqs} />;
}