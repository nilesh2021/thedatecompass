import { notFound } from "next/navigation";
import {
  buildAustraliaReviewFaqs,
  AustraliaReviewDocument,
  australiaReviewMetadata,
  getAustraliaReviewOffer,
} from "@/components/country/australia/australiaReviewShared";

const SLUG = "cheekycrush";
const offer = getAustraliaReviewOffer(SLUG);

export const metadata = australiaReviewMetadata(SLUG, "CheekyCrush");

export default function CheekyCrushAustraliaReviewPage() {
  if (!offer) {
    notFound();
  }

  return (
    <AustraliaReviewDocument
      offer={offer}
      faqs={buildAustraliaReviewFaqs(offer)}
    />
  );
}