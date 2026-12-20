import {
  STREAMING_LAST_UPDATED,
  type StreamingVersusContent,
} from "@/data/streaming/platforms";

/**
 * BellesaPlus vs AdultTime. Sides follow the order of the title; AdultTime
 * is the winner and sits behind the primary CTAs.
 */
export const bellesaPlusVsAdultTime: StreamingVersusContent = {
  path: "/streaming/bellesa-plus-vs-adulttime",
  locale: "en",
  ogLocale: "en_US",
  title: "BellesaPlus vs AdultTime (2027): Pricing, Library & Which Is Worth It?",
  metaDescription:
    "BellesaPlus vs AdultTime in 2027: a side-by-side look at the pricing model, library, billing and availability, and which membership is worth it.",
  breadcrumbLabel: "BellesaPlus vs AdultTime",
  lastUpdated: STREAMING_LAST_UPDATED,
  // The path-derived slug is 35 characters; the page token allows 32.
  trackingSlug: "streaming-bellesa-vs-adulttime",
  winnerId: "adulttime",
  sides: [
    {
      platformId: "bellesaplus",
      billing: [
        "One paid membership covers the full curated catalog.",
        "Sold by the month or for a longer term paid upfront; the options are listed at checkout.",
        "Renews automatically for the same term until you cancel.",
        "Open to viewers in the US, UK, Canada, Australia and New Zealand only.",
      ],
      suits: [
        "You prefer a smaller catalog that someone has already selected",
        "Original films matter more to you than volume",
        "You want a platform made with women and couples in mind",
        "You live in the US, UK, Canada, Australia or New Zealand",
      ],
      pros: [
        "A curated catalog that is quick to browse",
        "Original films produced for the platform",
        "Clear editorial focus",
        "Works on all devices in a web browser",
      ],
      cons: [
        "Available in five countries only",
        "A smaller library than AdultTime",
        "Renews automatically unless you cancel",
      ],
    },
    {
      platformId: "adulttime",
      billing: [
        "One paid membership covers every channel in the catalog.",
        "Sold by the month or for a longer term paid upfront; the options are listed at checkout.",
        "Renews automatically for the same term until you cancel.",
        "Open to viewers worldwide; payment methods vary by country.",
      ],
      suits: [
        "You want the widest choice from a single membership",
        "You like following several channels and series",
        "You live outside the five countries BellesaPlus serves",
        "You plan to watch often enough to use a large library",
      ],
      pros: [
        "Many channels under one membership",
        "Original series alongside partner channels",
        "Available worldwide",
        "Works on all devices in a web browser",
      ],
      cons: [
        "The size of the catalog can be hard to navigate at first",
        "Less curation than BellesaPlus",
        "Renews automatically unless you cancel",
      ],
    },
  ],
  verdict: {
    headline: "AdultTime wins on choice and reach; BellesaPlus on curation.",
    summary:
      "AdultTime is the better membership for most viewers: one plan covers many channels and it is available worldwide. BellesaPlus is the better choice if you want a smaller, curated catalog of original films and you live in the US, UK, Canada, Australia or New Zealand.",
    bestFor:
      "Viewers aged 18 and over who have narrowed their choice to these two memberships and want to know how they differ before paying.",
    notIdealFor:
      "French-speaking viewers, who are better served by Dorcel Club, and viewers who want episodic series, where PlayboyTV is the closer fit.",
    detail: [
      "These two platforms sell the same thing in different shapes. Both are recurring memberships that unlock a catalog in a web browser on any device. AdultTime aims for breadth, gathering many channels and original series under one plan. BellesaPlus aims for focus, with a smaller library chosen by an editorial team.",
      "We do not publish prices because both platforms change their rates and introductory offers. The sections below compare how each one bills you, so you know what to look for on the checkout screen. TheDateCompass may earn a commission if you subscribe through our links, and the ratings are editorial opinions.",
    ],
  },
  tableHeading: "BellesaPlus vs AdultTime at a glance",
  tableRows: [
    { label: "Best for", values: ["A smaller, curated catalog", "The widest choice"] },
    { label: "Library", values: ["Original films, hand-picked", "Many channels and series"] },
    { label: "Availability", values: ["US, UK, CA, AU, NZ", "Worldwide"] },
    { label: "Pricing model", values: ["Recurring membership", "Recurring membership"] },
    { label: "Devices", values: ["All devices", "All devices"] },
  ],
  billingIntro:
    "Both platforms use the same billing model, so the comparison comes down to what the membership unlocks and where it is sold.",
  billingNotes: [
    "On both platforms the checkout screen shows the price today, the renewal date and the renewal price. An introductory rate normally renews at the standard rate.",
    "A longer term lowers the monthly cost but is paid upfront. Start with a monthly plan if you are not sure which platform suits you.",
    "The name on your card statement can differ from the platform name. Each provider's billing help page lists the descriptor to expect.",
    "Cancelling stops the next renewal and normally leaves access in place until the end of the paid term.",
  ],
  suitsHeading: "Who each platform suits",
  suitsIntro:
    "Choose on catalog style first, then check that the platform is available where you live.",
  prosConsIntro:
    "The strengths and limits of each membership, side by side.",
  alternativesHeading: "BellesaPlus and AdultTime alternatives compared",
  alternativesIntro:
    "If neither is quite right, the other two platforms in our streaming guide cover French-language viewers and episodic series.",
  faqTitle: "BellesaPlus vs AdultTime: common questions",
  faqs: [
    {
      question: "Which is better, BellesaPlus or AdultTime?",
      answer:
        "AdultTime is better for most viewers because one membership covers many channels and it is available worldwide. BellesaPlus is better if you prefer a smaller, curated catalog of original films and live in one of its five supported countries.",
    },
    {
      question: "Which one costs less?",
      answer:
        "It depends on the term you choose and on the offers running when you subscribe, and both change. We do not publish figures for that reason. Compare the monthly and longer-term rates on each provider site, and look at the renewal price rather than the introductory one.",
    },
    {
      question: "Which has the bigger library?",
      answer:
        "AdultTime. It gathers many channels and original series under one membership. BellesaPlus is deliberately smaller and built around its own original films and a hand-picked selection.",
    },
    {
      question: "Is BellesaPlus available outside the US and UK?",
      answer:
        "BellesaPlus is available in the US, UK, Canada, Australia and New Zealand only. AdultTime accepts members worldwide, so it is the option to choose if you live anywhere else.",
    },
    {
      question: "Can I cancel either membership at any time?",
      answer:
        "Both let you turn off renewal in your account settings or through the billing support page named in your receipt. Cancelling stops the next charge, and access normally continues until the end of the term you have paid for. Check each provider's refund rules before choosing a long term.",
    },
  ],
  bottomCta: {
    heading: "Pick the membership that fits",
    text: "AdultTime for the widest choice worldwide, BellesaPlus for a curated catalog. Confirm current rates on the provider site. 18+ only.",
  },
};
