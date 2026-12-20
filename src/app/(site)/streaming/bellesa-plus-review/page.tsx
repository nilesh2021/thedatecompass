import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { streamingSilo } from "@/data/streaming/platforms";
import { bellesaPlusReview } from "@/data/streaming/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(
  bellesaPlusReview,
  "article",
);

export default function BellesaPlusReviewRoute() {
  return <SiloReviewPage silo={streamingSilo} review={bellesaPlusReview} />;
}
