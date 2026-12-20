import Link from "next/link";
import SiloCta from "@/components/silo/SiloCta";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import {
  fillName,
  formatSiloRating,
  siloPathLang,
  siloPlatformCopy,
} from "@/data/silo/helpers";
import type { SiloConfig, SiloLabels } from "@/data/silo/types";

/**
 * Every platform of the silo side by side: best for, GEO availability,
 * billing model, the silo's highlight column and a tracked CTA (the silo's
 * table placement).
 */
export default function SiloComparisonTable({
  silo,
  labels,
  caption,
  highlightId,
  fallbackCountry,
  showRank = false,
}: {
  silo: SiloConfig;
  labels: SiloLabels;
  caption: string;
  /** Platform reviewed on the current page; its row is marked. */
  highlightId?: string;
  fallbackCountry?: string;
  showRank?: boolean;
}) {
  const rows = [...silo.platforms].sort((a, b) => a.rank - b.rank);

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[54rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-white/15 text-white/60">
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.platform}
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.bestFor}
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.geo}
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.billing}
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.highlight}
            </th>
            <th scope="col" className="py-3 font-semibold">
              {labels.table.action}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((platform) => {
            const copy = siloPlatformCopy(platform, labels.locale);
            const current = platform.id === highlightId;
            const detailLang = siloPathLang(silo, platform.detailHref);

            return (
              <tr
                key={platform.id}
                className={`border-b border-white/10 align-top ${current ? "bg-[#ff2d87]/[0.07]" : ""}`}
              >
                <th scope="row" className="py-4 pr-4 font-semibold text-white">
                  {showRank ? (
                    <span className="mr-1.5 text-[#ff8aa8]">
                      #{platform.rank}
                    </span>
                  ) : null}
                  {platform.name}
                  <div className="mt-1 text-xs font-medium text-white/55">
                    {formatSiloRating(platform.rating, labels.locale)}/5
                  </div>
                  <div className="mt-2 text-xs">
                    {current ? (
                      <span className="font-semibold text-[#ff8aa8]">
                        {labels.table.current}
                      </span>
                    ) : (
                      <Link
                        href={platform.detailHref}
                        hrefLang={
                          detailLang === labels.locale ? undefined : detailLang
                        }
                        className={seoLinkClass}
                      >
                        {fillName(labels.table.review, platform.name)}
                      </Link>
                    )}
                  </div>
                </th>
                <td className="py-4 pr-4 text-white/70">{copy.bestFor}</td>
                <td className="py-4 pr-4 text-white/70">
                  {copy.geoAvailability}
                </td>
                <td className="py-4 pr-4 text-white/70">{copy.billingModel}</td>
                <td className="py-4 pr-4 text-white/70">{copy.highlight}</td>
                <td className="py-4">
                  <SiloCta
                    href={platform.goHref}
                    offerName={platform.name}
                    placement={silo.placements.table}
                    fallbackCountry={fallbackCountry}
                    variant="small"
                  >
                    {fillName(labels.table.visit, platform.name)}
                  </SiloCta>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
