import type { CountryFaqItem } from "@/components/country/common/CountryFaqSection";

export type ExpandedReviewAlternative = {
  href: string;
  label: string;
};

export type ExpandedReviewExtras = {
  lastUpdated: { label: string; iso: string };
  /** Editorial rating reused from USA inventory when available for the brand. */
  reviewRating?: number;
  verdictBestFor: string;
  verdictNotFor: string;
  verdictSummary: string;
  verdictPriceLine: string;
  whoItSuits: string[];
  signupSteps: string[];
  featuresBody: string[];
  pricingNote: string;
  safetyTips: string[];
  countryAngle: string[];
  alternatives: ExpandedReviewAlternative[];
  /** When set, render a natural link to the MilfFinder sign-up guide. */
  milfDatingGuideNote?: string;
};

export const EXPANDED_REVIEW_LAST_UPDATED = {
  label: "December 16, 2026",
  iso: "2026-12-16",
} as const;

const CANADA_MILFFINDER: ExpandedReviewExtras = {
  lastUpdated: EXPANDED_REVIEW_LAST_UPDATED,
  reviewRating: 4.5,
  verdictBestFor:
    "Canadian adults 18+ who want mature dating with conversation-first messaging and a short signup path rather than a long questionnaire.",
  verdictNotFor:
    "People who need published CAD price sheets, city-level member counts, or a site TheDateCompass operates and moderates.",
  verdictSummary:
    "MilfFinder sits in our Canada mature-dating inventory as a low-pressure option for genuine conversations and chemistry. Our MilfFinder guides reference free-to-join browsing; any paid upgrades appear only on the provider site. Editorial rating from our USA inventory listing: 4.5/5.",
  verdictPriceLine:
    "Free-to-join / browsing is referenced in our guides. Confirm current CAD pricing and any paid upgrades only on the provider site—TheDateCompass does not publish a live fee table.",
  whoItSuits: [
    "If you are browsing Canada mature dating options and prefer chemistry over lengthy match quizzes, MilfFinder is listed for that intent. Our Canada enrichment describes mature singles, private messaging, streamlined signup, and phone-or-desktop use once you reach the destination.",
    "It is a better fit when you already expect to leave TheDateCompass, create the account on the operator’s domain, and manage privacy settings there. It is a weaker fit if you need us to verify live activity in a specific province or to host support tickets—we do neither.",
    "Adults comparing several Canada listings can keep this review beside Manfinder, FetishPartner, and the Canada hub shortlist so the category focus stays clear before you click Visit.",
    "Readers who already know they want mature dating—not gay dating or fetish-first communities—can treat this page as the Canada-specific checkpoint before following a tracked Visit link. If your intent is mixed, open the hub first and filter by category so you do not conflate listings.",
  ],
  signupSteps: [
    "Open a Visit MilfFinder button on this page so the tracked affiliate redirect loads the provider in a new tab.",
    "Complete the provider’s age and eligibility checks; TheDateCompass does not collect registration details.",
    "Build a short profile with photos and preferences using the tools on the destination site.",
    "Set privacy controls, then browse and message—confirm any CAD upgrade prompts on that site before paying.",
  ],
  featuresBody: [
    "Search and browse: Our Canada points highlight profile browsing aimed at mature singles who want genuine conversation. Filters and discovery tools live on the provider product; we do not mirror a live search UI here.",
    "Messaging: Private messaging is listed so you can explore chemistry at your own pace after signup. Keep early chats on-platform when possible and treat money requests from new contacts as a red flag.",
    "Profiles: Expect a concise profile flow rather than a long compatibility survey—consistent with our MilfFinder offer copy about easy signup and mature audiences.",
    "Mobile: Listings note phone and desktop usability. Confirm the current mobile experience on the provider site after you arrive.",
    "What we do not claim: live match counts, response-time SLAs, or moderated success stories for Canadian cities. Those details—if shown anywhere—belong on the operator’s site after you create an account.",
  ],
  pricingNote:
    "Pricing in Canadian dollars is not published on TheDateCompass. Free-to-join language appears on our MilfFinder landing, but free versus paid features can change. Confirm current CAD amounts, trials, and renewals only on the provider site before you enter payment details. If a checkout screen shows a currency other than CAD, resolve that with the operator before you pay—we cannot adjust billing on your behalf.",
  safetyTips: [
    "Use privacy settings on the destination site before you share location details or workplace information.",
    "Keep conversations on the platform until you are comfortable meeting; never send money or identity documents to someone you just met.",
    "Report and block suspicious profiles with the provider’s tools—TheDateCompass cannot moderate MilfFinder accounts.",
    "Read the operator’s privacy policy for data retention; our site policy only covers TheDateCompass analytics.",
    "Treat unsolicited links to off-site wallets or “verification fees” as warning signs and leave the chat.",
  ],
  countryAngle: [
    "Canadian readers often start with major hubs such as Toronto, Vancouver, Montreal, Calgary, and Ottawa when they explore mature dating—treat those names as example markets people commonly check, not as verified live member density from TheDateCompass.",
    "Compare this listing with other Canada reviews and the Canada hub so you can see gay dating, fetish, and casual options in one place before committing to an outbound signup.",
    "For a step-by-step MilfFinder sign-up overview that sits outside this country review, see our MilfFinder sign-up guide.",
    "If you travel between provinces, re-check the provider’s eligibility and privacy settings when you land—regional rules are controlled by the operator, not by this review page.",
  ],
  alternatives: [
    { href: "/canada/manfinder-review", label: "Manfinder Canada review" },
    { href: "/canada/fetishpartner-review", label: "FetishPartner Canada review" },
    { href: "/canada", label: "Canada dating comparison hub" },
  ],
  milfDatingGuideNote:
    "Want the product-level walkthrough? Read our MilfFinder sign-up guide for signup framing, free-to-join notes, and what to verify outbound.",
};

