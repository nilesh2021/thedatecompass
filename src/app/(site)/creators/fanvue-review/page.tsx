import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { creatorsSilo } from "@/data/creators/platforms";
import { fanvueReview } from "@/data/creators/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(fanvueReview, "article");

export default function FanvueReviewRoute() {
  return <SiloReviewPage silo={creatorsSilo} review={fanvueReview} />;
}
