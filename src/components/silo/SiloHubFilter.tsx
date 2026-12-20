"use client";

import Link from "next/link";
import { useState } from "react";
import SiloAvailabilityNote from "@/components/silo/SiloAvailabilityNote";
import SiloCta from "@/components/silo/SiloCta";
import type {
  SiloPlatform,
  SiloRegionFilter,
  SiloResolvedNote,
} from "@/data/silo/types";

/** Id of the filter that shows every platform. */
const ALL_REGIONS = "all";

export type SiloHubCard = Pick<
  SiloPlatform,
  | "id"
  | "name"
  | "goHref"
  | "detailHref"
  | "detailLabel"
  | "rating"
  | "bestFor"
  | "geoPills"
  | "regions"
  | "summary"
> & {
  /** hreflang for the detail link when it leaves English. */
  detailLang?: string;
  /** Pill and note for a platform that only takes some visitors. */
  notePill?: string;
  note?: SiloResolvedNote;
};

/**
 * Region filter plus one card per platform. Every card is in the server
 * HTML; the filter only hides the ones outside the chosen region.
 */
export default function SiloHubFilter({
  cards,
  filters,
  cardPlacement,
  fallbackPlacement,
}: {
  cards: SiloHubCard[];
  filters: SiloRegionFilter[];
  cardPlacement: string;
  fallbackPlacement: string;
}) {
  const [active, setActive] = useState(ALL_REGIONS);

  const matches = (card: SiloHubCard) =>
    active === ALL_REGIONS || card.regions.includes(active);
  const shown = cards.filter(matches).length;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter platforms by region"
        className="flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const pressed = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(filter.id)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87] ${
                pressed
                  ? "border-[#ff2d87] bg-[#ff2d87] text-white"
                  : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-white/55">
        Showing {shown} of {cards.length} platforms
      </p>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <li
            key={card.id}
            className={`${matches(card) ? "flex" : "hidden"} flex-col rounded-2xl border border-white/10 bg-black/20 p-5`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">{card.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#ff8aa8]">
                  {card.bestFor}
                </p>
              </div>
              <p className="shrink-0 rounded-full border border-[#ff2d87]/40 bg-[#ff2d87]/10 px-3 py-1 text-sm font-bold text-white">
                {card.rating.toFixed(1)}
                <span className="text-xs font-semibold text-white/55">/5</span>
              </p>
            </div>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {card.geoPills.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[0.7rem] font-semibold text-white/80"
                >
                  {pill}
                </li>
              ))}
              {card.notePill ? (
                <li className="rounded-full border border-amber-300/50 bg-amber-300/10 px-2.5 py-0.5 text-[0.7rem] font-semibold text-amber-200">
                  {card.notePill}
                </li>
              ) : null}
            </ul>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">
              {card.summary}
            </p>

            <SiloAvailabilityNote
              note={card.note}
              placement={fallbackPlacement}
              className="mt-3"
            />

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <SiloCta
                href={card.goHref}
                offerName={card.name}
                placement={cardPlacement}
                variant="small"
              >
                Visit {card.name}
              </SiloCta>
              <Link
                href={card.detailHref}
                hrefLang={card.detailLang}
                className="text-sm font-semibold text-[#ff2d87] underline-offset-4 hover:underline"
              >
                {card.detailLabel}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
