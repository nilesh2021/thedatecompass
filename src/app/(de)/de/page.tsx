import LocalCountryHub, { localHubMetadata } from "@/components/country/common/LocalCountryHub";

export const metadata = localHubMetadata("de");

export default function GermanHubPage() {
  return <LocalCountryHub slug="de" />;
}
