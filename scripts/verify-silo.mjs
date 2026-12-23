// Checks the pages of one review silo (/creators or /streaming) on a running
// production server: metadata, JSON-LD, internal links, /go/ CTAs and their
// redirects, silo cross-links, header and footer wiring, sitemap entries and
// SafeSearch-clean copy.
// Usage: npm run build && npm run start, then
//        node scripts/verify-silo.mjs <creators|streaming> [baseUrl] [--lastmod-today]
// --lastmod-today also requires every sitemap entry to be dated today.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const [siloName, base = "http://localhost:3000"] = args.filter(
  (arg) => !arg.startsWith("--"),
);
const SITE = "https://www.thedatecompass.com";
// Middleware forces https; mimic the production proxy header.
const init = { redirect: "manual", headers: { "x-forwarded-proto": "https" } };
const goInit = {
  redirect: "manual",
  headers: {
    "x-forwarded-proto": "https",
    accept: "text/html",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "sec-fetch-mode": "navigate",
    "sec-fetch-dest": "document",
  },
};

const CREATORS_PAGES = [
  {
    path: "/creators",
    lang: "en",
    ogLocale: "en_US",
    title: "Best Creator & Fansite Platforms (2027 Guide)",
    types: ["BreadcrumbList", "FAQPage", "ItemList"],
    heroSlug: "fanvue",
    breadcrumbs: 2,
    note: true,
  },
  {
    path: "/creators/onlyfans-alternatives",
    lang: "en",
    ogLocale: "en_US",
    title: "Best OnlyFans Alternatives in 2027 (Compared)",
    types: ["BreadcrumbList", "FAQPage", "ItemList"],
    heroSlug: "fanvue",
    breadcrumbs: 3,
    note: true,
  },
  {
    path: "/creators/fanvue-review",
    lang: "en",
    ogLocale: "en_US",
    title: "Fanvue Review 2027: Pricing, Features & Is It Legit?",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "fanvue",
    breadcrumbs: 3,
  },
  {
    path: "/creators/sexpanther-review",
    lang: "en",
    ogLocale: "en_US",
    title: "SextPanther Review 2027: How It Works, Costs & Pros/Cons",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "sexpanther",
    breadcrumbs: 3,
  },
  {
    path: "/creators/flirtbate-review",
    lang: "en",
    ogLocale: "en_US",
    title: "Flirtbate Review 2027: Features, Pricing & Who It Suits",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "flirtbate",
    breadcrumbs: 3,
    note: true,
    noteInHero: true,
  },
  {
    path: "/creators/4based-erfahrungen",
    lang: "de",
    ogLocale: "de_DE",
    title: "4Based Erfahrungen 2027: Kosten, Seriös & Alternativen (DE/AT/CH)",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "4based",
    heroCountry: "germany",
    breadcrumbs: 3,
  },
];

const STREAMING_PAGES = [
  {
    path: "/streaming",
    lang: "en",
    ogLocale: "en_US",
    title: "Best Premium Streaming & Membership Platforms (2027 Guide)",
    types: ["BreadcrumbList", "FAQPage", "ItemList"],
    heroSlug: "adulttime",
    breadcrumbs: 2,
    note: true,
  },
  {
    path: "/streaming/bellesa-plus-vs-adulttime",
    lang: "en",
    ogLocale: "en_US",
    title: "BellesaPlus vs AdultTime (2027): Pricing, Library & Which Is Worth It?",
    types: ["BreadcrumbList", "FAQPage"],
    heroSlug: "adulttime",
    // Both platforms need a CTA in the verdict box and in the bottom box.
    versusSlugs: ["adulttime", "bellesaplus"],
    // The path-derived slug is 35 characters; aff_sub3 allows 32.
    pageSlug: "streaming-bellesa-vs-adulttime",
    breadcrumbs: 3,
    note: true,
  },
  {
    path: "/streaming/bellesa-plus-review",
    lang: "en",
    ogLocale: "en_US",
    title: "BellesaPlus Review 2027: Pricing, Features & Is It Worth It?",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "bellesaplus",
    breadcrumbs: 3,
    note: true,
    noteInHero: true,
  },
  {
    path: "/streaming/adulttime-review",
    lang: "en",
    ogLocale: "en_US",
    title: "AdultTime Review 2027: Membership Plans, Catalog & Pros/Cons",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "adulttime",
    breadcrumbs: 3,
  },
  {
    path: "/streaming/playboytv-review",
    lang: "en",
    ogLocale: "en_US",
    title: "PlayboyTV Review 2027: Streaming Plans, Features & Billing Guide",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "playboytv",
    breadcrumbs: 3,
  },
  {
    path: "/streaming/dorcel-club-avis",
    lang: "fr",
    ogLocale: "fr_FR",
    title: "Dorcel Club Avis 2027 : Prix, Abonnement, Fiabilité et Alternatives (FR/BE/CH)",
    types: ["BreadcrumbList", "FAQPage", "Review"],
    heroSlug: "dorcelclub",
    heroCountry: "france",
    breadcrumbs: 3,
  },
];

