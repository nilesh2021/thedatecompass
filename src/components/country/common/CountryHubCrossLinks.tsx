"use client";

import Link from "next/link";
import { getHubCrossLink } from "@/lib/countryHubCrossLink";

const linkClass =
  "font-semibold text-brand-rose underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rose";

type CountryHubBreadcrumbProps = {
  hubPath: string;
  currentPageLabel: string;
  className?: string;
};

export function CountryHubBreadcrumb({
  hubPath,
  currentPageLabel,
  className = "",
}: CountryHubBreadcrumbProps) {
  const config = getHubCrossLink(hubPath);
  if (!config) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`border-b border-white/10 bg-ink px-6 py-4 sm:px-8 lg:px-12 ${className}`}
    >
      <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 text-sm text-white/75">
        <li>
          <Link href="/" className={`text-white/85 ${linkClass}`}>
            Home
          </Link>
        </li>
        <li aria-hidden className="text-white/30">
          /
        </li>
        <li>
          <Link href={config.hubPath} className={`text-white/85 ${linkClass}`}>
            {config.navLabel}
          </Link>
        </li>
        <li aria-hidden className="text-white/30">
          /
        </li>
        <li>
          <span className="font-medium text-white" aria-current="page">
            {currentPageLabel}
          </span>
        </li>
      </ol>
    </nav>
  );
}

type CompareMoreCountrySitesProps = {
  hubPath: string;
  className?: string;
};

export function CompareMoreCountrySites({
  hubPath,
  className = "",
}: CompareMoreCountrySitesProps) {
  const config = getHubCrossLink(hubPath);
  if (!config) return null;

  const headingId = `compare-more-${config.compareRegion.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <section
      className={`border-t border-white/10 px-6 py-10 sm:px-8 lg:px-12 ${className}`}
      aria-labelledby={headingId}
    >
      <p
        id={headingId}
        className="mx-auto max-w-3xl text-center text-base font-bold text-white"
      >
        Compare more {config.compareRegion} dating sites
      </p>
      <p className="mx-auto mt-3 max-w-3xl text-center text-base leading-relaxed text-white/75">
        Browse our full lineup of{" "}
        <Link href={config.hubPath} className={linkClass}>
          {config.anchorText}
        </Link>
        .
      </p>
    </section>
  );
}