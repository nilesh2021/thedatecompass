import Link from "next/link";
import { getReadySeoAlternatives } from "@/data/seo/seoAlternatives";
import { getReadyVersusForOffer } from "@/data/seo/seoVersus";

const linkClass =
  "font-semibold text-[#ff2d87] underline-offset-4 hover:underline";

/**
 * Additive "Compare & alternatives" block for review pages.
 * Renders nothing unless linked SEO entries have ready=true.
 */
export default function SeoCompareLinks({ offerSlug }: { offerSlug: string }) {
  const alt = getReadySeoAlternatives().find(
    (entry) => entry.offerSlug === offerSlug,
  );
  const versus = getReadyVersusForOffer(offerSlug);

  if (!alt && versus.length === 0) return null;

  return (
    <section className="border-t border-white/10 bg-[#0a0f28] px-6 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-2xl font-bold text-white">
          Compare &amp; alternatives
        </h2>
        <p className="mt-3 text-sm text-white/65">
          Structured comparison pages for this brand (ready listings only):
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          {alt ? (
            <li>
              <Link href={alt.path} className={linkClass}>
                {alt.offerName} alternatives
              </Link>
            </li>
          ) : null}
          {versus.map((entry) => (
            <li key={entry.path}>
              <Link href={entry.path} className={linkClass}>
                {entry.nameA} vs {entry.nameB}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
