import {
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

export type CreatorMiniReview = {
  platformId: CreatorPlatformId;
  /** Heading after the rank number, for example "best overall". */
  tagline: string;
  paragraphs: string[];
  chooseIf: string;
};

export type CreatorFitRow = {
  need: string;
  platformId: CreatorPlatformId;
  why: string;
};

export type CreatorAlternativesContent = CreatorPageMeta & {
  topPickId: CreatorPlatformId;
  heroCta: string;
  verdict: CreatorVerdict;
  tableHeading: string;
  miniReviewsHeading: string;
  miniReviewsIntro: string;
  miniReviews: CreatorMiniReview[];
  signupIntro: string;
  signupSteps: CreatorStep[];
  billingNotes: string[];
  prosConsIntro: string;
  pros: string[];
  cons: string[];
  fitHeading: string;
  fitIntro: string;
  fitRows: CreatorFitRow[];
  faqs: SeoFaq[];
  bottomCta: CreatorBottomCta;
};

export const onlyfansAlternatives: CreatorAlternativesContent = {
  path: "/creators/onlyfans-alternatives",
  locale: "en",
  ogLocale: "en_US",
  title: "Best OnlyFans Alternatives in 2027 (Compared)",
  metaDescription:
    "Looking for an OnlyFans alternative in 2027? We rank Fanvue, SextPanther, Flirtbate, MYM.fans and 4Based by features, billing model and regions.",
  breadcrumbLabel: "OnlyFans Alternatives",
  lastUpdated: CREATORS_LAST_UPDATED,
  topPickId: "fanvue",
  heroCta: "Visit Fanvue",
  verdict: {
    headline:
      "The best OnlyFans alternative for most fans: better search, worldwide.",
    summary:
      "Fanvue is the best OnlyFans alternative for most fans in 2027: the same membership model, plus on-site search and worldwide availability. The other four win on messaging, live sessions, France or the DACH region.",
    bestFor:
      "Fans who want a different fan subscription site, a different format, or a platform in their own language.",
    notIdealFor:
      "Anyone expecting a lower fixed price. Creators set their own prices on every platform here.",
    detail: [
      "There are three reasons fans look beyond OnlyFans: finding creators is easier elsewhere, they want a format other than a feed of posts, or they want a platform built for their country. This ranking is organised around those reasons rather than around size.",
      "TheDateCompass may earn a commission if you sign up through the links on this page. Ratings are editorial opinions, not measured scores, and we do not publish prices because creators set and change them.",
    ],
  },
  tableHeading: "Quick comparison",
  miniReviewsHeading: "The 5 best OnlyFans alternatives, ranked",
  miniReviewsIntro:
    "A short review of each platform in ranked order, with the case for choosing it.",
  miniReviews: [
    {
      platformId: "fanvue",
      tagline: "best overall",
      paragraphs: [
        "Fanvue is the closest like-for-like switch. Creators post behind a monthly membership, you can message and tip them, and the account is free to open. The practical difference is discovery: you can search for creators on the site itself.",
        "It is available worldwide, which makes it the safe default if the regional platforms further down do not cover your country.",
      ],
      chooseIf: "you want the familiar membership model with better search.",
    },
    {
      platformId: "sextpanther",
      tagline: "best for 1-on-1 chat and messaging",
      paragraphs: [
        "SextPanther replaces the content feed with conversation. You add credits and pay per message or per minute of a call, at rates each creator sets. There is no monthly membership.",
        "It suits fans who mainly want direct contact. Budget carefully, because a long conversation can cost more than a flat membership would.",
      ],
      chooseIf: "1-on-1 chat matters more to you than posts.",
    },
    {
      platformId: "flirtbate",
      tagline: "best for live interactive sessions",
      paragraphs: [
        "Flirtbate is built for live sessions. You connect with a creator who is online and pay for the time you spend, with the rate shown before you start.",
        "Availability depends on who is online at the time. Flirtbate is iOS mobile only, so you need an iPhone, and in our comparison it is listed for the US, UK, Canada, Australia and Brazil.",
      ],
      chooseIf:
        "you use an iPhone and want real-time interaction rather than posts.",
    },
    {
      platformId: "mymfans",
      tagline: "best for Europe and France",
      paragraphs: [
        "MYM.fans is a European fan subscription site with a French-language interface and a large base of French and European creators. It combines memberships with private content requests that a creator can accept or decline.",
        "It is open worldwide, but it is the natural pick in France and neighbouring countries, where local creators and language support matter most.",
      ],
      chooseIf: "you are in France or follow European creators.",
    },
    {
      platformId: "4based",
      tagline: "best for Germany, Austria and Switzerland",
      paragraphs: [
        "4Based is a German-language creator platform for Germany, Austria and Switzerland. It follows the membership model, with unlockable posts and direct messages alongside.",
        "The interface and support are in German, which helps when you need to check billing or cancel. Our full review is written in German.",
      ],
      chooseIf: "you are in the DACH region and want a platform in German.",
    },
  ],
  signupIntro:
    "Moving to another platform means starting a new account. Nothing carries over from OnlyFans, so these are the steps that matter.",
  signupSteps: [
    {
      title: "Open a free account",
      text: "All five alternatives are free to join. Register with an email address and confirm that you are 18 or older.",
    },
    {
      title: "Find your creators again",
      text: "Many creators are active on more than one platform. Search by name where the platform has search, or follow the link a creator shares.",
    },
    {
      title: "Check the billing model",
      text: "Fanvue, MYM.fans and 4Based bill a monthly membership per creator. SextPanther uses prepaid credits, and Flirtbate charges for session time.",
    },
    {
      title: "Cancel what you no longer use",
      text: "A membership on your old platform keeps renewing until you cancel it there. Opening a new account does not stop it.",
    },
  ],
  billingNotes: [
    "Each platform takes payment through its own checkout and shows its own name on your statement. See its help pages for details.",
    "Running two platforms at once doubles the renewals to keep track of. Review both accounts before each billing date.",
    "Use an email address you control on every platform, and keep personal details out of messages.",
  ],
  prosConsIntro:
    "What you gain and what you give up by using an alternative instead of, or alongside, OnlyFans.",
  pros: [
    "Easier creator discovery on platforms with on-site search",
    "Formats beyond posts: 1-on-1 messaging and live sessions",
    "Local-language platforms for France and the DACH region",
    "Free accounts, so you can look around before paying",
    "Pay-as-you-go options that avoid a recurring charge",
  ],
  cons: [
    "Existing memberships do not transfer between platforms",
    "Not every creator is active on every platform",
    "Creator catalogues are smaller than on the largest platform",
    "Another account and another set of renewals to manage",
    "Some platforms are limited to certain countries",
  ],
  fitHeading: "Which platform fits you?",
  fitIntro: "Start from what you want, and the choice is usually clear.",
  fitRows: [
    {
      need: "The closest match to the membership model",
      platformId: "fanvue",
      why: "Same format, free account, on-site search, available worldwide.",
    },
    {
      need: "Direct 1-on-1 chat and calls",
      platformId: "sextpanther",
      why: "Messaging first, paid with prepaid credits rather than a membership.",
    },
    {
      need: "Live, real-time sessions",
      platformId: "flirtbate",
      why: "Built around live video sessions billed as you go. iOS mobile only.",
    },
    {
      need: "A platform in French with European creators",
      platformId: "mymfans",
      why: "French-language interface and a strong creator base in France and the EU.",
    },
    {
      need: "A platform in German for DE, AT or CH",
      platformId: "4based",
      why: "German interface and support, focused on the DACH region.",
    },
  ],
  faqs: [
    {
      question: "What is the best OnlyFans alternative in 2027?",
      answer:
        "Fanvue is our top pick for most fans. It uses the same membership model, is free to join, works worldwide and lets you search for creators on the site. SextPanther and Flirtbate are better if you want messaging or live sessions instead of posts.",
    },
    {
      question: "Are OnlyFans alternatives free?",
      answer:
        "All five platforms in this ranking are free to join. You pay when you subscribe to a creator, send paid messages or start a live session. Creators set the prices, so check them on the provider site.",
    },
    {
      question: "Which OnlyFans alternative is best for messaging?",
      answer:
        "SextPanther. It is built around 1-on-1 messages and calls, paid with prepaid credits at rates each creator sets, rather than around a feed of posts.",
    },
    {
      question: "Which alternatives work in Germany and France?",
      answer:
        "In Germany, Austria and Switzerland, 4Based offers a German-language platform. In France and across the EU, MYM.fans is the local choice. Fanvue is available in all of these countries as well.",
    },
    {
      question: "Can I move my existing subscriptions to another platform?",
      answer:
        "No. Memberships are tied to the platform where you bought them. You need a new account on the new platform, and you should cancel any old membership you no longer want so that it stops renewing.",
    },
  ],
  bottomCta: {
    heading: "Try the #1 alternative",
    text: "Fanvue is free to join and available worldwide. Confirm current prices on the provider site. 18+ only.",
    button: "Visit Fanvue",
  },
};
