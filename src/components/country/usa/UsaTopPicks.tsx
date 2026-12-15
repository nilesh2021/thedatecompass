import Image from "next/image";
import { Sparkles } from "lucide-react";
import UsaAffiliateLink from "@/components/country/usa/UsaAffiliateLink";
import { USA_VISIT_BUTTON } from "@/components/country/usa/usaButtons";
import { USA_TOP_PICK_SLUGS, type UsaOffer } from "@/data/usaOffers";

type UsaTopPicksProps = {
  offers: UsaOffer[];
};

/**
 * Highlighted shortlist above the category filters. Uses the same offers,
 * names, key-focus text and tracked affiliate links as the cards below.
 */
export default function UsaTopPicks({ offers }: UsaTopPicksProps) {
  const picks = USA_TOP_PICK_SLUGS.map((slug) =>
    offers.find((offer) => offer.slug === slug),
  ).filter((offer): offer is UsaOffer => Boolean(offer));

  if (picks.length === 0) return null;

  return (
    <section
      aria-label="Top 3 picks"
      className="relative px-6 pb-2 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl rounded-3xl border border-brand-rose/40 bg-gradient-to-b from-brand-rose/[0.12] via-white/[0.04] to-white/[0.02] p-4 shadow-[0_16px_48px_rgba(255,45,135,0.14)] sm:p-6 lg:p-8">
        <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-rose-soft">
          <Sparkles size={14} aria-hidden />
          Top 3 picks
        </p>

        <ul className="mt-4 grid gap-4 lg:grid-cols-3 lg:gap-6">
          {picks.map((offer) => (
            <li
              key={offer.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1230]/70 p-4 sm:p-5"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-white/20 bg-ink-soft">
                  <Image
                    src={offer.image}
                    alt=""
                    fill
                    sizes="64px"
                    quality={70}
                    loading="eager"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-rose px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white">
                    <Sparkles size={11} aria-hidden />
                    Top Pick
                  </span>
                  <p className="mt-1 truncate font-serif text-xl font-bold text-white">
                    {offer.name}
                  </p>
                </div>
              </div>

              <p className="mt-3 flex-1 text-base leading-snug text-white/80">
                {offer.keyFocus ?? offer.category}
              </p>

              <div className="mt-4">
                <UsaAffiliateLink
                  href={offer.href}
                  offerName={offer.name}
                  placement="top_picks"
                  className={USA_VISIT_BUTTON}
                >
                  {`Visit ${offer.name}`}
                </UsaAffiliateLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