// `note`: a platform that only takes some visitors. Wherever it has a CTA
// card (pages flagged `note`) the page must say so and link to a fallback.
const SILOS = {
  creators: {
    hub: "/creators",
    pages: CREATORS_PAGES,
    goSlugs: ["fanvue", "sexpanther", "flirtbate", "4based", "mymfans"],
    placementPrefix: "creators_",
    note: {
      text: "Flirtbate is iOS mobile only (US, UK, CA, AU, BR).",
      fallbackSlugs: ["fanvue", "sexpanther"],
    },
  },
  streaming: {
    hub: "/streaming",
    pages: STREAMING_PAGES,
    goSlugs: ["adulttime", "bellesaplus", "dorcelclub", "playboytv"],
    placementPrefix: "streaming_",
    note: {
      text: "BellesaPlus is available in the US, UK, CA, AU and NZ only.",
      fallbackSlugs: ["adulttime", "dorcelclub"],
    },
  },
};

const silo = SILOS[siloName];
if (!silo) {
  console.error(`usage: node scripts/verify-silo.mjs <${Object.keys(SILOS).join("|")}> [baseUrl] [--lastmod-today]`);
  process.exit(2);
}
const PAGES = silo.pages;
const GO_SLUGS = silo.goSlugs;
const PLACEMENTS = ["hero", "table", "card", "end", "fallback"].map(
  (name) => `${silo.placementPrefix}${name}`,
);
const FALLBACK_PLACEMENT = `${silo.placementPrefix}fallback`;
// Where /go/ sends a slug whose partner URL is still a placeholder.
const PLACEHOLDER_PATH = "/creators";
const AFFILIATE_SITE_SUB = "thedatecompass";
const DESC_MIN = 120;
const DESC_MAX = 155;
const VERDICT_LINE_MAX = 80;
const HERO_PILLS_MAX = 6;

// Explicit terms that must not appear as whole words in silo copy. Brand
// names such as SextPanther pass because the match is whole-word only.
const BLOCKLIST = [
  "sex", "sexy", "sexual", "sext", "sexting", "porn", "porno", "pornos",
  "nude", "nudes", "naked", "nackt", "xxx", "nsfw", "erotic", "erotik",
  "erotisch", "fetish", "fetisch", "kink", "kinky", "horny", "hookup",
  "hookups", "escort", "escorts", "camgirl", "camgirls", "explicit",
  "adult", "adults", "hardcore", "softcore", "uncensored",
  // French
  "sexe", "sexuel", "sexuelle", "sexuels", "sexuelles", "pornographie",
  "pornographique", "érotique", "érotiques", "adulte", "adultes", "nu",
  "nue", "nus", "nues", "coquin", "coquine", "libertin", "libertine",
];
const BLOCK_RE = new RegExp(
  `(?<![\\p{L}\\p{N}])(${BLOCKLIST.join("|")})(?![\\p{L}\\p{N}])`,
  "giu",
);

const failures = [];
const warnings = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);

const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const attr = (tag, name) =>
  decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? "");

const ctaButtons = (html) =>
  html.match(/<button\b[^>]*\bdata-affiliate-cta\b[^>]*>/g) ?? [];

