import UsaAffiliateLink from "@/components/country/usa/UsaAffiliateLink";

type ClosingOffer = {
  slug: string;
  name: string;
  category: string;
  description?: string;
  href: string;
  featured?: boolean;
};

type ClosingCountry = "usa" | "germany" | "france" | "canada" | "australia" | "uk" | "denmark";

export default function CountryClosingCta({
  offers,
  country,
  eyebrow = "Ready to compare?",
  title,
  description,
  featuredLabel = "Featured",
  disclaimer = "18+ only. Sponsored links. Selecting an offer redirects you to an independent third-party provider site.",
}: {
  offers: ClosingOffer[];
  country: ClosingCountry;
  eyebrow?: string;
  title: string;
  description?: string;
  featuredLabel?: string;
  disclaimer?: string;
}) {
  const picks = [...offers]
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 3);

  return (
    <section
      aria-labelledby={`${country}-closing-heading`}
      className="border-t border-[#ff2d87]/15 py-14 sm:py-20"
      style={{
        background:
          "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(255,45,135,0.2), transparent 65%), #0c1230",
      }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff5ca3]">{eyebrow}</p>
          <h2
            id={`${country}-closing-heading`}
            className="mt-4 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {picks.map((offer) => (
            <li
              key={offer.slug}
              className={`flex flex-col rounded-2xl border bg-[#141a3d] p-5 ${
                offer.featured
                  ? "border-[#ff2d87] shadow-[0_12px_36px_rgba(255,45,135,0.25)]"
                  : "border-[#ff2d87]/30"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff8aa8]">
                  {offer.category}
                </span>
                {offer.featured ? (
                  <span className="rounded-full bg-[#ff2d87] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {featuredLabel}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-cream">{offer.name}</h3>
              {offer.description ? (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-cream/80">{offer.description}</p>
              ) : null}
              <div className="mt-auto pt-5">
                <UsaAffiliateLink
                  href={offer.href}
                  offerName={offer.name}
                  placement="lp_end"
                  country={country}
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#ff2d87] px-5 text-sm font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_8px_24px_rgba(255,45,135,0.3)] transition hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-cream/70">{disclaimer}</p>
      </div>
    </section>
  );
}
