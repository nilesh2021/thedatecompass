import { notFound } from "next/navigation";
import {
  FranceReviewDocument,
  franceReviewMetadata,
  getFranceReviewOffer,
} from "@/components/country/france/franceReviewShared";
import { franceManfinderFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "manfinder";
const offer = getFranceReviewOffer(SLUG);

export const metadata = franceReviewMetadata(SLUG, "Manfinder");

export default function ManfinderFranceReviewPage() {
  if (!offer) {
    notFound();
  }

  return <FranceReviewDocument offer={offer} faqs={franceManfinderFaqs} />;
}