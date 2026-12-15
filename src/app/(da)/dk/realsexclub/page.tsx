import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("denmark");

export const metadata = realSexClubCountryMetadata(page);

export default function DenmarkRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
