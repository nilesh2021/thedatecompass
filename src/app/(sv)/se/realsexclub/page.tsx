import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("sweden");

export const metadata = realSexClubCountryMetadata(page);

export default function SwedenRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
