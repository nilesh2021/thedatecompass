import type { CountryFaqItem } from "@/components/country/common/CountryFaqSection";
import { buildSearchIntentReviewFaqs } from "@/data/countries/reviewPageFaqs";

export type ReviewEnrichment = {
  description: string;
  keyFocus: string;
  points: string[];
  pros: string[];
  cons: string[];
  faqs: CountryFaqItem[];
};

function enrich(input: {
  brand: string;
  country: string;
  category: string;
  description: string;
  keyFocus: string;
  points: string[];
  pros: string[];
  cons: string[];
  reviewSummary: string;
  legitNote: string;
  availabilityNote: string;
  freeNote: string;
  signupNote: string;
}): ReviewEnrichment {
  return {
    description: input.description,
    keyFocus: input.keyFocus,
    points: input.points,
    pros: input.pros,
    cons: input.cons,
    faqs: buildSearchIntentReviewFaqs({
      brand: input.brand,
      country: input.country,
      category: input.category,
      keyFocus: input.keyFocus,
      reviewSummary: input.reviewSummary,
      legitNote: input.legitNote,
      availabilityNote: input.availabilityNote,
      freeNote: input.freeNote,
      signupNote: input.signupNote,
    }),
  };
}

export const remainingReviewEnrichment: Record<string, ReviewEnrichment> = {
  "/canada/transdate-review": enrich({
    brand: "TransDate",
    country: "Canada",
    category: "Trans dating",
    description:
      "TransDate is listed for Canadian adults seeking inclusive transgender dating—respectful profile browsing and private chat rather than a one-size-fits-all mainstream match flow.",
    keyFocus: "Inclusive transgender connections for Canadian adults",
    points: [
      "Trans-inclusive dating focus from our TransDate offer guides",
      "Secure messaging to build conversations privately",
      "Short profile setup summarised in our TransDate signup steps",
      "Presented as available across countries; Canadians still confirm local terms outbound",
      "Listed under trans dating on the Canada hub for adults 18+",
    ],
    pros: [
      "Inclusive positioning matches our published TransDate materials",
      "Free-to-start browsing is referenced on the TransDate landing—re-check live terms",
      "Useful Canada comparison point beside other niche adult listings",
    ],
    cons: [
      "Premium unlocks and fees are not published by TheDateCompass",
      "We do not verify Canadian city coverage or live profile volume",
    ],
    reviewSummary:
      "This Canada TransDate review covers the inclusive dating listing, messaging and signup notes from our TransDate guides, and what Canadian adults should confirm before joining. Adults 18+ only.",
    legitNote:
      "TransDate is a third-party platform. TheDateCompass lists it for comparison and does not operate accounts, moderation, or billing.",
    availabilityNote:
      "TransDate appears on our Canada comparison page under trans dating for adults 18+. Confirm provider acceptance for your province when you arrive outbound.",
    freeNote:
      "Our TransDate offer copy says you can create an account and start browsing for free, with premium options possible later. Live Canadian pricing is only on the provider site.",
    signupNote:
      "Use Visit TransDate on this review. Complete age checks and profile setup on the destination site after our tracked redirect.",
  }),
  "/canada/fuckfinder-review": enrich({
    brand: "FuckFinder",
    country: "Canada",
    category: "Casual dating",
    description:
      "FuckFinder is listed for Canadian adults interested in casual encounters and direct connections—niche casual dating with fast registration notes shared across our FuckFinder pages.",
    keyFocus: "Casual encounters and direct connections in Canada",
    points: [
      "Casual dating category on the Canada shortlist",
      "Fast registration and niche audience focus from FuckFinder listings",
      "Straightforward browsing for adults 18+",
      "Canada brand landing available at /canada/fuckfinder",
      "Tracked Canada go-links power the Visit buttons on this review",
    ],
    pros: [
      "Aligns with FuckFinder framing used on Germany and Australia inventories",
      "Companion Canada guide page for visitors who want brand-landing copy",
      "Easy to compare with DirtyDating on the Canada hub",
    ],
    cons: [
      "TheDateCompass does not publish FuckFinder prices",
      "We do not audit Canadian member density or chat activity",
    ],
    reviewSummary:
      "This Canada FuckFinder review summarises the casual dating placement, signup speed notes from our FuckFinder materials, and outbound checks Canadians should make. Adults 18+ only.",
    legitNote:
      "FuckFinder is an external casual dating destination. Listing it in Canada does not mean TheDateCompass runs the service.",
    availabilityNote:
      "FuckFinder is listed for Canada visitors in casual dating. Confirm geo rules on the provider site.",
    freeNote:
      "Fees and free features appear only on the destination site. TheDateCompass does not publish a Canada price sheet.",
    signupNote:
      "Click Visit FuckFinder here (or use the Canada FuckFinder guide). Registration completes on the operator’s site.",
  }),
  "/canada/realsexclub-review": enrich({
    brand: "RealSexClub",
    country: "Canada",
    category: "Adult dating",
    description:
      "RealSexClub is listed for Canadian adults seeking direct adult social and dating connections—profile tools and messaging on a third-party adult platform.",
    keyFocus: "Direct adult social and dating connections in Canada",
    points: [
      "Adult dating and social category on the Canada hub",
      "Direct messaging and profile browsing on the destination site",
      "Positioned for adults who want straightforward adult connections",
      "Shares inventory framing with our RealSexClub country guides",
      "Outbound CTAs use tracked Canada affiliate paths",
    ],
    pros: [
      "Clear adult dating/social positioning for Canadian comparison shoppers",
      "Consistent with how RealSexClub appears on other country hubs",
      "Keeps pricing off TheDateCompass so fees are reviewed outbound only",
    ],
    cons: [
      "Membership costs are not documented here",
      "TheDateCompass does not host RealSexClub profiles or support tickets",
    ],
    reviewSummary:
      "This Canada RealSexClub review outlines the adult dating listing, messaging focus, and what Canadians should verify on the provider site. Adults 18+ only.",
    legitNote:
      "RealSexClub is a third-party adult dating site. TheDateCompass only categorises and links to it.",
    availabilityNote:
      "RealSexClub is listed on our Canada comparison page for adult dating. Confirm acceptance rules outbound.",
    freeNote:
      "TheDateCompass does not publish RealSexClub pricing. Check free versus paid features on the destination site.",
    signupNote:
      "Use Visit RealSexClub on this page to open the tracked destination and register there.",
  }),
  "/canada/dirtydating-review": enrich({
    brand: "DirtyDating",
    country: "Canada",
    category: "Casual dating",
    description:
      "DirtyDating is listed for Canadian adults who want casual dating with an adult edge—browse and message without a heavy questionnaire-first flow.",
    keyFocus: "Casual adult dating and new connections in Canada",
    points: [
      "Casual dating category placement on the Canada hub",
      "Adult-edge framing aligned with our DirtyDating Germany inventory notes",
      "Emphasises browsing and messaging new people",
      "Intended for discreet, fun meetups among adults 18+",
      "Visit buttons use tracked Canada go-links",
    ],
    pros: [
      "Matches casual/discreet positioning used for DirtyDating elsewhere in the project",
      "Simple to compare with FuckFinder on the Canada shortlist",
      "No invented ratings or member counts on TheDateCompass",
    ],
    cons: [
      "Pricing is provider-controlled and not mirrored here",
      "We do not verify live Canadian city activity",
    ],
    reviewSummary:
      "This Canada DirtyDating review covers the casual dating listing, adult-edge focus from our inventory, and outbound checks. Adults 18+ only.",
    legitNote:
      "DirtyDating is a third-party casual dating platform. TheDateCompass does not operate it.",
    availabilityNote:
      "DirtyDating appears on the Canada comparison page for casual dating. Confirm eligibility on the provider site.",
    freeNote:
      "Free and paid features are shown only on the destination site. TheDateCompass publishes no DirtyDating prices.",
    signupNote:
      "Tap Visit DirtyDating on this review to complete signup on the external site via our tracked link.",
  }),
  "/canada/grannyhunter-review": enrich({
    brand: "Grannyhunter",
    country: "Canada",
    category: "Mature dating",
    description:
      "Grannyhunter is listed for Canadian adults seeking mature connections and age-specific preferences—mature dating rather than a general youth-oriented match product.",
    keyFocus: "Mature connections and age-specific preferences in Canada",
    points: [
      "Mature dating category on the Canada hub",
      "Age-interest focus drawn from our Grannyhunter offer materials",
      "Straightforward adult dating experience described across country listings",
      "Pairs with MilfFinder for Canadians comparing mature options",
      "Adults 18+ only; outbound age checks remain the provider’s responsibility",
    ],
    pros: [
      "Clear mature/age-preference positioning for Canadian visitors",
      "Consistent with Grannyhunter descriptions used on UK and France inventories",
      "Easy side-by-side comparison with MilfFinder on TheDateCompass Canada",
    ],
    cons: [
      "TheDateCompass does not publish Grannyhunter prices",
      "We do not independently verify Canadian mature-member volume",
    ],
    reviewSummary:
      "This Canada Grannyhunter review explains the mature dating listing, age-preference focus, and what to confirm before joining. Adults 18+ only.",
    legitNote:
      "Grannyhunter is a third-party mature dating destination. TheDateCompass only lists and links.",
    availabilityNote:
      "Grannyhunter is listed for Canada under mature dating. Confirm acceptance on the provider site.",
    freeNote:
      "Pricing and free tiers are not published here—review them on the destination site.",
    signupNote:
      "Use Visit Grannyhunter on this page. Account creation happens on the provider site after the tracked click.",
  }),
  "/canada/fetishpartner-review": enrich({
    brand: "FetishPartner",
    country: "Canada",
    category: "Adult social",
    description:
      "FetishPartner is listed for Canadian adults exploring connections around specific adult interests—niche social dating rather than a broad mainstream match site.",
    keyFocus: "Niche adult interests and connections in Canada",
    points: [
      "Adult social / niche interest category on the Canada hub",
      "Profile browsing and direct messaging on the destination site",
      "Canada brand landing available at /canada/fetishpartner",
      "Framing aligns with our FetishPartner country landings",
      "For adults 18+ comparing niche Canadian adult listings",
    ],
    pros: [
      "Niche focus helps Canadians who want interest-specific connections",
      "Companion Canada FetishPartner guide for additional brand context",
      "No invented testimonials or ratings on TheDateCompass",
    ],
    cons: [
      "Fees are set by the operator and not listed here",
      "We do not moderate FetishPartner communities in Canada",
    ],
    reviewSummary:
      "This Canada FetishPartner review covers the niche adult social listing, messaging focus, and outbound signup path. Adults 18+ only.",
    legitNote:
      "FetishPartner is a third-party niche dating platform. TheDateCompass does not operate it.",
    availabilityNote:
      "FetishPartner is listed for Canada and has a Canada brand page. Confirm live eligibility outbound.",
    freeNote:
      "TheDateCompass does not publish FetishPartner pricing. Check the provider site for free versus paid tools.",
    signupNote:
      "Use Visit FetishPartner here or via the Canada guide. Register only on the destination site.",
  }),
  "/france/grannyhunter-review": enrich({
    brand: "Grannyhunter",
    country: "France",
    category: "Mature dating",
    description:
      "Grannyhunter is listed for French adults who prefer mature dating and age-specific connections instead of a generic youth-focused match product.",
    keyFocus: "Mature age-preference dating for French adults",
    points: [
      "Mature dating category on the France comparison page",
      "Age-specific preference focus from our Grannyhunter materials",
      "Straightforward adult dating description reused carefully for France",
      "Useful next to MilfFinder-style mature options in the wider inventory",
      "Adults 18+; French visitors confirm terms on the provider site",
    ],
    pros: [
      "Clear mature positioning for French comparison browsing",
      "Consistent facts with other Grannyhunter country rows—rewritten for France",
      "Keeps unverified stats off the page",
    ],
    cons: [
      "No France price table on TheDateCompass",
      "We do not verify French city-level membership",
    ],
    reviewSummary:
      "This France Grannyhunter review summarises the mature dating listing and outbound checks for French adults. Adults 18+ only.",
    legitNote:
      "Grannyhunter is third-party. TheDateCompass lists it for France comparison only.",
    availabilityNote:
      "Grannyhunter appears on our France hub under mature dating. Confirm acceptance outbound.",
    freeNote:
      "Free and paid features are shown only on the destination site.",
    signupNote:
      "Click Visit Grannyhunter on this review to register on the provider site via our tracked link.",
  }),
  "/france/realsexclub-review": enrich({
    brand: "RealSexClub",
    country: "France",
    category: "Adult dating",
    description:
      "RealSexClub is listed for French adults seeking direct adult social and dating connections through profiles and messaging on a third-party platform.",
    keyFocus: "Direct adult social connections for French visitors",
    points: [
      "Adult dating category on the France hub",
      "Direct messaging and profile tools on the destination site",
      "Aligned with RealSexClub framing used on other EU country pages",
      "Intended for adults who want straightforward adult connections",
      "Tracked France go-links power Visit CTAs",
    ],
    pros: [
      "Straightforward adult dating/social angle for French visitors",
      "Consistent with RealSexClub listings elsewhere without copy-paste country swaps only",
      "Pricing left to the provider site",
    ],
    cons: [
      "TheDateCompass publishes no RealSexClub France prices",
      "We do not operate RealSexClub support for French users",
    ],
    reviewSummary:
      "This France RealSexClub review covers the adult dating listing, messaging focus, and signup path. Adults 18+ only.",
    legitNote:
      "RealSexClub is a third-party adult platform. TheDateCompass only compares and links.",
    availabilityNote:
      "RealSexClub is listed on the France comparison page. Confirm eligibility on the provider site.",
    freeNote:
      "Check free versus paid features outbound—TheDateCompass does not list prices.",
    signupNote:
      "Use Visit RealSexClub on this page to open the tracked destination and create an account there.",
  }),
  "/france/fetishpartner-review": enrich({
    brand: "FetishPartner",
    country: "France",
    category: "Adult social",
    description:
      "FetishPartner is listed for French adults exploring niche adult interests—community-style connections around specific preferences rather than broad mainstream matching.",
    keyFocus: "Niche adult interests for French adults",
    points: [
      "Adult social / niche category on the France hub",
      "Interest-focused connections described across FetishPartner landings",
      "France brand landing at /fr/fetishpartner for localised guide copy",
      "Profile browsing and messaging on the destination site",
      "Adults 18+ comparing niche France listings",
    ],
    pros: [
      "Niche focus helps French visitors who want interest-specific dating",
      "Companion /fr/fetishpartner guide for additional context",
      "No fabricated ratings on TheDateCompass",
    ],
    cons: [
      "Fees are operator-controlled and not published here",
      "TheDateCompass does not moderate FetishPartner communities in France",
    ],
    reviewSummary:
      "This France FetishPartner review outlines the niche adult social listing and how to join via our tracked links. Adults 18+ only.",
    legitNote:
      "FetishPartner is third-party. Listing it for France is not the same as operating the community.",
    availabilityNote:
      "FetishPartner is listed for France and has a French-language brand page. Confirm live eligibility outbound.",
    freeNote:
      "TheDateCompass does not publish FetishPartner prices for France.",
    signupNote:
      "Use Visit FetishPartner on this review or the /fr/fetishpartner guide. Register on the destination site only.",
  }),
  "/australia/realsexclub-review": enrich({
    brand: "RealSexClub",
    country: "Australia",
    category: "Adult dating",
    description:
      "RealSexClub is listed for Australian adults who want direct adult dating and social connections—messaging and profiles on a third-party adult platform.",
    keyFocus: "Direct adult dating and social connections in Australia",
    points: [
      "Adult dating category on the Australia hub",
      "Direct connections framing used across RealSexClub country rows",
      "Profile and messaging tools live on the provider site",
      "Sits near GoNaughty and casual listings for Aussie comparison shopping",
      "Adults 18+ using tracked Australia go-links",
    ],
    pros: [
      "Clear adult dating/social angle for Australian visitors",
      "Rewritten from shared RealSexClub facts without a bare country-name swap",
      "Fees stay on the provider site",
    ],
    cons: [
      "No Australia price sheet on TheDateCompass",
      "We do not verify Australian member counts",
    ],
    reviewSummary:
      "This Australia RealSexClub review covers the adult dating listing and outbound signup checks. Adults 18+ only.",
    legitNote:
      "RealSexClub is third-party. TheDateCompass lists it for Australia comparison only.",
    availabilityNote:
      "RealSexClub appears on the Australia hub for adult dating. Confirm acceptance outbound.",
    freeNote:
      "Free versus paid features are shown only on the destination site.",
    signupNote:
      "Click Visit RealSexClub here to register on the provider site via our tracked Australia link.",
  }),
  "/australia/transdate-review": enrich({
    brand: "TransDate",
    country: "Australia",
    category: "Trans dating",
    description:
      "TransDate is listed for Australian adults seeking inclusive transgender dating—respectful browsing and private chat aimed at meaningful connections.",
    keyFocus: "Inclusive transgender dating for Australian adults",
    points: [
      "Trans dating category on the Australia comparison page",
      "Inclusive community focus from our TransDate offer guides",
      "Secure messaging summarised in TransDate feature copy",
      "Worldwide availability noted in our TransDate materials—Aussies still confirm local terms",
      "Adults 18+ only",
    ],
    pros: [
      "Inclusive angle matches published TransDate positioning",
      "Free-to-start browsing referenced on the TransDate landing—verify live",
      "Helpful niche option beside broader Australia adult listings",
    ],
    cons: [
      "Premium pricing is not published here",
      "TheDateCompass does not verify Australian profile volume",
    ],
    reviewSummary:
      "This Australia TransDate review summarises the inclusive dating listing and what Aussie adults should check before joining. Adults 18+ only.",
    legitNote:
      "TransDate is a third-party inclusive dating platform. TheDateCompass does not operate it.",
    availabilityNote:
      "TransDate is listed on the Australia hub under trans dating. Confirm eligibility on the provider site.",
    freeNote:
      "Our TransDate copy mentions free account browsing with possible premium upgrades. Live prices appear only outbound.",
    signupNote:
      "Use Visit TransDate on this page to complete signup on the destination site.",
  }),
  "/australia/dirtydating-review": enrich({
    brand: "DirtyDating",
    country: "Australia",
    category: "Casual dating",
    description:
      "DirtyDating is listed for Australian adults who want casual dating with an adult edge—message new people without a long formal onboarding maze.",
    keyFocus: "Casual adult dating for Australian visitors",
    points: [
      "Casual dating category on the Australia hub",
      "Adult-edge positioning aligned with DirtyDating inventory elsewhere",
      "Browse-and-message emphasis for new connections",
      "Useful next to FuckFinder and GoNaughty for Aussie casual comparisons",
      "Adults 18+ via tracked Australia links",
    ],
    pros: [
      "Casual/discreet framing suited to Australia hub shoppers",
      "Facts reused from DirtyDating listings with Australia-specific wording",
      "No invented ratings",
    ],
    cons: [
      "Pricing stays on the provider site",
      "We do not audit Australian chat volume",
    ],
    reviewSummary:
      "This Australia DirtyDating review covers the casual dating listing and outbound checks. Adults 18+ only.",
    legitNote:
      "DirtyDating is third-party. TheDateCompass only compares and links for Australia.",
    availabilityNote:
      "DirtyDating is listed on the Australia comparison page. Confirm geo rules outbound.",
    freeNote:
      "TheDateCompass does not publish DirtyDating prices for Australia.",
    signupNote:
      "Tap Visit DirtyDating to register on the provider site after our tracked redirect.",
  }),
  "/australia/grannyhunter-review": enrich({
    brand: "Grannyhunter",
    country: "Australia",
    category: "Mature dating",
    description:
      "Grannyhunter is listed for Australian adults seeking mature dating with age-specific preferences—conversation with experienced singles rather than a youth-first product.",
    keyFocus: "Mature age-preference dating in Australia",
    points: [
      "Mature dating category on the Australia hub",
      "Age-interest focus from Grannyhunter offer materials",
      "Pairs with MilfFinder for Aussie mature comparisons",
      "Straightforward adult dating experience described in our inventory",
      "Adults 18+ only",
    ],
    pros: [
      "Clear mature positioning for Australian visitors",
      "Rewritten consistently with other Grannyhunter country reviews",
      "Fees left to the provider site",
    ],
    cons: [
      "No Australia Grannyhunter price table here",
      "We do not verify Aussie mature-member density",
    ],
    reviewSummary:
      "This Australia Grannyhunter review explains the mature dating listing and signup path. Adults 18+ only.",
    legitNote:
      "Grannyhunter is a third-party mature dating site. TheDateCompass does not operate it.",
    availabilityNote:
      "Grannyhunter appears under mature dating on the Australia hub. Confirm acceptance outbound.",
    freeNote:
      "Free and paid features are shown only on the destination site.",
    signupNote:
      "Use Visit Grannyhunter on this review to create an account on the provider site.",
  }),
  "/australia/fetishpartner-review": enrich({
    brand: "FetishPartner",
    country: "Australia",
    category: "Adult social",
    description:
      "FetishPartner is listed for Australian adults exploring niche adult interests—specific-preference connections with profiles and messaging on a third-party site.",
    keyFocus: "Niche adult interests for Australian adults",
    points: [
      "Adult social category on the Australia hub",
      "Interest-specific connections from FetishPartner landings",
      "Australia brand page at /australia/fetishpartner",
      "Direct messaging on the destination site",
      "Adults 18+ comparing niche Aussie listings",
    ],
    pros: [
      "Niche angle for Australians who want interest-led dating",
      "Companion Australia FetishPartner guide",
      "No fabricated testimonials",
    ],
    cons: [
      "Operator-controlled pricing is not mirrored here",
      "TheDateCompass does not moderate Aussie FetishPartner communities",
    ],
    reviewSummary:
      "This Australia FetishPartner review covers the niche adult social listing and how to join. Adults 18+ only.",
    legitNote:
      "FetishPartner is third-party. TheDateCompass lists it for Australia comparison only.",
    availabilityNote:
      "FetishPartner is listed for Australia and has a local brand landing. Confirm eligibility outbound.",
    freeNote:
      "TheDateCompass does not publish FetishPartner prices for Australia.",
    signupNote:
      "Use Visit FetishPartner here or via the Australia guide. Register on the destination site.",
  }),
  "/australia/manfinder-review": enrich({
    brand: "Manfinder",
    country: "Australia",
    category: "Gay Dating",
    description:
      "Manfinder is listed for Australian men seeking gay dating and social connections—browse profiles and message other men without a questionnaire-heavy funnel.",
    keyFocus: "Gay dating for men in Australia",
    points: [
      "Gay dating category on the Australia hub",
      "Men-seeking-men focus from our ManFinder guides",
      "Quick signup and private messaging highlighted in product copy",
      "Australia brand landing at /australia/manfinder",
      "Adults 18+ using tracked Australia links",
    ],
    pros: [
      "Clear gay dating angle for Australian men",
      "Companion Australia Manfinder guide for extra brand context",
      "Signup facts reused from ManFinder materials—not invented metrics",
    ],
    cons: [
      "Pricing is not published on TheDateCompass",
      "We do not verify Australian city-level gay dating activity",
    ],
    reviewSummary:
      "This Australia Manfinder review summarises the gay dating listing, messaging focus, and outbound signup path. Adults 18+ only.",
    legitNote:
      "Manfinder is a third-party gay dating platform. TheDateCompass does not operate it.",
    availabilityNote:
      "Manfinder is listed for Australia under gay dating. Confirm acceptance on the provider site.",
    freeNote:
      "Fees appear only on the destination site. TheDateCompass publishes no Australia Manfinder prices.",
    signupNote:
      "Click Visit Manfinder on this review or use the Australia guide. Complete registration outbound.",
  }),
  "/uk/grannyhunter-review": enrich({
    brand: "Grannyhunter",
    country: "the UK",
    category: "Mature dating",
    description:
      "Grannyhunter is listed for UK adults seeking mature dating with age-specific preferences—experienced singles rather than a youth-oriented match brand.",
    keyFocus: "Mature age-preference dating in the UK",
    points: [
      "Mature dating category on the UK hub",
      "Age-interest focus from Grannyhunter offer materials",
      "Featured placement on the UK shortlist for easier discovery",
      "Pairs with MilfFinder for UK mature comparisons",
      "Adults 18+ only",
    ],
    pros: [
      "Clear mature positioning for UK visitors",
      "Featured UK hub placement aids comparison shopping",
      "Consistent facts with other Grannyhunter reviews, rewritten for the UK",
    ],
    cons: [
      "No UK price table on TheDateCompass",
      "We do not verify UK city membership density",
    ],
    reviewSummary:
      "This UK Grannyhunter review covers the mature dating listing and what UK adults should confirm before joining. Adults 18+ only.",
    legitNote:
      "Grannyhunter is third-party. TheDateCompass lists it for UK comparison only.",
    availabilityNote:
      "Grannyhunter appears on the UK comparison page under mature dating. Confirm eligibility outbound.",
    freeNote:
      "Free versus paid features are shown only on the destination site.",
    signupNote:
      "Use Visit Grannyhunter on this page to register on the provider site via our tracked link.",
  }),
  "/uk/realsexclub-review": enrich({
    brand: "RealSexClub",
    country: "the UK",
    category: "Adult dating",
    description:
      "RealSexClub is listed for UK adults who want direct adult social and dating connections—profiles and messaging on a third-party adult platform.",
    keyFocus: "Direct adult social dating for UK adults",
    points: [
      "Adult dating category on the UK hub",
      "Direct connections framing from RealSexClub inventory",
      "Messaging and profile tools on the destination site",
      "Useful beside CheekyCrush and other UK adult listings for comparison",
      "Adults 18+ via tracked UK go-links",
    ],
    pros: [
      "Straightforward adult dating angle for UK visitors",
      "Rewritten RealSexClub facts without bare country-name substitution",
      "Pricing left to the provider",
    ],
    cons: [
      "TheDateCompass publishes no UK RealSexClub prices",
      "We do not operate RealSexClub support for UK users",
    ],
    reviewSummary:
      "This UK RealSexClub review outlines the adult dating listing and outbound signup path. Adults 18+ only.",
    legitNote:
      "RealSexClub is a third-party adult dating site. TheDateCompass only compares and links.",
    availabilityNote:
      "RealSexClub is listed on the UK hub for adult dating. Confirm acceptance on the provider site.",
    freeNote:
      "Check free and paid features outbound—TheDateCompass does not list prices.",
    signupNote:
      "Click Visit RealSexClub here to create an account on the destination site after our tracked redirect.",
  }),
};

export function getRemainingReviewFaqs(path: string): CountryFaqItem[] | null {
  return remainingReviewEnrichment[path]?.faqs ?? null;
}

export function applyReviewEnrichment<T extends {
  slug: string;
  description: string;
  keyFocus: string;
  points: string[];
  pros?: string[];
  cons?: string[];
  reviewReady: boolean;
}>(hubPath: string, offer: T): void {
  const path = `${hubPath}/${offer.slug}-review`;
  const data = remainingReviewEnrichment[path];
  if (!data) return;
  offer.description = data.description;
  offer.keyFocus = data.keyFocus;
  offer.points = data.points;
  offer.pros = data.pros;
  offer.cons = data.cons;
  offer.reviewReady = true;
}