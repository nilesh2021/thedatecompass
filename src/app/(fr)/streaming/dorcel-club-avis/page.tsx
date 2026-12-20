import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { dorcelClubReviewFr } from "@/data/streaming/dorcelClubFr";
import { streamingSilo } from "@/data/streaming/platforms";
import { buildSiloMetadata } from "@/lib/siloMetadata";

// Lives in the (fr) route group so the root layout renders <html lang="fr">.
export const metadata: Metadata = buildSiloMetadata(
  dorcelClubReviewFr,
  "article",
);

export default function DorcelClubAvisRoute() {
  return <SiloReviewPage silo={streamingSilo} review={dorcelClubReviewFr} />;
}
