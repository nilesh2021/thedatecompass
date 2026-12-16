import { notFound } from "next/navigation";
import {
  UkReviewDocument,
  ukReviewMetadata,
  getUkReviewOffer,
} from "@/components/country/uk/ukReviewShared";
import { ukTransdateFaqs } from "@/data/countries/batchReviewFaqs";

const SLUG = "transdate";
const offer = getUkReviewOffer(SLUG);

export const metadata = ukReviewMetadata(SLUG, "TransDate");

export default function TransDateUkReviewPage() {
  if (!offer) {
    notFound();
  }

  return <UkReviewDocument offer={offer} faqs={ukTransdateFaqs} />;
}