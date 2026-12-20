import Link from "next/link";
import CreatorCta from "@/components/creators/CreatorCta";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import {
  creatorPathLang,
  creatorPlatformCopy,
  creatorPlatforms,
  formatCreatorRating,
  type CreatorPlatformId,
} from "@/data/creators/platforms";
import { fillName, type CreatorLabels } from "@/data/creators/types";

/**
 * All five platforms side by side: best for, GEO availability, free signup
 * vs paid membership, standout feature and a tracked CTA
 * (placement creators_table).
 */
export default function CreatorComparisonTable({
  labels,
  caption,
  highlightId,
  fallbackCountry,
  showRank = false,
}: {
  labels: CreatorLabels;
  caption: string;
  /** Platform reviewed on the current page; its row is marked. */
  highlightId?: CreatorPlatformId;
  fallbackCountry?: string;
  showRank?: boolean;
}) {
  const rows = [...creatorPlatforms].sort((a, b) => a.rank - b.rank);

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
              {labels.table.signup}
            </th>
            <th scope="col" className="py-3 pr-4 font-semibold">
              {labels.table.standout}
            </th>
            <th scope="col" className="py-3 font-semibold">
              {labels.table.action}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((platform) => {
            const copy = creatorPlatformCopy(platform, labels.locale);
            const current = platform.id === highlightId;
            const detailLang = creatorPathLang(platform.detailHref);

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
                    {formatCreatorRating(platform.rating, labels.locale)}/5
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
                <td className="py-4 pr-4 text-white/70">{copy.signupModel}</td>
                <td className="py-4 pr-4 text-white/70">{copy.standout}</td>
                <td className="py-4">
                  <CreatorCta
                    href={platform.goHref}
                    offerName={platform.name}
                    placement="creators_table"
                    fallbackCountry={fallbackCountry}
                    variant="small"
                  >
                    {fillName(labels.table.visit, platform.name)}
                  </CreatorCta>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
