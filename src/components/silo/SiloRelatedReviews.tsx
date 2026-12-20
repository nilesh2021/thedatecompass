import Link from "next/link";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import { siloPageCopy } from "@/data/silo/helpers";
import type { SiloConfig, SiloLabels } from "@/data/silo/types";

/**
 * "Related ... Reviews": links from the current page to the other pages of
 * the same silo.
 */
export default function SiloRelatedReviews({
  silo,
  currentPath,
  labels,
}: {
  silo: SiloConfig;
  currentPath: string;
  labels: SiloLabels;
}) {
  const pages = silo.pages.filter((page) => page.path !== currentPath);

  return (
    <section
      aria-labelledby="related-reviews-heading"
      className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="related-reviews-heading"
          className="font-serif text-2xl font-bold text-white"
        >
          {labels.relatedHeading}
        </h2>
        <p className="mt-2 text-sm text-white/55">{labels.relatedIntro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {pages.map((page) => {
            const copy = siloPageCopy(page, labels.locale);
            return (
              <li
                key={page.path}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <Link
                  href={page.path}
                  hrefLang={page.lang === labels.locale ? undefined : page.lang}
                  className={seoLinkClass}
                >
                  {copy.label}
                </Link>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                  {copy.blurb}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
