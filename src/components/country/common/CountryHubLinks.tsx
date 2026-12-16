import Link from "next/link";
import { getReadyNicheHubsForCountry } from "@/data/seo/seoNicheHubs";
import { getReadySeoBestLists } from "@/data/seo/seoBestLists";
import {
  HUB_COUNTRY_LINKS,
  getHubGuideLinks,
  getHubReviewLinks,
  localHubForEnglishHub,
  type HubLink,
  type HubSlug,
} from "@/lib/countryHubs";

const chipClass =
  "inline-flex rounded-full border border-[#ff2d87]/35 bg-[#141a3d] px-4 py-2.5 text-sm font-bold tracking-wide text-cream transition hover:bg-[#ff2d87] hover:text-white";

function LinkGroup({ title, links }: { title: string; links: HubLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className="mt-8">
      <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-cream/70">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={chipClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CountryHubLinks({
  hub,
  countryName,
}: {
  hub: HubSlug;
  countryName: string;
}) {
  const localHub = localHubForEnglishHub(hub);
  const guides = getHubGuideLinks(hub);
  const reviews = getHubReviewLinks(hub);
  const otherHubs = HUB_COUNTRY_LINKS.filter((link) => link.slug !== hub);
  const nicheHubs: HubLink[] = getReadyNicheHubsForCountry(hub).map((entry) => ({
    href: entry.path,
    label: `${entry.niche} dating`,
  }));
  const bestLists: HubLink[] = getReadySeoBestLists()
    .filter((entry) => entry.country === hub)
    .map((entry) => ({
      href: entry.path,
      label: entry.h1,
    }));
  const headingId = `${hub}-hub-links`;

  return (
    <section
      aria-labelledby={headingId}
      className="relative border-t border-white/10 bg-[#0c1230] px-6 py-14 font-display text-cream sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff2d87]">
          Local guides
        </p>
        <h2 id={headingId} className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {countryName} dating guides and reviews
        </h2>
        {localHub ? (
          <p className="mt-4 text-sm text-cream/75">
            Also in the local language:{" "}
            <Link
              href={`/${localHub.slug}`}
              hrefLang={localHub.hreflang}
              className="font-bold text-[#ff2d87] underline-offset-4 hover:underline"
            >
              {localHub.label}
            </Link>
          </p>
        ) : null}
        <LinkGroup title={`Niche hubs for ${countryName}`} links={nicheHubs} />
        <LinkGroup title={`Best lists for ${countryName}`} links={bestLists} />
        <LinkGroup title={`Guides for ${countryName}`} links={guides} />
        <LinkGroup title="Reviews" links={reviews} />
        <LinkGroup title="Other countries" links={otherHubs} />
      </div>
    </section>
  );
}
