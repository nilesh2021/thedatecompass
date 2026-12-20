import type { Metadata } from "next";
import BlogIndexFilter from "@/components/blog/BlogIndexFilter";
import JsonLd from "@/components/seo/JsonLd";
import SeoArticleChrome, {
  SeoBreadcrumbs,
} from "@/components/seo/SeoArticleChrome";
import { blogPosts } from "@/data/blog/posts";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/sitemap";

const PAGE_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: { absolute: "Dating Blog 2027 | TheDateCompass" },
  description:
    "Country guides and safety articles for adults comparing casual dating sites. Browse USA, UK, Canada, Australia, Germany, France, Nordics, Italy, Belgium, Netherlands, Czechia, Poland, Hungary, and Portugal.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Dating Blog 2027 | TheDateCompass",
    description:
      "Country guides and safety articles for adults comparing casual dating sites.",
    url: PAGE_URL,
    siteName: "TheDateCompass",
    type: "website",
  },
};

export default function BlogIndexPage() {
  return (
    <SeoArticleChrome>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: PAGE_URL },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: "Dating Blog 2027",
          description:
            "Country guides and safety articles for adults comparing casual dating sites.",
          url: PAGE_URL,
        })}
      />
      <section className="px-6 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl space-y-6">
          <SeoBreadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/blog", label: "Blog" },
            ]}
          />
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#d4af87]">
            TheDateCompass journal
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl">
            Dating guides for 2027
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-white/70">
            Magazine-style articles for adults 18+. Filter by region or open the
            safety guide before you compare platforms.
          </p>
          <BlogIndexFilter
            posts={blogPosts.map((post) => ({
              slug: post.slug,
              h1: post.h1,
              excerpt: post.excerpt,
              kicker: post.kicker,
              filters: post.filters,
              locale: post.locale,
              lastUpdated: post.lastUpdated,
            }))}
          />
        </div>
      </section>
    </SeoArticleChrome>
  );
}
