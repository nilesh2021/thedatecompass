import type { Metadata } from "next";
import CreatorReviewPage from "@/components/creators/CreatorReviewPage";
import { fourBasedReviewDe } from "@/data/creators/fourBasedDe";
import { creatorLabelsDe } from "@/data/creators/labels";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

// Lives in the (de) route group so the root layout renders <html lang="de">.
export const metadata: Metadata = buildCreatorMetadata(
  fourBasedReviewDe,
  "article",
);

export default function FourBasedErfahrungenRoute() {
  return (
    <CreatorReviewPage review={fourBasedReviewDe} labels={creatorLabelsDe} />
  );
}