const ctaHref = (tag) => {
  const slug = attr(tag, "data-offer-slug");
  if (!slug) return "";
  const params = new URLSearchParams();
  const country = attr(tag, "data-country");
  const placement = attr(tag, "data-placement");
  const page = attr(tag, "data-page");
  if (country) params.set("country", country);
  if (placement) params.set("placement", placement);
  if (page) params.set("page", page);
  const query = params.toString();
  return query ? `/go/${slug}?${query}` : `/go/${slug}`;
};

const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();

const metaContent = (html, key, value) => {
  for (const tag of html.match(/<meta\b[^>]*>/g) ?? []) {
    if (attr(tag, key) === value) return attr(tag, "content");
  }
  return "";
};

const pathOf = (href) => href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/";

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

// ---- Fetch the six pages -------------------------------------------------

const pages = [];
for (const spec of PAGES) {
  const res = await fetch(`${base}${spec.path}`, init);
  if (res.status !== 200) {
    fail(spec.path, `status ${res.status}`);
    continue;
  }
  pages.push({ spec, html: await res.text() });
}

const internalLinks = new Map(); // path -> first page that links to it
const fragmentLinks = new Map(); // "path#id" -> first page that links to it
const goLinks = new Map(); // full /go/ href -> first page that links to it
const seen = { title: new Map(), description: new Map(), canonical: new Map() };

