import type { Metadata } from "next";
import SiloVersusPage from "@/components/silo/SiloVersusPage";
import { streamingSilo } from "@/data/streaming/platforms";
import { bellesaPlusVsAdultTime } from "@/data/streaming/versus";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(
  bellesaPlusVsAdultTime,
  "article",
);

export default function BellesaPlusVsAdultTimeRoute() {
  return <SiloVersusPage silo={streamingSilo} content={bellesaPlusVsAdultTime} />;
}
