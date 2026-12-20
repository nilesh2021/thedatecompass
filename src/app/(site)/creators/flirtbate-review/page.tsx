import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { creatorsSilo } from "@/data/creators/platforms";
import { flirtbateReview } from "@/data/creators/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(flirtbateReview, "article");

export default function FlirtbateReviewRoute() {
  return <SiloReviewPage silo={creatorsSilo} review={flirtbateReview} />;
}