for (const { spec, html } of pages) {
  const where = spec.path;
  const url = `${SITE}${spec.path}`;

  // ---- Document and metadata ----
  const lang = html.match(/<html[^>]*\blang="([^"]+)"/)?.[1];
  if (lang !== spec.lang) fail(where, `html lang is "${lang}", expected "${spec.lang}"`);

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  if (title !== spec.title) fail(where, `title is "${title}"`);

  const description = metaContent(html, "name", "description");
  if (description.length < DESC_MIN || description.length > DESC_MAX) {
    fail(where, `description is ${description.length} chars (want ${DESC_MIN}-${DESC_MAX})`);
  }

  const canonicalTag = (html.match(/<link\b[^>]*>/g) ?? []).find(
    (tag) => attr(tag, "rel") === "canonical",
  );
  const canonical = canonicalTag ? attr(canonicalTag, "href") : "";
  if (canonical !== url) fail(where, `canonical is "${canonical}"`);

  for (const [kind, value] of [
    ["title", title],
    ["description", description],
    ["canonical", canonical],
  ]) {
    if (seen[kind].has(value)) fail(where, `${kind} duplicates ${seen[kind].get(value)}`);
    seen[kind].set(value, where);
  }

  const robots = metaContent(html, "name", "robots");
  if (/noindex/i.test(robots)) fail(where, `robots is "${robots}"`);

  const og = {
    "og:title": spec.title,
    "og:description": description,
    "og:url": url,
    "og:locale": spec.ogLocale,
    "og:site_name": "TheDateCompass",
  };
  for (const [property, expected] of Object.entries(og)) {
    const actual = metaContent(html, "property", property);
    if (actual !== expected) fail(where, `${property} is "${actual}"`);
  }
  for (const property of ["og:image", "og:type"]) {
    if (!metaContent(html, "property", property)) fail(where, `${property} missing`);
  }

  const h1s = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/g) ?? [];
  if (h1s.length !== 1) fail(where, `${h1s.length} h1 elements`);
  else if (visibleText(h1s[0]) !== spec.title) fail(where, `h1 is "${visibleText(h1s[0])}"`);

  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? "";
  const mainText = visibleText(main);
  if (!main) fail(where, "no <main>");

  // ---- JSON-LD ----
  const blocks = [];
  for (const match of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch (error) {
      fail(where, `JSON-LD does not parse: ${error.message}`);
    }
  }
  for (const block of blocks) {
    if (block["@context"] !== "https://schema.org") {
      fail(where, `JSON-LD ${block["@type"]} has @context "${block["@context"]}"`);
    }
  }
  const byType = (type) => blocks.filter((block) => block["@type"] === type);
  for (const type of spec.types) {
    if (byType(type).length !== 1) fail(where, `${byType(type).length} ${type} blocks (want 1)`);
  }
  for (const type of ["Review", "ItemList"]) {
    if (!spec.types.includes(type) && byType(type).length) fail(where, `unexpected ${type} block`);
  }

  const crumbs = byType("BreadcrumbList")[0]?.itemListElement ?? [];
  if (crumbs.length !== spec.breadcrumbs) fail(where, `${crumbs.length} breadcrumb items`);
  crumbs.forEach((crumb, index) => {
    if (crumb["@type"] !== "ListItem" || crumb.position !== index + 1 || !crumb.name) {
      fail(where, `breadcrumb ${index + 1} is malformed`);
    }
    if (!String(crumb.item).startsWith(SITE)) fail(where, `breadcrumb item "${crumb.item}"`);
  });
  if (crumbs.length && crumbs[0].item !== SITE) fail(where, "first breadcrumb is not the home page");
  if (crumbs.length && crumbs.at(-1).item !== url) fail(where, "last breadcrumb is not this page");
  if (spec.breadcrumbs === 3 && crumbs[1]?.item !== `${SITE}${silo.hub}`) {
    fail(where, `second breadcrumb is not ${silo.hub}`);
  }

  const questions = byType("FAQPage")[0]?.mainEntity ?? [];
  if (questions.length < 4 || questions.length > 5) fail(where, `${questions.length} FAQs (want 4-5)`);
  for (const question of questions) {
    const answer = question.acceptedAnswer;
    if (question["@type"] !== "Question" || !question.name) fail(where, "FAQ question is malformed");
    if (answer?.["@type"] !== "Answer" || !answer.text) fail(where, `FAQ "${question.name}" has no answer`);
    // Google requires FAQ markup to match text visible on the page.
    if (!mainText.includes(question.name)) fail(where, `FAQ question not visible: "${question.name}"`);
    if (answer?.text && !mainText.includes(answer.text)) {
      fail(where, `FAQ answer not visible: "${question.name}"`);
    }
  }

  const review = byType("Review")[0];
  if (review) {
    const rating = review.reviewRating;
    if (!review.itemReviewed?.name) fail(where, "Review has no itemReviewed.name");
    if (!review.author?.name) fail(where, "Review has no author");
    if (!review.reviewBody) fail(where, "Review has no reviewBody");
    if (!/^\d{4}-\d{2}-\d{2}/.test(review.datePublished ?? "")) fail(where, "Review has no datePublished");
    if (review.url !== url) fail(where, `Review url is "${review.url}"`);
    if (
      rating?.["@type"] !== "Rating" ||
      typeof rating.ratingValue !== "number" ||
      rating.ratingValue < rating.worstRating ||
      rating.ratingValue > rating.bestRating
    ) {
      fail(where, "Review rating is malformed");
    }
    // The badge must show the same score as the markup.
    const shown = rating ? rating.ratingValue.toFixed(1).replace(".", spec.lang === "en" ? "." : ",") : "";
    if (shown && !mainText.includes(`${shown} /5`) && !mainText.includes(`${shown}/5`)) {
      fail(where, `rating ${shown}/5 not visible`);
    }
  }

  const list = byType("ItemList")[0]?.itemListElement;
  if (list) {
    if (list.length !== GO_SLUGS.length) fail(where, `ItemList has ${list.length} items`);
    list.forEach((item, index) => {
      if (item.position !== index + 1 || !item.name || !String(item.url).startsWith(SITE)) {
        fail(where, `ItemList item ${index + 1} is malformed`);
      }
    });
  }

  // ---- Links ----
  if (/href="\/go\//.test(html)) {
    fail(where, "page HTML still exposes href=\"/go/\" links");
  }
  const anchors = html.match(/<a\b[^>]*>/g) ?? [];
  const linkedPaths = new Set();
  for (const tag of ctaButtons(html)) {
    const href = ctaHref(tag);
    if (!href) {
      fail(where, "affiliate CTA is missing data-offer-slug");
      continue;
    }
    if (!goLinks.has(href)) goLinks.set(href, where);
    const target = new URL(href, SITE);
    const slug = target.pathname.slice("/go/".length);
    if (!GO_SLUGS.includes(slug)) fail(where, `unexpected /go/ slug "${slug}"`);
    if (!PLACEMENTS.includes(target.searchParams.get("placement"))) {
      fail(where, `${href} has no ${silo.placementPrefix}* placement`);
    }
    const expectedPage = spec.pageSlug ?? spec.path.slice(1).replace(/\//g, "-");
    if (expectedPage.length > 32) fail(where, `page slug "${expectedPage}" is longer than 32 characters`);
    if (target.searchParams.get("page") !== expectedPage) {
      fail(where, `${href} has page="${target.searchParams.get("page")}"`);
    }
  }
  for (const tag of anchors) {
    const href = attr(tag, "href");
    if (!href.startsWith("/") || href.startsWith("//")) continue;


    const path = pathOf(href);
    linkedPaths.add(path);
    if (!internalLinks.has(path)) internalLinks.set(path, where);
    const fragment = href.split("#")[1];
    if (fragment && path.startsWith(silo.hub)) {
      const key = `${path}#${fragment}`;
      if (!fragmentLinks.has(key)) fragmentLinks.set(key, where);
    }
  }

  for (const other of PAGES) {
    if (other.path !== spec.path && !linkedPaths.has(other.path)) {
      fail(where, `no link to ${other.path}`);
    }
  }

  // Hero CTA sits inside the above-the-fold verdict box.
  const verdictBox = main.match(/<section id="quick-verdict"[\s\S]*?<\/section>/)?.[0] ?? "";
  const heroHref = ctaButtons(verdictBox)
    .map((tag) => ctaHref(tag))
    .find((href) => href.startsWith(`/go/${spec.heroSlug}?`));
  if (!heroHref) {
    fail(where, `verdict box has no /go/${spec.heroSlug} CTA`);
  } else {
    const params = new URL(heroHref, SITE).searchParams;
    if (params.get("placement") !== `${silo.placementPrefix}hero`) fail(where, `hero CTA is ${heroHref}`);
    if (spec.heroCountry && params.get("country") !== spec.heroCountry) {
      fail(where, `hero CTA country is "${params.get("country")}"`);
    }
  }
  for (const needle of ["/5", "rounded-full border border-white/15"]) {
    if (!verdictBox.includes(needle)) fail(where, "verdict box is missing its rating badge or GEO pills");
  }
  // A long verdict line pushes the CTA below the fold on a phone.
  const verdictLine = visibleText(
    verdictBox.match(/<\/h2>[\s\S]*?<p\b[^>]*class="mt-2[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "",
  );
  if (!verdictLine) fail(where, "verdict box has no verdict line");
  else if (verdictLine.length > VERDICT_LINE_MAX) {
    fail(where, `verdict line is ${verdictLine.length} chars (max ${VERDICT_LINE_MAX})`);
  }
  // So do GEO pills that wrap onto a second row.
  const pillCount =
    (verdictBox.match(/rounded-full border border-white\/15/g) ?? []).length +
    (verdictBox.match(/rounded-full border border-amber-300\/50/g) ?? []).length;
  if (pillCount > HERO_PILLS_MAX) {
    fail(where, `verdict box shows ${pillCount} pills (max ${HERO_PILLS_MAX})`);
  }

  // ---- Head-to-head pages: a CTA for both platforms, top and bottom ----
  if (spec.versusSlugs) {
    const bottomBox =
      main.match(/<section aria-labelledby="bottom-cta-heading"[\s\S]*?<\/section>/)?.[0] ?? "";
    for (const [label, box, placement] of [
      ["verdict box", verdictBox, "hero"],
      ["bottom CTA box", bottomBox, "end"],
    ]) {
      const targets = ctaButtons(box).map(
        (tag) => new URL(ctaHref(tag) || "/", SITE),
      );
      for (const slug of spec.versusSlugs) {
        const found = targets.some(
          (target) =>
            target.pathname === `/go/${slug}` &&
            target.searchParams.get("placement") === `${silo.placementPrefix}${placement}`,
        );
        if (!found) fail(where, `${label} has no /go/${slug} CTA`);
      }
    }
    // The side-by-side table sits in the hero, before any other section.
    const hero = main.slice(0, main.indexOf("</section>", main.indexOf("</section>") + 1));
    if (!/<table\b/.test(hero)) fail(where, "no side-by-side table in the hero");
  }

  // ---- Availability note with a fallback link ----
  if (spec.note) {
    if (!mainText.includes(silo.note.text)) fail(where, `note is missing: "${silo.note.text}"`);
    const scope = spec.noteInHero ? verdictBox : main;
    if (spec.noteInHero && !visibleText(verdictBox).includes(silo.note.text)) {
      fail(where, "availability note is not in the verdict box");
    }
    const hasFallback = ctaButtons(scope)
      .map((tag) => new URL(ctaHref(tag) || "/", SITE))
      .some(
        (target) =>
          target.searchParams.get("placement") === FALLBACK_PLACEMENT &&
          silo.note.fallbackSlugs.includes(target.pathname.slice("/go/".length)),
      );
    if (!hasFallback) {
      fail(where, `availability note has no fallback link to ${silo.note.fallbackSlugs.join(" or ")}`);
    }
  }

  // ---- Hub: every platform in the comparison table and in a card ----
  if (spec.path === silo.hub) {
    const targets = ctaButtons(html).map((tag) => new URL(ctaHref(tag) || "/", SITE));
    for (const slug of GO_SLUGS) {
      for (const placement of ["table", "card"]) {
        const found = targets.some(
          (target) =>
            target.pathname === `/go/${slug}` &&
            target.searchParams.get("placement") === `${silo.placementPrefix}${placement}`,
        );
        if (!found) fail(where, `hub has no ${placement} CTA for /go/${slug}`);
      }
    }
    if ((main.match(/aria-pressed=/g) ?? []).length < 3) fail(where, "hub has no region filter");
  }

  // ---- Header and footer wiring ----
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
  if (!header) fail(where, "no <header>");
  if (header.includes(silo.hub)) fail(where, `header links to ${silo.hub}`);
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  const footerLinks = (footer.match(/<a\b[^>]*>/g) ?? [])
    .map((tag) => attr(tag, "href"))
    .filter((href) => href.startsWith(silo.hub));
  if (footerLinks.length !== 1 || footerLinks[0] !== silo.hub) {
    fail(where, `footer ${silo.hub} links: ${JSON.stringify(footerLinks)}`);
  }

  // ---- SafeSearch-clean copy ----
  for (const [label, text] of [
    ["main", mainText],
    ["title", title],
    ["description", description],
  ]) {
    const hits = [...new Set([...text.matchAll(BLOCK_RE)].map((m) => m[1].toLowerCase()))];
    if (hits.length) fail(where, `blocked terms in ${label}: ${hits.join(", ")}`);
  }
  if (/<img\b/.test(main)) fail(where, "page body contains an image");
}

// ---- Every internal link resolves ----------------------------------------

const htmlByPath = new Map(pages.map(({ spec, html }) => [spec.path, html]));
for (const [path, from] of internalLinks) {
  if (path.startsWith("/_next/")) continue;
  const res = await fetch(`${base}${path}`, init);
  if (res.status !== 200) fail(from, `link ${path} -> ${res.status}`);
}
for (const [key, from] of fragmentLinks) {
  const [path, fragment] = key.split("#");
  const html = htmlByPath.get(path);
  if (html && !html.includes(`id="${fragment}"`)) fail(from, `link ${key} has no target element`);
}

// Partner URLs as configured, to compare each redirect against.
const destinations = new Map(
  [
    ...readFileSync(join(process.cwd(), "src/data/extraGoDestinations.ts"), "utf8").matchAll(
      /^\s*"?([a-z0-9-]+)"?:\s*"(https:\/\/[^"]+)"/gm,
    ),
  ].map((match) => [match[1], new URL(match[2])]),
);

