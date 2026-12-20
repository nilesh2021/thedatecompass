import {
  CREATORS_HUB_PATH,
  CREATORS_LAST_UPDATED,
  type CreatorPlatformId,
} from "@/data/creators/platforms";
import type {
  CreatorBottomCta,
  CreatorPageMeta,
  CreatorStep,
  CreatorVerdict,
} from "@/data/creators/types";
import type { SeoFaq } from "@/data/seo/seoTypes";

export type CreatorHubContent = CreatorPageMeta & {
  /** Platform behind the hero and bottom CTAs. */
  topPickId: CreatorPlatformId;
  heroCta: string;
  verdict: CreatorVerdict;
  tableHeading: string;
  tableIntro: string;
  filterHeading: string;
  filterIntro: string;
  signupIntro: string;
  signupSteps: CreatorStep[];
  billingNotes: string[];
  prosConsIntro: string;
  pros: string[];
  cons: string[];
  faqs: SeoFaq[];
  bottomCta: CreatorBottomCta;
};

export const creatorsHub: CreatorHubContent = {
  path: CREATORS_HUB_PATH,
  locale: "en",
  ogLocale: "en_US",
  title: "Best Creator & Fansite Platforms (2027 Guide)",
  metaDescription:
    "Compare the best creator and fansite platforms for 2027: Fanvue, SextPanther, Flirtbate, MYM.fans and 4Based by region, billing model and features.",
  breadcrumbLabel: "Creator Platforms",
  lastUpdated: CREATORS_LAST_UPDATED,
  topPickId: "fanvue",
  heroCta: "Visit Fanvue",
  verdict: {
    headline:
      "The best all-round creator platform for most fans: free to join, worldwide.",
    summary:
      "Fanvue is the best all-round creator platform for most fans in 2027. Choose SextPanther for 1-on-1 messaging, Flirtbate for live sessions, MYM.fans in France, and 4Based in Germany, Austria and Switzerland.",
    bestFor:
      "Fans choosing their first creator platform, or comparing options by country and billing model.",
    notIdealFor:
      "Creators comparing payout rates. This guide is written for fans.",
    detail: [
      "Creator platforms, also called fansites or fan subscription sites, let fans pay creators directly for posts, messages or live sessions. The five in this guide cover all three formats. They differ most in where they are available and in how they bill you.",
      "We list platforms we can link to through a partner programme, and TheDateCompass may earn a commission when you sign up. Ratings are editorial opinions, not measured scores. Creators set their own prices and those change, so each review points to the provider site for current figures.",
    ],
  },
  tableHeading: "Key specs: all five platforms compared",
  tableIntro:
    "Every platform is free to join. The columns that matter are what you pay for afterwards and whether the platform is available where you live.",
  filterHeading: "Find a platform for your region",
  filterIntro:
    "Filter the five platforms by where they are available, then open the review for the full picture.",
  signupIntro:
    "The steps are similar on every platform in this guide. The billing model is what changes, so settle that first.",
  signupSteps: [
    {
      title: "Pick a format",
      text: "Decide between a feed of posts by monthly membership, pay-as-you-go messaging, or live sessions billed by time.",
    },
    {
      title: "Check your country",
      text: "Fanvue and MYM.fans are open worldwide. The others are limited to the regions shown in the table, and Flirtbate is iOS mobile only.",
    },
    {
      title: "Create a free account",
      text: "All five let you register without paying. You will be asked to confirm that you are 18 or older.",
    },
    {
      title: "Read the price before you pay",
      text: "The membership price, message rate or session rate is set by the creator and shown on the profile or at checkout.",
    },
    {
      title: "Keep track of renewals and top-ups",
      text: "Memberships renew until you cancel, and credits are spent as you go. Review both in your account settings.",
    },
  ],
  billingNotes: [
    "Charges are handled by each platform, not by TheDateCompass. Their help pages explain how a charge appears on your statement.",
    "A membership to one creator does not cover another. Count your active memberships before adding a new one.",
    "Use an email address you control, and keep personal details and payment details out of messages.",
  ],
  prosConsIntro:
    "What fan subscription sites do well as a category, and where the costs and limits are.",
  pros: [
    "Free to join on all five platforms",
    "You choose exactly which creators to support",
    "Prices are visible before you pay",
    "Three formats to choose from: posts, messaging and live sessions",
    "Regional platforms offer local-language interfaces and support",
  ],
  cons: [
    "Costs add up across several memberships or long conversations",
    "Memberships renew automatically unless you cancel",
    "Prices vary by creator, so platforms are hard to compare on cost alone",
    "Availability differs by country",
    "The experience depends on the individual creator",
  ],
  faqs: [
    {
      question: "What is a creator platform or fansite?",
      answer:
        "It is a site where fans pay creators directly. Most work by monthly membership to a creator's page, while some charge per message or for time in a live session. Fanvue, MYM.fans and 4Based are membership sites, SextPanther is built on messaging, and Flirtbate on live sessions.",
    },
    {
      question: "Which creator platform is best in 2027?",
      answer:
        "Fanvue is our top pick overall because it is available worldwide, free to join and has on-site search. The best choice still depends on format and country: SextPanther for 1-on-1 messaging, Flirtbate for live sessions, MYM.fans in France and 4Based in the DACH region.",
    },
    {
      question: "Are creator platforms free to join?",
      answer:
        "Yes, all five in this guide let you open an account for free. You pay when you subscribe to a creator, send paid messages or start a live session. Prices are set by creators, so check them on the provider site.",
    },
    {
      question: "Which platforms work in my country?",
      answer:
        "Fanvue and MYM.fans are open worldwide. SextPanther covers the US, UK, Canada, Australia and the EU. Flirtbate covers the US, UK, Canada, Australia and Brazil, on iOS mobile only. 4Based is for Germany, Austria and Switzerland. Use the region filter on this page to narrow the list.",
    },
    {
      question: "How do billing and privacy work on fan subscription sites?",
      answer:
        "Memberships are recurring and renew until you cancel, while credit-based platforms are prepaid. Payment is taken by the platform's own checkout. For privacy, use an email address you control, read the platform's privacy policy and keep personal details out of messages.",
    },
  ],
  bottomCta: {
    heading: "Start with our top pick",
    text: "Fanvue is free to join and available worldwide. Confirm current prices on the provider site. 18+ only.",
    button: "Visit Fanvue",
  },
};
