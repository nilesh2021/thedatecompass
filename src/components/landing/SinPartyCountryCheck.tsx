"use client";

import { useMemo, useState } from "react";

import { sinpartyTopPerformingMarkets } from "@/data/sinpartyOffers";

function normalizeCountry(value: string): string {
  return value.trim().toLowerCase();
}

const topNormalized = new Set(
  sinpartyTopPerformingMarkets.map((name) => normalizeCountry(name)),
);

const aliases: Record<string, string> = {
  usa: "United States",
  us: "United States",
  uk: "United Kingdom",
  gb: "United Kingdom",
  de: "Germany",
  fr: "France",
  ca: "Canada",
};

export default function SinPartyCountryCheck() {
  const [query, setQuery] = useState("");

  const sorted = useMemo(
    () => [...sinpartyTopPerformingMarkets].sort((a, b) => a.localeCompare(b)),
    [],
  );

  const trimmed = query.trim();
  const key = normalizeCountry(trimmed);
  const resolved =
    aliases[key] ??
    sorted.find((name) => normalizeCountry(name) === key) ??
    sorted.find((name) => normalizeCountry(name).includes(key) && key.length >= 2);

  const isTop = resolved ? topNormalized.has(normalizeCountry(resolved)) : false;

  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-[#1a0c12] p-6">
      <label htmlFor="sinparty-country" className="block text-sm font-bold text-cream">
        Popular market check
      </label>
      <p className="mt-1 text-xs leading-5 text-fog">
        Top network markets only. SinParty is listed for 250+ countries overall
        — confirm your location on the provider site.
      </p>
      <input
        id="sinparty-country"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. United States, Germany"
        autoComplete="off"
        className="mt-4 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-cream outline-none placeholder:text-fog/50 focus:border-brand-rose/40"
      />
      {trimmed.length > 0 ? (
        <p className="mt-4 text-sm text-fog" role="status">
          {isTop ? (
            <>
              <span className="font-bold text-brand-rose-soft">{resolved}</span>{" "}
              is a top-performing market on our network. Continue to SinParty to
              verify live access.
            </>
          ) : resolved ? (
            <>
              <span className="font-bold text-cream">{resolved}</span> is not in
              our top-five strip, but the offer may still be available in 250+
              regions. Confirm on the provider site.
            </>
          ) : (
            "Try a top market name: United States, France, United Kingdom, Canada, or Germany."
          )}
        </p>
      ) : null}
    </div>
  );
}