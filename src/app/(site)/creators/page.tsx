import type { Metadata } from "next";
import SiloHubPage from "@/components/silo/SiloHubPage";
import { creatorsHub } from "@/data/creators/hub";
import { creatorsSilo } from "@/data/creators/platforms";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(creatorsHub, "website");

export default function CreatorsHubRoute() {
  return <SiloHubPage silo={creatorsSilo} hub={creatorsHub} />;
}
