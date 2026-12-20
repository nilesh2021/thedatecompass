import type { Metadata } from "next";
import CreatorReviewPage from "@/components/creators/CreatorReviewPage";
import { creatorLabelsEn } from "@/data/creators/labels";
import { flirtbateReview } from "@/data/creators/reviews";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

export const metadata: Metadata = buildCreatorMetadata(
  flirtbateReview,
  "article",
);

export default function FlirtbateReviewRoute() {
  return <CreatorReviewPage review={flirtbateReview} labels={creatorLabelsEn} />;
}
