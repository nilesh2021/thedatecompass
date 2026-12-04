"use client";

import { useMemo, useState } from "react";

import {
  grannyHunterAcceptedCountries,
  grannyHunterTopPerformingMarkets,
} from "@/data/grannyHunterOffers";

function normalizeCountry(value: string): string {
  return value.trim().toLowerCase();
}

const acceptedNormalized = new Set(
  grannyHunterAcceptedCountries.map((name) => normalizeCountry(name)),
);

const topSet = new Set(
  grannyHunterTopPerformingMarkets.map((name) => normalizeCountry(name)),
);

type GrannyHunterCountryAvailabilityProps = {
  className?: string;
};

export default function GrannyHunterCountryAvailability({
  className = "",
}: GrannyHunterCountryAvailabilityProps) {
  const [query, setQuery] = useState("");

  const sortedCountries = useMemo(
    () => [...grannyHunterAcceptedCountries].sort((a, b) => a.localeCompare(b)),
    [],
  );

  const trimmed = query.trim();
  const normalizedQuery = normalizeCountry(trimmed);

  const isAccepted =
    trimmed.length > 0 && acceptedNormalized.has(normalizedQuery);

  const isTopMarket =
    isAccepted && topSet.has(normalizedQuery);

  const suggestions = useMemo(() => {
    if (trimmed.length < 2) return [];
    const q = normalizedQuery;
    return sortedCountries
      .filter((name) => normalizeCountry(name).includes(q))
      .slice(0, 8);
  }, [normalizedQuery, sortedCountries, trimmed.length]);

  function applySuggestion(name: string) {
    setQuery(name);
  }

  return (
    <div className={className}>
      <label
        htmlFor="gh-country-check"
        className="block text-sm font-bold text-cream"
      >
        Check availability in your country
      </label>
      <p className="mt-1 text-xs leading-5 text-fog">
        Search among {grannyHunterAcceptedCountries.length} accepted countries.
        Adults 18+ only.
      </p>

      <div className="relative mt-4">
        <input
          id="gh-country-check"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. United States, Canada, Germany"
          autoComplete="off"
          className="w-full rounded-xl border border-[#c9a87c]/20 bg-white/[0.04] px-4 py-3 text-sm text-cream placeholder:text-fog/50 outline-none transition focus:border-[#c9a87c]/45 focus:ring-2 focus:ring-[#8b4d63]/30"
        />

        {suggestions.length > 0 && trimmed.length >= 2 && !isAccepted ? (
          <ul
            aria-label="Country suggestions"
            className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-xl border border-[#c9a87c]/15 bg-[#161014] py-1 shadow-lg"
          >
            {suggestions.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  className="w-full px-4 py-2.5 text-left text-sm text-cream transition hover:bg-white/[0.06]"
                  onClick={() => applySuggestion(name)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {trimmed.length > 0 ? (
        <div
          className="mt-4 rounded-xl border border-[#c9a87c]/12 bg-white/[0.03] px-4 py-3"
          role="status"
        >
          {isAccepted ? (
            <>
              <p className="text-sm font-bold text-[#e8c9a8]">
                GrannyHunter is listed for {query.trim()}
              </p>
              <p className="mt-1 text-xs leading-5 text-fog">
                {isTopMarket
                  ? "This is a popular market on our network — use the Join button to continue to the provider and confirm live signup options."
                  : "Continue to the provider site via our affiliate link to confirm current registration and features for your location."}
              </p>
            </>
          ) : (
            <p className="text-sm text-fog">
              No exact match in our list. Pick a suggestion above or try the full
              country name (e.g. &quot;United Kingdom&quot;). You can still visit
              the provider site to verify eligibility.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}