import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
  seoLinkClass,
} from "@/components/seo/SeoArticleChrome";
import { getReadySeoGuides, seoGuides } from "@/data/seo/seoGuides";
import { breadcrumbJsonLd } from "@/lib/jsonLd";
import { seoRobots } from "@/lib/seoReady";

const SITE_URL = "https://www.thedatecompass.com";
const PAGE_URL = `${SITE_URL}/guides`;

const anyReady = seoGuides.some((guide) => guide.ready);

export const metadata: Metadata = {
  title: { absolute: "Dating Guides | TheDateCompass" },
  description:
    "Practical dating guides from TheDateCompass—legitimacy checks, fake profile tips, and more for adults 18+.",
  alternates: { canonical: PAGE_URL },
  robots: seoRobots(anyReady),
};

export default function GuidesIndexPage() {
  const readyGuides = getReadySeoGuides();

  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: PAGE_URL },
        ])}
      />
      <section className="px-6 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-6">
          <SeoBreadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/guides", label: "Guides" },
            ]}
          />
          <h1 className="font-serif text-4xl font-bold">Dating guides</h1>
          <p className="text-white/70">
            Editorial guides for adults researching dating and hookup platforms.
            Only published guides appear below.
          </p>
          {readyGuides.length === 0 ? (
            <p className="text-sm text-white/50">
              Guides are in draft and not linked for indexing yet.
            </p>
          ) : (
            <ul className="space-y-4">
              {readyGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={guide.path} className={`text-lg ${seoLinkClass}`}>
                    {guide.h1}
                  </Link>
                  <p className="mt-1 text-sm text-white/60">
                    {guide.metaDescription}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </SeoArticleChrome>
  );
}
