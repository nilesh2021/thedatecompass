import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { streamingSilo } from "@/data/streaming/platforms";
import { adultTimeReview } from "@/data/streaming/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(adultTimeReview, "article");

export default function AdultTimeReviewRoute() {
  return <SiloReviewPage silo={streamingSilo} review={adultTimeReview} />;
}
