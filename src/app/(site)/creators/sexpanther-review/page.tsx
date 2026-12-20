import type { Metadata } from "next";
import CreatorReviewPage from "@/components/creators/CreatorReviewPage";
import { creatorLabelsEn } from "@/data/creators/labels";
import { sextPantherReview } from "@/data/creators/reviews";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

export const metadata: Metadata = buildCreatorMetadata(
  sextPantherReview,
  "article",
);

export default function SextPantherReviewRoute() {
  return (
    <CreatorReviewPage review={sextPantherReview} labels={creatorLabelsEn} />
  );
}
