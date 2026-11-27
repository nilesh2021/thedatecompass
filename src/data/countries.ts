import { Country } from "@/types/country";

export const countries: Country[] = [
  {
    name: "United States",
    slug: "usa",
    code: "US",
    flag: "🇺🇸",
    title: "Adult Dating Sites in the USA",
    description:
      "Compare casual, gay, mature and trans-inclusive dating sites listed for adults in the United States, then visit the provider that fits your goal.",
    heroTitle: "Find Adult Dating Platforms Available in the USA",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in the United States.",
    isAvailable: true,
  },
  {
    name: "United Kingdom",
    slug: "uk",
    code: "GB",
    flag: "🇬🇧",
    title: "Adult Dating Sites in the UK",
    description:
      "Adult dating sites listed for the United Kingdom: casual, gay and niche platforms compared by focus and signup, with local guides for UK visitors.",
    heroTitle: "Find Adult Dating Platforms Available in the UK",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in the United Kingdom.",
    isAvailable: true,
  },
  {
    name: "Canada",
    slug: "canada",
    code: "CA",
    flag: "🇨🇦",
    title: "Adult Dating Sites in Canada",
    description:
      "Compare adult dating platforms listed for Canada, from casual and gay dating to fetish communities, with Canadian guides and safety notes.",
    heroTitle: "Find Adult Dating Platforms Available in Canada",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in Canada.",
    isAvailable: true,
  },
  {
    name: "Australia",
    slug: "australia",
    code: "AU",
    flag: "🇦🇺",
    title: "Adult Dating Sites in Australia",
    description:
      "Adult dating sites listed for Australia, compared by category and focus. Read local guides for casual, gay and niche platforms before you join.",
    heroTitle: "Find Adult Dating Platforms Available in Australia",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in Australia.",
    isAvailable: true,
  },
  {
    name: "Germany",
    slug: "germany",
    code: "DE",
    flag: "🇩🇪",
    title: "Adult Dating Sites in Germany",
    description:
      "Adult dating sites listed for Germany and Austria, with German-language guides for FuckFinder, Manfinder, FetishPartner and a sponsored pick.",
    heroTitle: "Find Adult Dating Platforms Available in Germany",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in Germany.",
    isAvailable: true,
  },
  {
    name: "France",
    slug: "france",
    code: "FR",
    flag: "🇫🇷",
    title: "Adult Dating Sites in France",
    description:
      "Compare adult dating platforms listed for France: mature, gay, adult and fetish options, plus a French-language FetishPartner guide.",
    heroTitle: "Find Adult Dating Platforms Available in France",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in France.",
    isAvailable: true,
  },
  {
    name: "Denmark",
    slug: "denmark",
    code: "DK",
    flag: "🇩🇰",
    title: "Adult Dating Sites in Denmark",
    description:
      "Adult dating sites listed for Denmark, with Danish-language guides for FuckFinder and Manfinder and a RealSexClub Denmark overview.",
    heroTitle: "Find Adult Dating Platforms Available in Denmark",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in Denmark.",
    isAvailable: true,
  },
  {
    name: "Netherlands",
    slug: "netherlands",
    code: "NL",
    flag: "🇳🇱",
    title: "Adult Dating Sites in the Netherlands",
    description:
      "Compare adult dating platforms available in the Netherlands.",
    heroTitle: "Find Adult Dating Platforms Available in the Netherlands",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in the Netherlands.",
    isAvailable: false,
  },
  {
    name: "Ireland",
    slug: "ireland",
    code: "IE",
    flag: "🇮🇪",
    title: "Adult Dating Sites in Ireland",
    description: "Compare adult dating platforms available in Ireland.",
    heroTitle: "Find Adult Dating Platforms Available in Ireland",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in Ireland.",
    isAvailable: false,
  },
  {
    name: "New Zealand",
    slug: "new-zealand",
    code: "NZ",
    flag: "🇳🇿",
    title: "Adult Dating Sites in New Zealand",
    description: "Compare adult dating platforms available in New Zealand.",
    heroTitle: "Find Adult Dating Platforms Available in New Zealand",
    heroDescription:
      "Browse trusted third-party dating platforms available for adults in New Zealand.",
    isAvailable: false,
  },
];

export const availableCountries = countries.filter((c) => c.isAvailable);
