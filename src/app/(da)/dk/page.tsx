import LocalCountryHub, { localHubMetadata } from "@/components/country/common/LocalCountryHub";

export const metadata = localHubMetadata("dk");

export default function DanishHubPage() {
  return <LocalCountryHub slug="dk" />;
}
