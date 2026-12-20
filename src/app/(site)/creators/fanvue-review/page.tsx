import type { Metadata } from "next";
import CreatorReviewPage from "@/components/creators/CreatorReviewPage";
import { creatorLabelsEn } from "@/data/creators/labels";
import { fanvueReview } from "@/data/creators/reviews";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

export const metadata: Metadata = buildCreatorMetadata(fanvueReview, "article");

export default function FanvueReviewRoute() {
  return <CreatorReviewPage review={fanvueReview} labels={creatorLabelsEn} />;
}
