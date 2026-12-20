import type { Metadata } from "next";
import CreatorAlternativesPage from "@/components/creators/CreatorAlternativesPage";
import { onlyfansAlternatives } from "@/data/creators/onlyfansAlternatives";
import { buildCreatorMetadata } from "@/lib/creatorsMetadata";

export const metadata: Metadata = buildCreatorMetadata(
  onlyfansAlternatives,
  "website",
);

export default function OnlyfansAlternativesRoute() {
  return <CreatorAlternativesPage content={onlyfansAlternatives} />;
}
