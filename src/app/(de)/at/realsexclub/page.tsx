import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("austria");

export const metadata = realSexClubCountryMetadata(page);

export default function AustriaRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
