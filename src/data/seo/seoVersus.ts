import type { HubCountrySlug } from "@/data/seo/offerRegistry";
import { seoBatch2Versus } from "@/data/seo/seoBatch2Content";
import { withExpandedSections } from "@/data/seo/seoContentExpansions";
import type { SeoFaq, SeoLastUpdated, SeoRelatedLink, SeoSection } from "@/data/seo/seoTypes";

export type SeoVersusRow = {
  label: string;
  a: string;
  b: string;
};

export type SeoVersusEntry = {
  ready: boolean;
  slug: string;
  path: string;
  offerA: string;
  offerB: string;
  nameA: string;
  nameB: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  verdict: string;
  audienceNote: string;
  table: SeoVersusRow[];
  whoShouldPickA: string[];
  whoShouldPickB: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  relatedReviews: SeoRelatedLink[];
  hubHref: string;
  hubLabel: string;
  lastUpdated: SeoLastUpdated;
  /** When set, page copy and CTAs emphasize this market only. */
  usaOnly?: boolean;
  ctaCountry: HubCountrySlug | "global";
};

export const seoVersus: SeoVersusEntry[] = [
  {
    ready: true,
    slug: "milffinder-vs-grannyhunter",
    path: "/compare/milffinder-vs-grannyhunter",
    offerA: "milffinder",
    offerB: "grannyhunter",
    nameA: "MilfFinder",
    nameB: "Grannyhunter",
    title: "MilfFinder vs Grannyhunter: Which Mature Site Fits? | TheDateCompass",
    metaDescription:
      "Side-by-side MilfFinder vs Grannyhunter for mature dating—verdict, country coverage, audience fit, and FAQs. Adults 18+.",
    h1: "MilfFinder vs Grannyhunter for mature dating",
    intro:
      "MilfFinder and Grannyhunter are the two mature-dating brands we list most often side by side. Both target adults who want age-aware chemistry rather than generic swipe apps, but they do not cover the same countries on TheDateCompass and they do not sell the same branding story. This versus page gives a clear verdict, a comparison table, and who should pick which—without pretending we operate either platform.",
    verdict:
      "Pick MilfFinder when you want mature singles positioning in the USA, UK, Canada, or Australia and prefer marketing that is not granny-forward. Pick Grannyhunter when age-specific mature framing matches your intent, or when you need a mature listing on Germany, France, or Denmark hubs where MilfFinder is not in our inventory. If you are undecided inside the four shared English markets, start with the brand whose labeling matches how you want to be approached, then confirm fees and tools on the provider site.",
    audienceNote:
      "Mature-adjacent comparison only. Not a hookup-vs-mature mashup and not a ranking of “best overall dating site.”",
    table: [
      { label: "Primary niche on TDC", a: "Milf / mature dating", b: "Granny / mature dating" },
      { label: "Hub countries", a: "USA, UK, Canada, Australia", b: "All 7 English hubs" },
      { label: "Free trial (TDC)", a: "Confirm on provider site", b: "Confirm on provider site" },
      { label: "Pricing (TDC)", a: "Not published here", b: "Not published here" },
      { label: "Audience emphasis", a: "Mature singles, conversation, chemistry", b: "Mature, age-specific preferences" },
      { label: "Best when", a: "You want mature without granny labeling", b: "You want age-forward mature discovery" },
    ],
    whoShouldPickA: [
      "Adults in USA, UK, Canada, or Australia who prefer milf/mature framing over granny-forward creative",
      "Readers already comparing MilfFinder landings and reviews who want a named peer check against Grannyhunter",
      "People who bounce off age-specific granny wording but still want mature rooms",
    ],
    whoShouldPickB: [
      "Adults who want mature dating with explicit age-forward positioning",
      "Visitors using Germany, France, or Denmark hubs where MilfFinder is not listed",
      "Readers who want the same mature brand available across every English hub we publish",
    ],
    sections: [
      {
        heading: "What “mature” means on each listing",
        paragraphs: [
          "On TheDateCompass, both brands sit in mature dating categories, but the story differs. MilfFinder copy across our reviews and landings stresses mature singles, genuine conversation, and chemistry. Grannyhunter copy stresses mature connections and age-specific preferences. Neither description is a laboratory measurement of member ages; it is how the brands are positioned in our editorial inventory.",
          "If your own age and intent align with being found through granny-forward discovery, Grannyhunter is the more coherent match. If that framing feels wrong in your profile or in how you want messages to start, MilfFinder is usually the better first click inside shared markets.",
        ],
      },
      {
        heading: "Country coverage is a real differentiator",
        paragraphs: [
          "Shared hubs: USA, UK, Canada, Australia. On those four, the versus decision is mostly about branding and personal comfort. Non-shared hubs for MilfFinder: Germany, France, Denmark list Grannyhunter (and not MilfFinder) today. That is the clearest objective win for Grannyhunter in our data model.",
          "Always re-check the live provider site after click-out. Hub inventory means we list the offer for that country guide; it is not a legal guarantee of service in every city or postal code.",
        ],
      },
      {
        heading: "Pricing, trials, and features we will not invent",
        paragraphs: [
          "TheDateCompass does not publish verified price sheets for these brands. Free signup claims, premium upsells, boosts, or trials change often. Our table marks pricing and trials as “confirm on provider site” on purpose. Feature bullets on reviews come from listing text and editorial notes—not from undisclosed private dashboards.",
          "Use outbound Visit buttons when you are ready to verify those details yourself. Links route through /go/{slug} with tracking parameters for placement and page.",
        ],
      },
      {
        heading: "Related research paths",
        paragraphs: [
          "If neither brand fits, open the MilfFinder or Grannyhunter alternatives pages for RealSexClub and CheekyCrush in the mature-adjacent pool. For country-level browsing, use the matching country hub rather than this versus URL alone.",
          "Read the USA reviews for both brands when you want long-form context, then return here for the condensed verdict.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who wins MilfFinder vs Grannyhunter?",
        answer:
          "There is no universal winner. Choose MilfFinder for mature-without-granny framing in USA/UK/Canada/Australia; choose Grannyhunter for age-forward mature intent or for DE/FR/DK hub coverage.",
      },
      {
        question: "Are both sites free?",
        answer:
          "We do not publish live pricing. Check each provider site after following an outbound link.",
      },
      {
        question: "Can I use both?",
        answer:
          "Yes, if you manage billing carefully. Many adults trial two platforms briefly; cancel anything you stop using.",
      },
      {
        question: "Is this page USA-only?",
        answer:
          "No. It covers all hubs where either brand appears, with explicit notes where MilfFinder is missing.",
      },
    ],
    relatedReviews: [
      { href: "/usa/milffinder-review", label: "MilfFinder USA review" },
      { href: "/usa/grannyhunter-review", label: "Grannyhunter USA review" },
      { href: "/canada/milffinder-review", label: "MilfFinder Canada review" },
    ],
    hubHref: "/usa",
    hubLabel: "USA dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
    ctaCountry: "usa",
  },
  {
    ready: true,
    slug: "manfinder-vs-gaybloom",
    path: "/compare/manfinder-vs-gaybloom",
    offerA: "manfinder",
    offerB: "gaybloom",
    nameA: "Manfinder",
    nameB: "GayBloom",
    title: "Manfinder vs GayBloom (USA): Gay Dating Compared | TheDateCompass",
    metaDescription:
      "USA-only comparison of Manfinder vs GayBloom—verdict, audience fit, feature table, and FAQs for gay dating research. Adults 18+.",
    h1: "Manfinder vs GayBloom — USA gay dating comparison",
    intro:
      "This versus page is intentionally USA-focused. GayBloom appears on our USA inventory and USA guide, while Manfinder is listed on multiple country hubs including the USA. If you are researching outside the United States, treat GayBloom as out of scope on TheDateCompass today and use Manfinder’s local country pages instead. Inside the USA, both brands target men seeking men, with different creative and landing treatments on our site.",
    verdict:
      "For USA adults comparing these two only: choose Manfinder if you want the brand we also document across multiple non-US hubs and a long trail of Manfinder landings/reviews; choose GayBloom if you specifically want the USA GayBloom guide experience and creative we publish at /usa/gaybloom. Neither is declared “more legit” by member counts we do not have—verify safety tools and billing on each provider site.",
    audienceNote:
      "USA only. GayBloom is not listed on UK/Canada/Australia/Germany/France/Denmark hubs in our data.",
    table: [
      { label: "Primary niche", a: "Gay dating", b: "Gay dating" },
      { label: "TDC hub countries", a: "USA + CA, AU, DE, FR, DK", b: "USA only" },
      { label: "USA review / guide", a: "/usa/manfinder-review", b: "/usa/gaybloom (guide; review URL canonicalizes)" },
      { label: "Free trial (TDC)", a: "Confirm on provider site", b: "Confirm on provider site" },
      { label: "Pricing (TDC)", a: "Not published here", b: "Not published here" },
      { label: "Best when", a: "You want multi-market Manfinder continuity", b: "You want the USA GayBloom-specific guide path" },
    ],
    whoShouldPickA: [
      "USA men who also travel or browse other Manfinder country pages we publish",
      "Readers who want the fuller Manfinder review URL pattern on /usa/manfinder-review",
      "People who already know Manfinder creative and want a familiar brand",
    ],
    whoShouldPickB: [
      "USA visitors specifically evaluating GayBloom from /usa/gaybloom",
      "Readers who want a USA-only gay dating option alongside Manfinder—not a multi-country GayBloom rollout",
      "People comparing two USA gay listings before committing to paid features",
    ],
    sections: [
      {
        heading: "Why we mark this USA-only",
        paragraphs: [
          "GayBloom’s TheDateCompass footprint is USA-centric in inventory and guides. Publishing a global Manfinder vs GayBloom article would mislead Canadian or European readers into thinking GayBloom is listed on their local hubs. We would rather constrain the page and say so in the H1 supporting copy than inflate geographic claims.",
          "Manfinder remains available for non-US research via /canada/manfinder, /australia/manfinder, /de/manfinder, and related reviews where reviewReady is true.",
        ],
      },
      {
        heading: "How the USA pages differ",
        paragraphs: [
          "Manfinder USA review content follows our standard provider review layout. GayBloom’s primary long-form USA URL is /usa/gaybloom; the /usa/gaybloom-review path exists with canonical handling toward the guide. When you link out for signup, both still use /go tracking slugs.",
          "Creatively, treat them as peer gay dating options for men seeking men—not as interchangeable clones. Spend time in each preview flow if both interest you.",
        ],
      },
      {
        heading: "Safety and expectations",
        paragraphs: [
          "Gay dating platforms face the same fake-profile and scam patterns as other adult dating niches. Use strong photos carefully, reverse-search suspicious images when needed, and never wire money to someone you have not met. Our spotting-fakes guide expands on those habits.",
          "TheDateCompass may earn commissions from outbound clicks. That affiliate relationship does not mean we moderate either community.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is GayBloom available in Canada or the UK on your site?",
        answer:
          "No. Our hub inventories list GayBloom for the USA only. Use Manfinder for non-US gay dating listings we publish.",
      },
      {
        question: "Which is better for beginners?",
        answer:
          "Both can work for beginners in the USA. Pick based on which guide/review creative feels clearer, then confirm signup steps on the provider site.",
      },
      {
        question: "Do you list other gay brands?",
        answer:
          "On USA hubs, Manfinder and GayBloom are the gay dating brands in inventory. We skipped thin alternatives pages because a two-brand pool does not support a full alternatives article.",
      },
      {
        question: "Where should non-US readers go?",
        answer:
          "Start at your country hub and open Manfinder’s local guide or review if listed. Skip this versus page for decision-making outside the USA.",
      },
    ],
    relatedReviews: [
      { href: "/usa/manfinder-review", label: "Manfinder USA review" },
      { href: "/usa/gaybloom", label: "GayBloom USA guide" },
      { href: "/gay-dating", label: "Gay dating hub" },
    ],
    hubHref: "/usa",
    hubLabel: "USA dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
    usaOnly: true,
    ctaCountry: "usa",
  },
  {
    ready: true,
    slug: "cheekycrush-vs-realsexclub",
    path: "/compare/cheekycrush-vs-realsexclub",
    offerA: "cheekycrush",
    offerB: "realsexclub",
    nameA: "CheekyCrush",
    nameB: "RealSexClub",
    title: "CheekyCrush vs RealSexClub: Casual Adult Dating | TheDateCompass",
    metaDescription:
      "Compare CheekyCrush and RealSexClub—verdict, overlapping countries (USA, UK, Australia), audience fit, and FAQs for hookup-leaning adults 18+.",
    h1: "CheekyCrush vs RealSexClub for casual adult dating",
    intro:
      "CheekyCrush and RealSexClub overlap on three important English hubs: the United States, the United Kingdom, and Australia. CheekyCrush leans playful casual dating; RealSexClub leans adult social and direct connections with much wider hub coverage overall. If you are choosing between these two names from ads or hub tables, this page is the tie-breaker.",
    verdict:
      "Choose CheekyCrush when you want playful casual dating creative and you are browsing USA, UK, or Australia. Choose RealSexClub when you want broader adult social framing, when you also need coverage on Canada/Germany/France/Denmark hubs, or when CheekyCrush’s tone feels too light for what you want. On the three shared hubs, tone is the main differentiator—we do not crown a universal quality winner without live testing claims we cannot verify.",
    audienceNote:
      "Same niche family: hookup / casual adult dating. Not a mature-vs-casual comparison.",
    table: [
      { label: "Primary niche", a: "Casual / hookup dating", b: "Adult dating / social" },
      { label: "Hub countries", a: "USA, UK, Australia", b: "All 7 English hubs" },
      { label: "Shared hubs", a: "USA, UK, Australia", b: "USA, UK, Australia" },
      { label: "Free trial (TDC)", a: "Confirm on provider site", b: "Confirm on provider site" },
      { label: "Pricing (TDC)", a: "Not published here", b: "Not published here" },
      { label: "Best when", a: "Playful casual intent in US/UK/AU", b: "Broader adult social intent or extra countries" },
    ],
    whoShouldPickA: [
      "USA, UK, or Australia adults who like playful casual branding",
      "Readers coming from CheekyCrush landings who want a structured comparison before signup",
      "People who already tried broader adult social sites and want a cheekier room",
    ],
    whoShouldPickB: [
      "Adults who want one brand listed across all seven English hubs",
      "Canada, Germany, France, or Denmark hub visitors (CheekyCrush is not listed there)",
      "Readers who prefer adult social framing over playful casual creative",
    ],
    sections: [
      {
        heading: "Shared markets: how to decide",
        paragraphs: [
          "In USA, UK, and Australia, both brands appear in our inventories. Read the local reviews, skim signup promises on each provider, and pick the tone that matches how you want first messages to feel. Playful casual versus broader adult social is a preference, not a morality ranking.",
          "If you still cannot choose, open both free entry points if available, message lightly for a few days, and keep paid upgrades off until you see whether conversations feel real.",
        ],
      },
      {
        heading: "Non-shared markets",
        paragraphs: [
          "RealSexClub’s seven-hub footprint wins by default anywhere CheekyCrush is absent from our country lists. Do not force CheekyCrush into Canada or EU hubs based on this versus page—use local hookup listings like FuckFinder or DirtyDating where we actually list them.",
        ],
      },
      {
        heading: "Legitimacy and risk",
        paragraphs: [
          "Both are third-party adult platforms marketed for adults 18+. “Legit” still means you must watch for scams, pushy upsells, and fake photos. Pair this versus page with our hookup legitimacy guide and fake-profile guide when those are published.",
          "Affiliate clicks may earn TheDateCompass a commission. That is disclosed sitewide and does not change provider terms.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which is better in the UK?",
        answer:
          "Both are listed on the UK hub. Choose CheekyCrush for playful casual tone and RealSexClub for broader adult social positioning—confirm live details on each site.",
      },
      {
        question: "Is CheekyCrush on the Canada hub?",
        answer:
          "No. Canadians should not use CheekyCrush as a local hub listing; RealSexClub is listed for Canada.",
      },
      {
        question: "Do you publish prices?",
        answer:
          "No. Pricing and trials must be confirmed on the provider websites.",
      },
      {
        question: "Where are full alternatives lists?",
        answer:
          "See /alternatives/cheekycrush and /alternatives/realsexclub for wider hookup shortlists.",
      },
    ],
    relatedReviews: [
      { href: "/usa/cheekycrush-review", label: "CheekyCrush USA review" },
      { href: "/usa/realsexclub-review", label: "RealSexClub USA review" },
      { href: "/uk/cheekycrush-review", label: "CheekyCrush UK review" },
    ],
    hubHref: "/usa",
    hubLabel: "USA dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
    ctaCountry: "usa",
  },
  ...seoBatch2Versus,
];

export function getSeoVersus(slug: string): SeoVersusEntry | undefined {
  const entry = seoVersus.find((item) => item.slug === slug);
  if (!entry) return undefined;
  return {
    ...entry,
    sections: withExpandedSections(entry.path, entry.sections),
  };
}

export function getReadySeoVersus(): SeoVersusEntry[] {
  return seoVersus.filter((entry) => entry.ready);
}

export function getReadyVersusForOffer(offerSlug: string): SeoVersusEntry[] {
  return seoVersus.filter(
    (entry) =>
      entry.ready && (entry.offerA === offerSlug || entry.offerB === offerSlug),
  );
}