const placeholderSlugs = new Set();
for (const [href, from] of goLinks) {
  const res = await fetch(`${base}${href}`, goInit);
  const location = res.headers.get("location") ?? "";
  if (res.status !== 307 || !location) {
    fail(from, `${href} -> ${res.status} ${location}`);
    continue;
  }
  const clicked = new URL(href, SITE);
  const slug = clicked.pathname.slice("/go/".length);
  const outbound = new URL(location, SITE);
  if (outbound.origin === SITE && outbound.pathname === PLACEHOLDER_PATH) {
    placeholderSlugs.add(slug);
    continue;
  }

  // The redirect keeps the partner URL and its own parameters (aff_sub5) and
  // adds the site, page and placement tags exactly once each.
  const expected = destinations.get(slug);
  if (!expected) {
    fail(from, `${href} -> ${location}, but ${slug} has no partner URL in extraGoDestinations.ts`);
    continue;
  }
  if (outbound.origin !== expected.origin || outbound.pathname !== expected.pathname) {
    fail(from, `${href} -> ${location}, expected ${expected.origin}${expected.pathname}`);
  }
  if ((location.match(/\?/g) ?? []).length !== 1) fail(from, `${href} -> ${location} has a malformed query`);
  const tags = {
    ...Object.fromEntries(expected.searchParams),
    aff_sub2: AFFILIATE_SITE_SUB,
    aff_sub3: clicked.searchParams.get("page"),
    aff_sub4: clicked.searchParams.get("placement"),
  };
  for (const [key, value] of Object.entries(tags)) {
    const actual = outbound.searchParams.getAll(key);
    if (actual.length !== 1 || actual[0] !== value) {
      fail(from, `${href} -> ${location}: ${key} is ${JSON.stringify(actual)}, expected "${value}"`);
    }
  }
}
for (const slug of GO_SLUGS) {
  if (!destinations.has(slug)) warnings.push(`/go/${slug} has no partner URL yet`);
}
for (const slug of GO_SLUGS) {
  if (![...goLinks.keys()].some((href) => href.startsWith(`/go/${slug}?`))) {
    fail("silo", `no CTA links to /go/${slug}`);
  }
}
if (placeholderSlugs.size) {
  warnings.push(
    `placeholder destinations still redirect to ${PLACEHOLDER_PATH}: ${[...placeholderSlugs].sort().join(", ")}`,
  );
}

