import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("finland");

export const metadata = realSexClubCountryMetadata(page);

export default function FinlandRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
