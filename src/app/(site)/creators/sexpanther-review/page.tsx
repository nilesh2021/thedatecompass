import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { creatorsSilo } from "@/data/creators/platforms";
import { sextPantherReview } from "@/data/creators/reviews";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(
  sextPantherReview,
  "article",
);

export default function SextPantherReviewRoute() {
  return <SiloReviewPage silo={creatorsSilo} review={sextPantherReview} />;
}
