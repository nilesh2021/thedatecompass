import { CompareMoreCountrySites, CountryHubBreadcrumb } from "@/components/country/common/CountryHubCrossLinks";

export function UsaHubBreadcrumb({
  currentPageLabel,
  className = "",
}: {
  currentPageLabel: string;
  className?: string;
}) {
  return (
    <CountryHubBreadcrumb
      hubPath="/usa"
      currentPageLabel={currentPageLabel}
      className={className}
    />
  );
}

export function CompareMoreUsaSites({ className = "" }: { className?: string }) {
  return <CompareMoreCountrySites hubPath="/usa" className={className} />;
}