const CANADA_MANFINDER: ExpandedReviewExtras = {
  lastUpdated: EXPANDED_REVIEW_LAST_UPDATED,
  reviewRating: 4.8,
  verdictBestFor:
    "Canadian men 18+ looking for gay dating and social chat with other men, with quick signup and messaging rather than a long questionnaire.",
  verdictNotFor:
    "Anyone who needs published CAD fees, city activity stats from TheDateCompass, or a platform we operate ourselves.",
  verdictSummary:
    "Manfinder is listed on our Canada hub for gay dating and social connections. Our ManFinder materials emphasise profile browsing, private messaging, and a fast signup path. Editorial rating from our USA inventory listing: 4.8/5.",
  verdictPriceLine:
    "We do not publish Manfinder CAD pricing. Confirm free versus paid features and current fees only on the provider site after you follow a Visit link.",
  whoItSuits: [
    "This Canada review is aimed at men who want to meet other men for dating or social chat. Our enrichment notes mobile-and-desktop browsing, private messaging, and a clear gay-dating focus beside other Canada adult listings.",
    "Choose it when you are comfortable completing registration on the provider domain and comparing it with other Canada options first. Skip it if you need us to guarantee local member counts—we do not audit live Canadian city activity.",
    "If you already use our Canada Manfinder guide page, this review adds comparison context, safety reminders, and outbound CTAs without replacing that guide.",
    "Men who want mature-women dating or fetish-first communities should open those Canada reviews instead—Manfinder’s inventory focus stays on men seeking men, and mixing intents usually wastes a signup.",
  ],
  signupSteps: [
    "Click Visit Manfinder so our tracked Canada go-link opens the provider in a new tab.",
    "Pass the operator’s age and eligibility screens on their site only.",
    "Create a profile oriented toward men seeking men; add photos and basics using their form.",
    "Adjust privacy settings, then start browsing and messaging—check any paid prompts in CAD on the destination before subscribing.",
  ],
  featuresBody: [
    "Search: Inventory copy positions Manfinder for men looking to meet other men. Discovery tools and filters belong to the live product.",
    "Messaging: Private messaging is a core listed point across our ManFinder guides—use it for early conversations before sharing personal contact channels.",
    "Profiles: Quick signup is highlighted so you can move from account creation to browsing without a lengthy survey.",
    "Mobile: Works on phone or desktop per our Canada points; validate the current UI after redirect.",
    "Support boundaries: Account recovery, billing disputes, and profile disputes go to the operator. TheDateCompass affiliate links do not create a support relationship with us.",
  ],
  pricingNote:
    "TheDateCompass does not publish Manfinder fees in CAD (or any currency). Free features and paid upgrades—if offered—are shown only on the provider site. Confirm amounts, billing cycles, and cancellation rules there before you pay. Screenshot or save the checkout summary if you need a record later—we cannot retrieve provider invoices.",
  safetyTips: [
    "Prefer on-platform chat until you trust the other person; be cautious with off-site payment or gift requests.",
    "Use block/report tools on the destination for fake or abusive profiles.",
    "Limit what you share in public profile fields (exact address, employer, financial details).",
    "Review the provider privacy policy separately from TheDateCompass’s own privacy page.",
    "If someone pressures you to move to an unknown payment app immediately after matching, pause and reassess.",
  ],
  countryAngle: [
    "Men browsing from Canada often look at larger centres such as Toronto, Vancouver, Montreal, and Calgary when they try gay dating apps—those are example hubs readers commonly check, not verified density figures from our inventory.",
    "Stack this page against the Canada hub and nearby reviews so you can see mature dating and niche adult options without mixing categories.",
    "A dedicated Canada Manfinder guide also exists if you want brand landing copy beyond this review.",
    "When you compare Manfinder with MilfFinder on the Canada hub, keep the audience difference front and centre: men seeking men versus mature dating for a broader adult audience.",
  ],
  alternatives: [
    { href: "/canada/milffinder-review", label: "MilfFinder Canada review" },
    { href: "/canada/fetishpartner-review", label: "FetishPartner Canada review" },
    { href: "/canada", label: "Canada dating comparison hub" },
    { href: "/canada/manfinder", label: "Canada Manfinder guide" },
  ],
};

