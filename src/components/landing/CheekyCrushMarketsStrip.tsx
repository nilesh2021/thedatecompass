import Link from "next/link";

import {
  cheekycrushAcceptedCountries,
  cheekycrushReviewBrowseLinks,
} from "@/data/cheekycrushOffers";

export default function CheekyCrushMarketsStrip() {
  return (
    <section
      aria-labelledby="cc-markets-heading"
      className="border-t border-neutral-200 bg-white px-4 py-10 sm:px-6"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="cc-markets-heading"
          className="text-center text-lg font-semibold text-neutral-900"
        >
          CheekyCrush in your country
        </h2>
        <p className="mt-2 text-center text-sm leading-6 text-neutral-500">
          Accepted for adults in{" "}
          {cheekycrushAcceptedCountries.join(", ")}. Compare country listings
          or continue via the buttons above.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {cheekycrushReviewBrowseLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:border-[#FF4B81]/40 hover:text-[#FF4B81]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-center text-xs leading-5 text-neutral-400">
          Ireland: no separate hub yet — eligibility follows the same accepted
          regions. Confirm on the provider site after you continue from this
          page.
        </p>

        <p className="mt-4 text-center text-xs leading-5 text-neutral-400">
          <Link
            href="/affiliate-disclosure"
            className="font-medium text-[#FF4B81] underline-offset-2 hover:underline"
          >
            Affiliate disclosure
          </Link>
        </p>
      </div>
    </section>
  );
}