import type { HubCountrySlug } from "@/data/seo/offerRegistry";
import { seoBatch2NicheHubs } from "@/data/seo/seoBatch2Content";
import { withExpandedSections } from "@/data/seo/seoContentExpansions";
import type { SeoFaq, SeoLastUpdated, SeoRelatedLink, SeoSection } from "@/data/seo/seoTypes";

export type SeoNicheOfferCard = {
  slug: string;
  name: string;
  rank: number;
  blurb: string;
  reviewHref: string | null;
  guideHref?: string | null;
};

export type SeoNicheHubEntry = {
  ready: boolean;
  country: HubCountrySlug;
  niche: "hookup";
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  offers: SeoNicheOfferCard[];
  localTips: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  relatedReviews: SeoRelatedLink[];
  hubHref: string;
  hubLabel: string;
  lastUpdated: SeoLastUpdated;
};

export const seoNicheHubs: SeoNicheHubEntry[] = [
  {
    ready: true,
    country: "canada",
    niche: "hookup",
    path: "/canada/hookup-dating",
    title: "Hookup Dating Sites in Canada (2026 Ranked) | TheDateCompass",
    metaDescription:
      "Ranked casual hookup dating options listed for Canada—FuckFinder, RealSexClub, DirtyDating, and Singleflirt—with local tips, reviews, and FAQs for adults 18+.",
    h1: "Canada hookup dating: ranked sites we list for casual adults",
    intro:
      "Canadian adults searching for hookup dating need more than a global brand dump—they need options that actually appear on our Canada inventory. This niche hub ranks FuckFinder, RealSexClub, DirtyDating, and Singleflirt for casual and adult dating research, with local tips that stay grounded in how TheDateCompass covers Canada. It complements the main /canada hub instead of replacing it: here the lens is hookup-only, with unique copy written for this intent.",
    offers: [
      {
        slug: "fuckfinder",
        name: "FuckFinder",
        rank: 1,
        blurb:
          "Casual encounters positioning on the Canada inventory—strong first stop when you want direct hookup framing.",
        reviewHref: "/canada/fuckfinder-review",
        guideHref: "/canada/fuckfinder",
      },
      {
        slug: "realsexclub",
        name: "RealSexClub",
        rank: 2,
        blurb:
          "Adult social and dating listed for Canada; broader room if pure encounter branding feels too narrow.",
        reviewHref: "/canada/realsexclub-review",
      },
      {
        slug: "dirtydating",
        name: "DirtyDating",
        rank: 3,
        blurb:
          "Casual adult dating peer on the Canada list—useful second opinion beside FuckFinder.",
        reviewHref: "/canada/dirtydating-review",
      },
      {
        slug: "singleflirt",
        name: "Singleflirt",
        rank: 4,
        blurb:
          "Appears on the Canada hub shortlist for casual adult dating research.",
        reviewHref: "/canada/singleflirt-review",
      },
    ],
    localTips: [
      "Start on /canada for the full category mix, then return here when you only want casual/hookup rows.",
      "Province-level activity varies; treat national listings as starting points, not proof your city is busy.",
      "Prefer public first meetings in Canadian cities and tell a friend your plans.",
      "Watch for Romance scams that ask for Interac e-Transfer or gift cards—never pay a member directly.",
    ],
    sections: [
      {
        heading: "How this ranking works",
        paragraphs: [
          "Ranks reflect editorial usefulness for Canada hookup intent on TheDateCompass: clarity of casual positioning, presence on the Canada inventory or hub shortlist, and availability of Canada review/guide URLs. Ranks are not paid placements and are not based on secret member counts.",
          "CheekyCrush and NaughtyCharm are omitted because they are not Canada hub listings. Milf, granny, gay, trans, and fetish brands are omitted because this page is hookup-only.",
        ],
      },
      {
        heading: "Canada-specific research habits",
        paragraphs: [
          "Bilingual households and cross-border travel (especially near the US) sometimes pull people toward USA brand pages. If you live in Canada, prefer Canada review URLs and Canada /go country tokens so your research matches the hub you actually use.",
          "Winter dating culture and long distances between cities can slow offline meetups—chat longer before traveling between provinces, and keep expectations realistic for smaller markets.",
        ],
      },
      {
        heading: "Next steps after this hub",
        paragraphs: [
          "Open two ranked reviews, compare tone, then click Visit only when you are ready to leave for a provider site. For brand-vs-brand detail on related names, use alternatives pages such as FuckFinder alternatives once they are published and ready.",
          "The main Canada hub remains the home for mature, gay, trans, and fetish listings outside this niche.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the best hookup sites in Canada on TheDateCompass?",
        answer:
          "We currently rank FuckFinder, RealSexClub, DirtyDating, and Singleflirt for Canada hookup/casual research based on our Canada inventory and shortlist.",
      },
      {
        question: "Is CheekyCrush available in Canada?",
        answer:
          "Not on our Canada hub inventory. Use the ranked Canada list above instead.",
      },
      {
        question: "Are these sites free?",
        answer:
          "Pricing is not published on TheDateCompass. Confirm fees on each provider site.",
      },
      {
        question: "How is this different from /canada?",
        answer:
          "The Canada hub covers multiple niches. This page isolates hookup/casual listings with niche-specific intro, tips, and ranking.",
      },
    ],
    relatedReviews: [
      { href: "/canada/fuckfinder-review", label: "FuckFinder Canada review" },
      { href: "/canada/realsexclub-review", label: "RealSexClub Canada review" },
      { href: "/canada/dirtydating-review", label: "DirtyDating Canada review" },
    ],
    hubHref: "/canada",
    hubLabel: "Canada dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
  },
  {
    ready: true,
    country: "uk",
    niche: "hookup",
    path: "/uk/hookup-dating",
    title: "Hookup Dating Sites in the UK (2026) | TheDateCompass",
    metaDescription:
      "UK hookup dating shortlist: CheekyCrush and RealSexClub ranked for casual adults, with local tips, review links, and FAQs. Adults 18+.",
    h1: "UK hookup dating sites we list for casual adults",
    intro:
      "The UK hub carries fewer hookup-niche brands than Canada or Australia, but the two we do list—CheekyCrush and RealSexClub—cover distinct tones for British adults exploring casual dating. This niche page ranks those options, adds UK-specific caution notes, and links into reviews without duplicating the entire /uk hub article. Unique intro and tips keep it from being a country-name swap of another niche hub.",
    offers: [
      {
        slug: "cheekycrush",
        name: "CheekyCrush",
        rank: 1,
        blurb:
          "Playful casual dating listed for the UK—first pick when you want cheeky, low-pressure framing.",
        reviewHref: "/uk/cheekycrush-review",
      },
      {
        slug: "realsexclub",
        name: "RealSexClub",
        rank: 2,
        blurb:
          "Adult social and dating on the UK inventory—broader alternative beside CheekyCrush.",
        reviewHref: "/uk/realsexclub-review",
      },
    ],
    localTips: [
      "London and other large cities see more profile volume than rural areas—adjust expectations by region.",
      "Use UK reviews (/uk/...) rather than USA URLs when you want local page context.",
      "Be wary of anyone pushing off-platform payments in GBP vouchers or crypto.",
      "The main /uk hub still covers mature and trans listings outside this hookup view.",
    ],
    sections: [
      {
        heading: "Why only two ranked cards",
        paragraphs: [
          "Our UK inventory’s hookup/casual set is CheekyCrush plus RealSexClub. We require two or more active niche offers to publish a niche hub—and we meet that bar without inventing extra brands. FuckFinder and DirtyDating are not UK hub listings; they belong on other country niche hubs.",
          "Two cards can still be useful when the tones differ clearly: playful casual versus broader adult social.",
        ],
      },
      {
        heading: "UK research notes",
        paragraphs: [
          "Creative and compliance norms for adult advertising differ by market. What you see on a USA landing may not match UK site experiences after click-out. Always believe the provider’s live UK experience over an ad screenshot.",
          "If you need milf or trans options, leave this page and use the UK hub or those brands’ UK reviews instead of forcing them into a hookup ranking.",
        ],
      },
      {
        heading: "Compare further",
        paragraphs: [
          "CheekyCrush vs RealSexClub has a dedicated versus page for a verdict box and table. Alternatives pages expand each brand’s hookup peers across countries where they are listed.",
        ],
      },
    ],
    faqs: [
      {
        question: "What hookup sites do you list for the UK?",
        answer:
          "CheekyCrush and RealSexClub are the hookup/casual adult options on our UK hub inventory.",
      },
      {
        question: "Is FuckFinder on the UK hub?",
        answer:
          "No. See Canada, Australia, Germany, or Denmark inventories for FuckFinder.",
      },
      {
        question: "Which should I try first?",
        answer:
          "CheekyCrush for playful casual tone; RealSexClub for broader adult social framing. Confirm details on each provider site.",
      },
      {
        question: "Adults only?",
        answer:
          "Yes. All listings are for adults 18+.",
      },
    ],
    relatedReviews: [
      { href: "/uk/cheekycrush-review", label: "CheekyCrush UK review" },
      { href: "/uk/realsexclub-review", label: "RealSexClub UK review" },
      { href: "/uk/milffinder-review", label: "MilfFinder UK review" },
    ],
    hubHref: "/uk",
    hubLabel: "UK dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
  },
  {
    ready: true,
    country: "australia",
    niche: "hookup",
    path: "/australia/hookup-dating",
    title: "Hookup Dating Sites in Australia (2026 Ranked) | TheDateCompass",
    metaDescription:
      "Ranked Australia hookup dating sites: GoNaughty, CheekyCrush, FuckFinder, DirtyDating, and RealSexClub—with local tips and review links for adults 18+.",
    h1: "Australia hookup dating: ranked casual sites on our AU hub",
    intro:
      "Australia’s hub carries one of our densest hookup inventories: GoNaughty, CheekyCrush, FuckFinder, DirtyDating, and RealSexClub. This niche hub ranks those five for casual adult dating research with Australia-specific tips—distance, city concentration, and why an AU-local brand sits at the top. Copy is written for this page, not reused from Canada or UK niche hubs.",
    offers: [
      {
        slug: "gonaughty",
        name: "GoNaughty",
        rank: 1,
        blurb:
          "Australia-only hub listing—best first stop when you want local naughty dating framing.",
        reviewHref: "/australia/gonaughty-review",
        guideHref: "/offers/gonaughty-australia",
      },
      {
        slug: "cheekycrush",
        name: "CheekyCrush",
        rank: 2,
        blurb:
          "Playful casual dating listed for Australia alongside USA/UK.",
        reviewHref: "/australia/cheekycrush-review",
      },
      {
        slug: "fuckfinder",
        name: "FuckFinder",
        rank: 3,
        blurb:
          "Casual encounters brand on the Australia inventory with a dedicated AU review.",
        reviewHref: "/australia/fuckfinder-review",
        guideHref: "/australia/fuckfinder",
      },
      {
        slug: "dirtydating",
        name: "DirtyDating",
        rank: 4,
        blurb:
          "Casual adult dating peer for Australians comparing beyond FuckFinder.",
        reviewHref: "/australia/dirtydating-review",
      },
      {
        slug: "realsexclub",
        name: "RealSexClub",
        rank: 5,
        blurb:
          "Adult social/dating listed for Australia—broader tone at the end of the hookup shortlist.",
        reviewHref: "/australia/realsexclub-review",
      },
    ],
    localTips: [
      "Coastal capitals dominate online dating volume; remote areas may feel quieter—plan video chats before long trips.",
      "GoNaughty’s Australia guide is worth reading if you want AU-specific landing context.",
      "Scam patterns still apply: refuse overseas gift requests and fake military/mining overtime stories.",
      "Use /australia for mature, gay, trans, and fetish listings outside this hookup ranking.",
    ],
    sections: [
      {
        heading: "Why GoNaughty ranks first here",
        paragraphs: [
          "For an Australia hookup hub, a brand listed only for Australia deserves the top educational slot: it answers local intent without diluting focus across six other countries. That does not mean it is objectively “better” than CheekyCrush or FuckFinder for every person—it means it is the most AU-specific listing we have in-niche.",
          "Multi-country brands still matter for Australians who want backup options or different tones, which is why five cards appear.",
        ],
      },
      {
        heading: "Using AU reviews",
        paragraphs: [
          "Prefer /australia/*-review URLs when they exist for your shortlist. They carry Australia-oriented enrichment where we have published it. Pair two reviews, then click outbound Visit buttons with eyes open on billing screens.",
        ],
      },
      {
        heading: "Safety across long distances",
        paragraphs: [
          "Interstate meetups need extra caution: share itineraries, use public venues, and be skeptical of anyone who refuses a live video check after lengthy chat. Adult platforms do not replace your judgment.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the best hookup sites in Australia on your hub?",
        answer:
          "We rank GoNaughty, CheekyCrush, FuckFinder, DirtyDating, and RealSexClub for Australia hookup research.",
      },
      {
        question: "Why is GoNaughty #1?",
        answer:
          "It is the Australia-only hub listing in this niche, so it leads an AU-specific hookup guide. Personal fit may still favor another brand’s tone.",
      },
      {
        question: "Is NaughtyCharm listed for Australia?",
        answer:
          "No. NaughtyCharm is USA-only on TheDateCompass.",
      },
      {
        question: "Where is the main Australia hub?",
        answer:
          "Visit /australia for the full multi-niche comparison.",
      },
    ],
    relatedReviews: [
      { href: "/australia/gonaughty-review", label: "GoNaughty Australia review" },
      { href: "/australia/cheekycrush-review", label: "CheekyCrush Australia review" },
      { href: "/australia/fuckfinder-review", label: "FuckFinder Australia review" },
    ],
    hubHref: "/australia",
    hubLabel: "Australia dating hub",
    lastUpdated: { label: "December 2026", iso: "2026-12-16" },
  },
  ...seoBatch2NicheHubs,
];

export function getSeoNicheHub(path: string): SeoNicheHubEntry | undefined {
  const entry = seoNicheHubs.find((item) => item.path === path);
  if (!entry) return undefined;
  return {
    ...entry,
    sections: withExpandedSections(entry.path, entry.sections),
  };
}

export function getReadySeoNicheHubs(): SeoNicheHubEntry[] {
  return seoNicheHubs.filter((entry) => entry.ready);
}

export function getReadyNicheHubsForCountry(country: HubCountrySlug): SeoNicheHubEntry[] {
  return seoNicheHubs.filter((entry) => entry.ready && entry.country === country);
}
