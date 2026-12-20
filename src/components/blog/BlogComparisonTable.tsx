import AffiliateCta from "@/components/affiliate/AffiliateCta";
import { listAffiliateOffers } from "@/data/affiliateOfferRegistry";
import {
  formatLocalizedGeos,
  localizedOfferCopy,
} from "@/data/blog/offerCopy";
import type { BlogLocale, BlogUiCopy } from "@/data/blog/types";
import { getGoHref } from "@/lib/affiliateUrl";

export default function BlogComparisonTable({
  slugs,
  geos,
  page,
  copy,
  locale,
  country,
}: {
  slugs: readonly string[];
  geos: readonly string[];
  page: string;
  copy: BlogUiCopy;
  locale: BlogLocale;
  country?: string;
}) {
  const offers = listAffiliateOffers({ slugs }).filter((offer) =>
    geos.length === 0
      ? true
      : offer.geos.some((geo) => geos.includes(geo)),
  );

  if (offers.length === 0) return null;

  return (
    <section>
      <h2 className="font-serif text-3xl font-bold text-white">
        {copy.tableHeading}
      </h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/[0.04] text-white/70">
            <tr>
              <th className="px-4 py-3 font-semibold">{copy.tableName}</th>
              <th className="px-4 py-3 font-semibold">{copy.tableBestFor}</th>
              <th className="px-4 py-3 font-semibold">{copy.tableAvailability}</th>
              <th className="px-4 py-3 font-semibold">{copy.tableCta}</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offer) => (
              <tr key={offer.slug} className="border-t border-white/10">
                <td className="px-4 py-3 font-semibold text-white">{offer.name}</td>
                <td className="px-4 py-3 text-white/70">
                  {localizedOfferCopy(offer, locale).bestFor}
                </td>
                <td className="px-4 py-3 text-white/70">
                  {formatLocalizedGeos(offer.geos, locale)}
                </td>
                <td className="px-4 py-3">
                  <AffiliateCta
                    href={getGoHref(offer.slug)}
                    placement="inline-table"
                    offerName={offer.name}
                    country={country}
                    page={page}
                    className="font-semibold text-[#ff2d87] underline-offset-4 hover:underline"
                  >
                    {copy.visit}
                  </AffiliateCta>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
