import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("netherlands");

export const metadata = realSexClubCountryMetadata(page);

export default function NetherlandsRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
