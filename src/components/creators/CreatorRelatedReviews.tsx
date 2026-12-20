import Link from "next/link";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";
import { creatorSiloPages } from "@/data/creators/platforms";
import type { CreatorLabels } from "@/data/creators/types";

/**
 * "Related Creator Reviews": links from the current page to the other five
 * pages of the /creators silo.
 */
export default function CreatorRelatedReviews({
  currentPath,
  labels,
}: {
  currentPath: string;
  labels: CreatorLabels;
}) {
  const german = labels.locale === "de";
  const pages = creatorSiloPages.filter((page) => page.path !== currentPath);

  return (
    <section
      aria-labelledby="related-creator-reviews-heading"
      className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="related-creator-reviews-heading"
          className="font-serif text-2xl font-bold text-white"
        >
          {labels.relatedHeading}
        </h2>
        <p className="mt-2 text-sm text-white/55">{labels.relatedIntro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {pages.map((page) => {
            const copy = german ? page.de : page;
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
