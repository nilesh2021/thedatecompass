import { writeFileSync } from "fs";
import {
  getSeoAlternative,
  seoAlternatives,
} from "../src/data/seo/seoAlternatives";
import { getSeoGuide, seoGuides } from "../src/data/seo/seoGuides";
import { getSeoNicheHub, seoNicheHubs } from "../src/data/seo/seoNicheHubs";
import { getSeoVersus, seoVersus } from "../src/data/seo/seoVersus";
import { seoWordCount } from "../src/lib/seoWordCount";

type Row = { url: string; type: string; words: number; ready: boolean };

const rows: Row[] = [];

for (const base of seoAlternatives) {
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
for (const base of seoNicheHubs) {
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
for (const base of seoGuides) {
  const e = getSeoGuide(base.slug)!;
  rows.push({
    url: e.path,
    type: "guide",
    words: seoWordCount({
      intro: e.intro,
      sections: e.sections,
      extras: e.faqs.flatMap((f) => [f.question, f.answer]),
    }),
    ready: e.ready,
  });
}

writeFileSync("seo-wordcounts.json", JSON.stringify(rows, null, 2));
console.log(JSON.stringify(rows, null, 2));
