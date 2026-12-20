import type { Metadata } from "next";
import SiloReviewPage from "@/components/silo/SiloReviewPage";
import { fourBasedReviewDe } from "@/data/creators/fourBasedDe";
import { creatorsSilo } from "@/data/creators/platforms";
import { buildSiloMetadata } from "@/lib/siloMetadata";

// Lives in the (de) route group so the root layout renders <html lang="de">.
export const metadata: Metadata = buildSiloMetadata(
  fourBasedReviewDe,
  "article",
);

export default function FourBasedErfahrungenRoute() {
  return <SiloReviewPage silo={creatorsSilo} review={fourBasedReviewDe} />;
}
