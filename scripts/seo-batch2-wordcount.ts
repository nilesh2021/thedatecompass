import { getSeoAlternative, seoAlternatives } from "../src/data/seo/seoAlternatives";
import { getSeoNicheHub, seoNicheHubs } from "../src/data/seo/seoNicheHubs";
import { getSeoVersus, seoVersus } from "../src/data/seo/seoVersus";
import { seoWordCount } from "../src/lib/seoWordCount";

const batch2 = new Set([
  "/germany/hookup-dating",
  "/denmark/hookup-dating",
  "/alternatives/singleflirt",
  "/alternatives/fremdgehen69",
  "/alternatives/dirtydating",
  "/alternatives/naughtycharm",
  "/compare/fuckfinder-vs-realsexclub",
  "/compare/singleflirt-vs-dirtydating",
  "/compare/fremdgehen69-vs-fuckfinder",
]);

type Row = { url: string; type: string; words: number; ready: boolean };
const rows: Row[] = [];

for (const base of seoNicheHubs) {
  if (!batch2.has(base.path)) continue;
  const e = getSeoNicheHub(base.path)!;
  rows.push({
    url: e.path,
    type: "niche-hub",
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: [
        ...e.localTips,
        ...e.offers.flatMap((o) => [o.name, o.blurb]),
        ...e.faqs.flatMap((f) => [f.question, f.answer]),
      ],
    }),
    ready: e.ready,
  });
}

for (const base of seoAlternatives) {
  if (!batch2.has(base.path)) continue;
  const e = getSeoAlternative(base.offerSlug)!;
  rows.push({
    url: e.path,
    type: "alternatives",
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
    ready: e.ready,
  });
}

for (const base of seoVersus) {
  if (!batch2.has(base.path)) continue;
  const e = getSeoVersus(base.slug)!;
  rows.push({
    url: e.path,
    type: "versus",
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
    ready: e.ready,
  });
}

console.log(JSON.stringify(rows, null, 2));
console.log(
  "under 900:",
  rows.filter((r) => r.words < 900).map((r) => `${r.url} ${r.words}`),
);
console.log(
  "over 1400:",
  rows.filter((r) => r.words > 1400).map((r) => `${r.url} ${r.words}`),
);
