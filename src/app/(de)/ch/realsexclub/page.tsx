import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("switzerland");

export const metadata = realSexClubCountryMetadata(page);

export default function SwitzerlandRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