const AUSTRALIA_MILFFINDER: ExpandedReviewExtras = {
  lastUpdated: EXPANDED_REVIEW_LAST_UPDATED,
  reviewRating: 4.5,
  verdictBestFor:
    "Australian adults 18+ who want mature dating with conversation-led chemistry and a straightforward signup path.",
  verdictNotFor:
    "Readers who need published AUD price lists, verified city member counts, or hands-on product testing claims from TheDateCompass.",
  verdictSummary:
    "MilfFinder appears on our Australia hub for mature dating—conversation-first connections rather than a questionnaire-heavy match flow. Free-to-join language appears in our MilfFinder materials; confirm live AUD terms outbound. Editorial rating from our USA inventory listing: 4.5/5.",
  verdictPriceLine:
    "Free-to-join / browsing is referenced in our guides. Confirm current AUD pricing and paid upgrades only on the provider site—we do not publish Australian fee amounts.",
  whoItSuits: [
    "Aussie visitors comparing mature dating listings will find MilfFinder framed for adults who prefer genuine conversation and chemistry. Our Australia enrichment calls out messaging, easy signup, and 18+ positioning on the hub.",
    "It fits people who accept that registration, billing, and support happen on the provider site. It does not fit anyone expecting TheDateCompass to verify Sydney-versus-Melbourne activity levels—we do not publish those stats.",
    "Use this review together with GoNaughty and other Australia reviews so casual versus mature intents stay distinct before you click through.",
    "If you already favour discreet casual dating over mature conversation-first dating, start with GoNaughty’s Australia review instead, then return here only if mature dating is still the goal.",
  ],
  signupSteps: [
    "Tap Visit MilfFinder to open the tracked Australia destination in a new tab.",
    "Complete the provider’s age gate and any regional eligibility checks on their domain.",
    "Fill a short profile focused on mature dating preferences and photos.",
    "Set privacy options, browse, and message—confirm AUD pricing prompts only on that site before paying.",
  ],
  featuresBody: [
    "Search and browse: Listed for mature dating conversations for Australian adults. Live filters stay on the operator product.",
    "Messaging: Private messaging supports pace-your-own chemistry checks after you join.",
    "Profiles: Streamlined signup aligns with our MilfFinder offer guides that stress easy account creation.",
    "Mobile: Phone and desktop use is referenced in inventory points; confirm the current experience outbound.",
    "Honesty limits: We summarise inventory points and offer-guide language. We do not claim hands-on Australian product testing unless a page explicitly says so.",
  ],
  pricingNote:
    "We do not publish MilfFinder prices in Australian dollars. Free-to-join notes on our offer pages are not a live AUD price sheet. Check current fees, upgrades, and renewals on the provider site only. If checkout currency looks unexpected, resolve it with the operator before completing payment.",
  safetyTips: [
    "Enable privacy controls before sharing suburb-level location or workplace details.",
    "Stay on-platform for early chats; avoid wiring money to new contacts.",
    "Use the destination’s report tools for suspicious profiles—TheDateCompass cannot remove them.",
    "Read the operator privacy policy for member data handling.",
    "Be sceptical of profiles that push you off-platform within the first few messages.",
  ],
  countryAngle: [
    "Australian readers often consider major hubs such as Sydney, Melbourne, Brisbane, Perth, and Adelaide when exploring mature dating—use those as example markets people commonly check, not as TheDateCompass activity claims.",
    "Local alternatives on our Australia inventory include GoNaughty for casual/discreet adult dating and other hub listings—compare categories before you sign up.",
    "For product-level signup framing, see our MilfFinder sign-up guide.",
    "Interstate travel is common—reconfirm privacy and location settings on the provider when you move between cities rather than assuming one profile setup fits every trip.",
  ],
  alternatives: [
    { href: "/australia/gonaughty-review", label: "GoNaughty Australia review" },
    { href: "/australia/fuckfinder-review", label: "FuckFinder Australia review" },
    { href: "/australia", label: "Australia dating comparison hub" },
  ],
  milfDatingGuideNote:
    "For signup framing and free-to-join notes that apply across regions, read our MilfFinder sign-up guide, then confirm AUD details on the provider site.",
};

