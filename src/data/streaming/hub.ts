import {
  STREAMING_HUB_PATH,
  STREAMING_LAST_UPDATED,
  type StreamingHubContent,
} from "@/data/streaming/platforms";

/**
 * Hub copy. No prices are published in this silo: membership rates and
 * introductory offers change, so every page points to the provider site.
 */
export const streamingHub: StreamingHubContent = {
  path: STREAMING_HUB_PATH,
  locale: "en",
  ogLocale: "en_US",
  title: "Best Premium Streaming & Membership Platforms (2027 Guide)",
  metaDescription:
    "Compare the best premium streaming memberships for 2027: AdultTime, BellesaPlus, Dorcel Club and PlayboyTV by region, billing model and devices.",
  breadcrumbLabel: "Streaming Platforms",
  lastUpdated: STREAMING_LAST_UPDATED,
  topPickId: "adulttime",
  heroCta: "Visit AdultTime",
  verdict: {
    headline:
      "The best all-round streaming membership: one plan, many channels, worldwide.",
    summary:
      "AdultTime is the best all-round premium streaming membership for most viewers in 2027. Choose BellesaPlus for a smaller curated catalog in the US, UK, Canada, Australia and New Zealand, Dorcel Club for a French-language service, and PlayboyTV for episodic series.",
    bestFor:
      "Viewers aged 18 and over choosing their first premium streaming membership, or comparing options by country, billing model and device.",
    notIdealFor:
      "Anyone looking for a free service. All four platforms are paid memberships that renew until you cancel.",
    detail: [
      "The four platforms in this guide are subscription video-on-demand services for viewers aged 18 and over. Each one sells a recurring membership that unlocks its catalog in a web browser. They differ most in the size and style of the catalog, in the countries they serve and in the languages they support.",
      "We list platforms we can link to through a partner programme, and TheDateCompass may earn a commission when you subscribe. Ratings are editorial opinions, not measured scores. Membership rates and introductory offers change often, so each review explains the billing model and points to the provider site for current figures.",
    ],
  },
  itemListName: "Best premium streaming and membership platforms",
  tableHeading: "Key specs: all four platforms compared",
  tableIntro:
    "All four are paid memberships. The columns that matter are where each platform is available, how it bills you and which devices it supports.",
  filterHeading: "Find a platform for your region",
  filterIntro:
    "Filter the four platforms by the region they suit best, then open the review for the full picture.",
  crossLink: {
    before: "Deciding between our top two English-language picks? Read the",
    href: "/streaming/bellesa-plus-vs-adulttime",
    label: "BellesaPlus vs AdultTime comparison",
    after: ".",
  },
  signupIntro:
    "Joining works the same way on every platform in this guide. What changes is the length of the term you choose, so settle that before you pay.",
  signupSteps: [
    {
      title: "Check your country",
      text: "AdultTime, Dorcel Club and PlayboyTV are open worldwide. BellesaPlus is limited to the US, UK, Canada, Australia and New Zealand.",
    },
    {
      title: "Choose a term",
      text: "Memberships are sold by the month or for a longer term paid upfront. Longer terms usually lower the monthly cost but commit you for the whole period.",
    },
    {
      title: "Read the checkout screen",
      text: "The price, the renewal date and the renewal price are shown before you confirm. An introductory rate normally renews at the standard rate.",
    },
    {
      title: "Create your account",
      text: "You will be asked for an email address and a payment method, and to confirm that you are 18 or older.",
    },
    {
      title: "Set a reminder to review it",
      text: "Memberships renew automatically. If you want to stop, cancel in your account settings before the next billing date.",
    },
  ],
  billingNotes: [
    "Charges are handled by each platform or its payment processor, not by TheDateCompass. The name shown on your statement can differ from the platform name; the provider's help pages list it.",
    "Cancelling normally stops the next renewal rather than refunding the current period. Check the refund terms before choosing a long term.",
    "Use an email address you control and a unique password, and enter payment details on the provider's checkout page only.",
  ],
  prosConsIntro:
    "What premium streaming memberships do well as a category, and where the costs and limits are.",
  pros: [
    "One membership unlocks the whole catalog of a platform",
    "The price and renewal terms are shown before you pay",
    "No per-title fees for content included in the membership",
    "All four work in a web browser on desktop and mobile",
    "Regional platforms offer local-language interfaces and support",
  ],
  cons: [
    "None of the four is free; all need a paid membership",
    "Memberships renew automatically unless you cancel",
    "Introductory rates usually renew at a higher standard rate",
    "Availability and payment methods differ by country",
    "Catalogs do not overlap, so one membership will not cover everything",
  ],
  faqTitle: "Streaming memberships: common questions",
  faqs: [
    {
      question: "What is a premium streaming membership?",
      answer:
        "It is a paid subscription to a video-on-demand platform. You pay a recurring fee and can watch everything included in the catalog for as long as the membership is active. The four platforms in this guide are for viewers aged 18 and over.",
    },
    {
      question: "Which streaming membership is best in 2027?",
      answer:
        "AdultTime is our top pick overall because one membership covers many channels and it is available worldwide. BellesaPlus suits viewers who prefer a smaller curated catalog, Dorcel Club suits French speakers, and PlayboyTV suits viewers who want episodic series.",
    },
    {
      question: "Which platforms are available in my country?",
      answer:
        "AdultTime, Dorcel Club and PlayboyTV accept members worldwide. BellesaPlus is available in the US, UK, Canada, Australia and New Zealand only. Use the region filter on this page to narrow the list.",
    },
    {
      question: "How does billing work, and is it discreet?",
      answer:
        "You pay by the month or for a longer term upfront, and the membership renews until you cancel. Many platforms in this category use a neutral billing name on statements, but this varies, so check the provider's help pages before you subscribe.",
    },
    {
      question: "How do I cancel a streaming membership?",
      answer:
        "Cancel in your account settings or through the billing support page named in your receipt, before the next renewal date. Access normally continues until the end of the period you have paid for. Each review in this guide covers the steps to check.",
    },
  ],
  bottomCta: {
    heading: "Start with our top pick",
    text: "AdultTime is available worldwide on all devices. Confirm current membership rates on the provider site. 18+ only.",
    button: "Visit AdultTime",
  },
};
