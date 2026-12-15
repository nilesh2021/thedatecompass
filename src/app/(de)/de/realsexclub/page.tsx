import RealSexClubCountryLanding from "@/components/landing/RealSexClubCountryLanding";
import {
  getRealSexClubCountryPage,
  realSexClubCountryMetadata,
} from "@/data/realSexClubCountryPages";

const page = getRealSexClubCountryPage("germany");

export const metadata = realSexClubCountryMetadata(page);

export default function GermanyRealSexClubPage() {
  return <RealSexClubCountryLanding page={page} />;
}
