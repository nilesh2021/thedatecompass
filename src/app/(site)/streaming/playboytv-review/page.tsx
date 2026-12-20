import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { streamingSilo } from "@/data/streaming/platforms";
import { playboyTvReview } from "@/data/streaming/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(playboyTvReview, "article");

export default function PlayboyTvReviewRoute() {
  return <SiloReviewPage silo={streamingSilo} review={playboyTvReview} />;
}