const UK_MILFFINDER: ExpandedReviewExtras = {
  lastUpdated: EXPANDED_REVIEW_LAST_UPDATED,
  reviewRating: 4.5,
  verdictBestFor:
    "UK adults 18+ seeking mature dating with conversation and chemistry rather than a long match questionnaire.",
  verdictNotFor:
    "Anyone who needs published GBP fee tables, verified city density from TheDateCompass, or operator-level support from our team.",
  verdictSummary:
    "MilfFinder is listed on our UK comparison page for mature dating. Our product copy emphasises conversation-led focus and free-to-join signup language—with live GBP terms only on the destination. Editorial rating from our USA inventory listing: 4.5/5.",
  verdictPriceLine:
    "Free-to-join / browsing is referenced in our guides. Confirm current GBP pricing and any paid upgrades only on the provider site—TheDateCompass does not publish UK fee amounts.",
  whoItSuits: [
    "UK visitors who want mature singles and chemistry-led chats will find this listing aligned with that intent. Inventory notes messaging, easy signup, and 18+ access via the UK hub.",
    "It suits people ready to finish registration on the provider domain and to treat TheDateCompass as a comparison layer only. It is not for readers who need us to certify London-versus-Manchester member counts.",
    "Pair this review with TransDate and other UK listings when you want inclusive or niche options in the same browsing session.",
    "If CheekyCrush or RealSexClub better match a different UK intent on our hub, read those reviews first—then return here only when mature dating remains the priority.",
  ],
  signupSteps: [
    "Use Visit MilfFinder so the tracked UK go-link opens the provider in a new tab.",
    "Complete age and eligibility checks on the destination site.",
    "Create a concise mature-dating profile with the provider’s tools.",
    "Configure privacy settings, then browse and message—verify GBP charges on that site before paying.",
  ],
  featuresBody: [
    "Search: Positioned for mature singles seeking chemistry in the UK. Live search controls remain on the provider product.",
    "Messaging: Private messaging lets you explore interest at your own pace after signup.",
    "Profiles: Short signup flows match our MilfFinder materials that stress browsing without long surveys.",
    "Mobile: Mobile-friendly use is referenced in related guides; confirm the current UK experience outbound.",
    "Editorial boundary: Ratings reused from USA inventory are editorial comparison scores, not a guarantee of UK member quality or outcomes.",
  ],
  pricingNote:
    "GBP pricing is not published on TheDateCompass. Free-to-join language in our MilfFinder guides is not a UK price list. Confirm pounds-and-pence amounts, trials, and renewals only on the provider site. Keep a copy of any billed amount the operator shows you—we cannot retrieve provider receipts.",
  safetyTips: [
    "Tighten privacy settings before sharing precise location or workplace data.",
    "Keep early conversations on-platform; refuse payment or gift-card requests from new matches.",
    "Report fake or abusive profiles with the provider’s tools—we cannot moderate them.",
    "Compare the operator privacy policy with our site privacy page so you know which data each party holds.",
    "Walk away from chats that demand immediate off-site payments framed as “unlock” or “travel help.”",
  ],
  countryAngle: [
    "UK adults often look at larger markets such as London, Manchester, Birmingham, Glasgow, and Bristol when they explore mature dating—treat those as example hubs readers commonly check, not verified live density from our data.",
    "Browse the UK hub for neighbouring categories (including TransDate) so mature dating stays clearly separated from other intents.",
    "Our MilfFinder sign-up guide adds product-level signup notes; use it alongside this UK review.",
    "If you split time between nations in the UK, re-check provider location and privacy settings when you travel rather than assuming one setup covers every city.",
  ],
  alternatives: [
    { href: "/uk/transdate-review", label: "TransDate UK review" },
    { href: "/uk/realsexclub-review", label: "RealSexClub UK review" },
    { href: "/uk", label: "UK dating comparison hub" },
  ],
  milfDatingGuideNote:
    "See our MilfFinder sign-up guide for cross-region signup framing, then confirm GBP pricing on the provider site.",
};