// ---- Sitemap --------------------------------------------------------------

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const today = new Set([
  now.toISOString().slice(0, 10),
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
]);
for (const spec of PAGES) {
  const entry = sitemap.match(
    new RegExp(`<url>\\s*<loc>${SITE}${spec.path}</loc>[\\s\\S]*?</url>`),
  )?.[0];
  if (!entry) {
    fail("sitemap", `${spec.path} missing`);
    continue;
  }
  const lastmod = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? "";
  const modified = Date.parse(lastmod);
  if (Number.isNaN(modified) || modified > now.getTime() + 86_400_000) {
    fail("sitemap", `${spec.path} lastmod is "${lastmod}"`);
  } else if (flags.has("--lastmod-today") && !today.has(lastmod.slice(0, 10))) {
    fail("sitemap", `${spec.path} lastmod is "${lastmod}", expected today (${[...today].join(" or ")})`);
  }
}

// ---- Source scan -----------------------------------------------------------

for (const dir of [`src/data/${siloName}`, "src/components/silo"]) {
  for (const file of walk(join(process.cwd(), dir))) {
    const hits = [
      ...new Set([...readFileSync(file, "utf8").matchAll(BLOCK_RE)].map((m) => m[1].toLowerCase())),
    ];
    if (hits.length) fail(file, `blocked terms in source: ${hits.join(", ")}`);
  }
}

// ---- Report ---------------------------------------------------------------

console.log(`pages checked: ${pages.length}/${PAGES.length}`);
console.log(`internal links checked: ${internalLinks.size}, /go/ CTAs checked: ${goLinks.size}`);
for (const warning of warnings) console.log(`WARNING: ${warning}`);
console.log(failures.length ? failures.join("\n") : "all OK");
process.exit(failures.length ? 1 : 0);
