import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("norway");

export const metadata = realSexClubCountryMetadata(page);

export default function NorwayRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