const BY_PATH: Record<string, ExpandedReviewExtras> = {
  "/canada/milffinder-review": CANADA_MILFFINDER,
  "/canada/manfinder-review": CANADA_MANFINDER,
  "/australia/milffinder-review": AUSTRALIA_MILFFINDER,
  "/uk/milffinder-review": UK_MILFFINDER,
};

export function getExpandedReviewExtras(path: string): ExpandedReviewExtras | undefined {
  return BY_PATH[path];
}

/** Extra FAQ rows layered onto batch FAQs for the four expanded reviews. */
export function getExpandedReviewFaqExtras(path: string): CountryFaqItem[] {
  const extras = BY_PATH[path];
  if (!extras) return [];

  const items: CountryFaqItem[] = [
    {
      question: "How should I read the quick verdict on this page?",
      answer: `${extras.verdictSummary} ${extras.verdictPriceLine}`,
    },
    {
      question: "Which local alternatives should I compare?",
      answer: `Start with ${extras.alternatives.map((item) => item.label).join("; ")}. Categories differ—match the intent before you sign up outbound.`,
    },
  ];

  if (extras.milfDatingGuideNote) {
    items.push({
      question: "Where is the MilfFinder sign-up guide?",
      answer:
        "Our MilfFinder sign-up guide at /offers/milf-dating covers product-level signup framing and free-to-join notes. Confirm local currency pricing only on the provider site.",
    });
  }

  return items;
}
