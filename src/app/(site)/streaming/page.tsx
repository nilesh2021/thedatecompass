import type { Metadata } from "next";
import SiloHubPage from "@/components/silo/SiloHubPage";
import { streamingHub } from "@/data/streaming/hub";
import { streamingSilo } from "@/data/streaming/platforms";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(streamingHub, "website");

export default function StreamingHubRoute() {
  return <SiloHubPage silo={streamingSilo} hub={streamingHub} />;
}
