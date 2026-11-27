import LocalCountryHub, { localHubMetadata } from "@/components/country/common/LocalCountryHub";

export const metadata = localHubMetadata("fr");

export default function FrenchHubPage() {
  return <LocalCountryHub slug="fr" />;
}
