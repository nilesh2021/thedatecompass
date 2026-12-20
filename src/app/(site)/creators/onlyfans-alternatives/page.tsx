import type { Metadata } from "next";
import SiloAlternativesPage from "@/components/silo/SiloAlternativesPage";
import { onlyfansAlternatives } from "@/data/creators/onlyfansAlternatives";
import { creatorsSilo } from "@/data/creators/platforms";
import { buildSiloMetadata } from "@/lib/siloMetadata";

export const metadata: Metadata = buildSiloMetadata(
  onlyfansAlternatives,
  "website",
);

export default function OnlyfansAlternativesRoute() {
  return (
    <SiloAlternativesPage silo={creatorsSilo} content={onlyfansAlternatives} />
  );
}
