import { getReadySeoAlternatives } from "@/data/seo/seoAlternatives";
import { getReadySeoBestLists } from "@/data/seo/seoBestLists";
import { getReadySeoGuides, seoGuides } from "@/data/seo/seoGuides";
import { getReadySeoNicheHubs } from "@/data/seo/seoNicheHubs";
import { getReadySeoVersus } from "@/data/seo/seoVersus";

/** Indexable SEO template paths for sitemap inclusion. */
export function getReadySeoSitemapRoutes(): string[] {
  const routes: string[] = [
    ...getReadySeoAlternatives().map((e) => e.path),
    ...getReadySeoVersus().map((e) => e.path),
    ...getReadySeoNicheHubs().map((e) => e.path),
    ...getReadySeoBestLists().map((e) => e.path),
    ...getReadySeoGuides().map((e) => e.path),
  ];
  if (seoGuides.some((g) => g.ready)) {
    routes.push("/guides");
  }
  return routes;
}
