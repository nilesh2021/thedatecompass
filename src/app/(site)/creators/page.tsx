import type { Metadata } from "next";
import CreatorHubPage from "@/components/creators/CreatorHubPage";
import { creatorsHub } from "@/data/creators/hub";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

export const metadata: Metadata = buildCreatorMetadata(creatorsHub, "website");

export default function CreatorsHubRoute() {
  return <CreatorHubPage hub={creatorsHub} />;
}
