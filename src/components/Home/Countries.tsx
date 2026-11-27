import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2, CheckCircle2, Clock3 } from "lucide-react";
import { availableCountries, countries } from "@/data/countries";
import { adultImages } from "@/data/adultOfferImages";
import { LOCAL_HUBS, type LocalHubInfo } from "@/lib/countryHubs";

const countryImages: Record<string, string> = {
  usa: adultImages.portraitD,
  germany: adultImages.stairs,
  australia: adultImages.portraitA,
  uk: adultImages.neon,
  canada: adultImages.gay,
  france: adultImages.portraitE,
  denmark: adultImages.portraitA,
};

function getFlagEmoji(countryCode: string) {
  return countryCode
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );
}

const comingSoonCountries = countries.filter((c) => !c.isAvailable);

const localHubByCountry: Record<string, LocalHubInfo> = Object.fromEntries(
  Object.values(LOCAL_HUBS).map((hub) => [hub.englishHub, hub]),
);

export default function Countries() {
  return (
    <section id="countries" className="bg-[#0c1230] py-16 font-display text-cream sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#ff2d87] flex items-center justify-center gap-2">
            <Globe2 size={14} />
            Countries
          </p>

          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Desire, mapped to your country
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-serif-accent text-xl italic text-cream/65">
            Live pages for adult dating and AI companions. More regions are
            warming up.
          </p>
        </div>

        <div
          className={`mt-10 grid gap-5 ${
            availableCountries.length === 1
              ? "mx-auto max-w-md"
              : availableCountries.length === 2
                ? "mx-auto max-w-3xl sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {availableCountries.map((country) => {
            return (
              <article
                key={country.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#ff2d87]/35 bg-[#141a3d] transition duration-500 hover:-translate-y-1 hover:border-[#ff2d87]"
              >
                <div className="relative h-48">
                  <Image
                    src={countryImages[country.slug] ?? adultImages.neon}
                    alt={`${country.name} adult dating`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141a3d] via-transparent to-black/20" />
                  <div className="absolute inset-0 bg-[#ff2d87]/0 mix-blend-multiply transition duration-500 group-hover:bg-[#ff2d87]/20" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ff2d87]/30 bg-[#ff2d87]/10 text-3xl">
                    {getFlagEmoji(country.code)}
                  </div>

                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#ff2d87]">
                    <CheckCircle2 size={14} />
                    Live
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold">{country.name}</h3>
                {localHubByCountry[country.slug] ? (
                  <Link
                    href={`/${localHubByCountry[country.slug].slug}`}
                    hrefLang={localHubByCountry[country.slug].hreflang}
                    className="mt-1 text-sm font-bold text-[#ff2d87] underline-offset-4 hover:underline"
                  >
                    {localHubByCountry[country.slug].label}
                  </Link>
                ) : null}

                <p className="mt-3 flex-1 text-sm leading-6 text-cream/65">
                  Compare dating offers across casual, gay dating, mature, and AI categories.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#ff2d87]/15 pt-5">
                  <div>
                    <p className="text-sm font-bold text-[#ff2d87]">
                      Offers live
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-cream/40">
                      Status
                    </p>
                  </div>

                  <Link
                    href={`/${country.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff2d87] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Explore
                    <ArrowRight size={15} />
                  </Link>
                </div>
                </div>
              </article>
            );
          })}
        </div>

        {comingSoonCountries.length > 0 && (
          <div className="mt-10 rounded-3xl border border-[#ff2d87]/30 bg-[#141a3d] p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Clock3 size={14} className="text-[#ff2d87]" />
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#ff2d87]">
                Coming soon
              </p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {comingSoonCountries.map((country) => (
                <li
                  key={country.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-[#ff2d87]/25 bg-[#0c1230] px-3 py-2 text-sm text-white/75"
                >
                  <span aria-hidden>{getFlagEmoji(country.code)}</span>
                  <span>{country.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
