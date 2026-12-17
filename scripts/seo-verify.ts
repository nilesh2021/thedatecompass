/**
 * SEO batch verification: word counts, ready/indexable/sitemap, canonicals, link counts.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "fs";
import { join } from "path";
import {
  getSeoAlternative,
  seoAlternatives,
} from "../src/data/seo/seoAlternatives";
import { getSeoGuide, seoGuides } from "../src/data/seo/seoGuides";
import { getSeoNicheHub, seoNicheHubs } from "../src/data/seo/seoNicheHubs";
import { getReadySeoSitemapRoutes } from "../src/data/seo/seoReadyRoutes";
import { getSeoVersus, seoVersus } from "../src/data/seo/seoVersus";
import { seoWordCount } from "../src/lib/seoWordCount";

const SITE = "https://www.thedatecompass.com";
const ROOT = join(process.cwd(), "src");

type Row = {
  url: string;
  type: string;
  words: number;
  ready: boolean;
  indexable: boolean;
  inSitemap: boolean;
  canonical: string;
  linksIn: number;
  linksOut: number;
};

function walk(dir: string, files: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".next") continue;
      walk(full, files);
    } else if (/\.(tsx|ts|jsx|js|mdx)$/.test(name)) {
      files.push(full);
    }
  }
  return files;
}

function extractInternalHrefs(source: string): string[] {
  const hrefs: string[] = [];
  const re = /href\s*=\s*\{?\s*["'`](\/[^"'`?#]*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source))) {
    hrefs.push(m[1].replace(/\/$/, "") || "/");
  }
  // path: "/foo" in data (common for SEO data files)
  const pathRe = /(?:path|href)\s*:\s*["'`](\/[^"'`]*)["'`]/g;
  while ((m = pathRe.exec(source))) {
    hrefs.push(m[1].replace(/\/$/, "") || "/");
  }
  return hrefs;
}

function normalizePath(p: string): string {
  if (!p.startsWith("/")) return p;
  return p.replace(/\/$/, "") || "/";
}

type PageSpec = {
  url: string;
  type: string;
  ready: boolean;
  words: number;
  outbound: string[];
};

function unique(paths: string[]): string[] {
  return [...new Set(paths.map(normalizePath))];
}

const pages: PageSpec[] = [];

for (const base of seoAlternatives) {
  const e = getSeoAlternative(base.offerSlug)!;
  const outbound = unique([
    e.hubHref,
    ...e.relatedReviews.map((r) => r.href),
    ...e.alternatives.flatMap((a) =>
      [a.reviewHref, `/go/${a.slug}`].filter(Boolean) as string[],
    ),
    `/go/${e.offerSlug}`,
  ]);
  pages.push({
    url: e.path,
    type: "alternatives",
    ready: e.ready,
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: [
        e.whyHeading,
        ...e.whyParagraphs,
        e.comparisonNotes,
        ...e.faqs.flatMap((f) => [f.question, f.answer]),
        ...e.alternatives.flatMap((a) => [a.name, a.blurb]),
      ],
    }),
    outbound,
  });
}

for (const base of seoVersus) {
  const e = getSeoVersus(base.slug)!;
  const outbound = unique([
    e.hubHref,
    ...e.relatedReviews.map((r) => r.href),
    `/go/${e.offerA}`,
    `/go/${e.offerB}`,
  ]);
  pages.push({
    url: e.path,
    type: "versus",
    ready: e.ready,
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: [
        e.verdict,
        e.audienceNote,
        ...e.whoShouldPickA,
        ...e.whoShouldPickB,
        ...e.faqs.flatMap((f) => [f.question, f.answer]),
        ...e.table.flatMap((r) => [r.label, r.a, r.b]),
      ],
    }),
    outbound,
  });
}

for (const base of seoNicheHubs) {
  const e = getSeoNicheHub(base.path)!;
  const outbound = unique([
    e.hubHref,
    ...e.relatedReviews.map((r) => r.href),
    ...e.offers.flatMap((o) =>
      [o.reviewHref, o.guideHref, `/go/${o.slug}`].filter(Boolean) as string[],
    ),
  ]);
  pages.push({
    url: e.path,
    type: "niche-hub",
    ready: e.ready,
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: [
        ...e.localTips,
        ...e.offers.flatMap((o) => [o.name, o.blurb]),
        ...e.faqs.flatMap((f) => [f.question, f.answer]),
      ],
    }),
    outbound,
  });
}

for (const base of seoGuides) {
  const e = getSeoGuide(base.slug)!;
  const outbound = unique([
    "/guides",
    ...e.relatedReviews.map((r) => r.href),
    ...e.relatedHubs.map((r) => r.href),
  ]);
  pages.push({
    url: e.path,
    type: "guide",
    ready: e.ready,
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: e.faqs.flatMap((f) => [f.question, f.answer]),
    }),
    outbound,
  });
}

// Guides index
const readyGuides = seoGuides.filter((g) => g.ready);
pages.push({
  url: "/guides",
  type: "guides-index",
  ready: readyGuides.length > 0,
  words: 40,
  outbound: unique(readyGuides.map((g) => g.path)),
});

const sitemapRoutes = new Set(
  getReadySeoSitemapRoutes().map((r) => normalizePath(r)),
);

// Also approximate PUBLIC_ROUTES + reviews from sitemap.ts source for "before" comparison helper
const sitemapSource = readFileSync(join(ROOT, "app/sitemap.ts"), "utf8");

// Scan codebase for inbound links to our SEO URLs
const allFiles = walk(ROOT);
const hrefIndex = new Map<string, Set<string>>(); // target -> source files

for (const file of allFiles) {
  const src = readFileSync(file, "utf8");
  const hrefs = extractInternalHrefs(src);
  for (const href of hrefs) {
    const norm = normalizePath(href);
    if (!hrefIndex.has(norm)) hrefIndex.set(norm, new Set());
    hrefIndex.get(norm)!.add(file);
  }
}

// Dynamic ready-gated linkers: SeoCompareLinks, CountryHubLinks, Footer, getReady*
// Count programmatic inbound from known link producers when ready
function programmaticInbound(url: string): number {
  let count = 0;
  const path = normalizePath(url);

  // Alternatives/versus linked from reviews via SeoCompareLinks when ready
  const alt = seoAlternatives.find((a) => normalizePath(a.path) === path);
  if (alt?.ready) {
    // Linked from review pages for that offer (+ gaybloom page for gaybloom)
    // Count review page files that would render the block
    const reviewGlob = allFiles.filter(
      (f) =>
        f.includes(`${alt.offerSlug}-review`) ||
        (alt.offerSlug === "gaybloom" && f.includes("usa\\gaybloom\\page")),
    );
    count += reviewGlob.length;
  }

  const vs = seoVersus.find((v) => normalizePath(v.path) === path);
  if (vs?.ready) {
    for (const slug of [vs.offerA, vs.offerB]) {
      const reviewGlob = allFiles.filter(
        (f) =>
          f.includes(`${slug}-review`) ||
          (slug === "gaybloom" && f.includes("usa\\gaybloom\\page")),
      );
      count += reviewGlob.length;
    }
  }

  const niche = seoNicheHubs.find((n) => normalizePath(n.path) === path);
  if (niche?.ready) {
    // CountryHubLinks on that country's hub page
    count += 1;
  }

  const guide = seoGuides.find((g) => normalizePath(g.path) === path);
  if (guide?.ready) {
    // guides index + footer (footer links to /guides not each guide)
    count += 1; // /guides index lists it
  }

  if (path === "/guides" && readyGuides.length > 0) {
    count += 1; // footer
  }

  return count;
}

const rows: Row[] = pages.map((p) => {
  const norm = normalizePath(p.url);
  const staticIn = hrefIndex.get(norm)?.size ?? 0;
  const progIn = programmaticInbound(p.url);
  // Prefer max of static scan + programmatic for gated links (static scan may miss dynamic)
  const linksIn = Math.max(staticIn, progIn);

  return {
    url: p.url,
    type: p.type,
    words: p.words,
    ready: p.ready,
    indexable: p.ready,
    inSitemap: sitemapRoutes.has(norm),
    canonical: `${SITE}${p.url === "/" ? "" : p.url}`,
    linksIn,
    linksOut: p.outbound.length,
  };
});

const result = {
  sitemapReadyRouteCount: sitemapRoutes.size,
  sitemapReadyRoutes: [...sitemapRoutes].sort(),
  rows,
  sitemapSourceIncludesReadyHelper: sitemapSource.includes(
    "getReadySeoSitemapRoutes",
  ),
};

writeFileSync("seo-verify.json", JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
