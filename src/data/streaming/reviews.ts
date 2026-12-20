import {
  STREAMING_LAST_UPDATED,
  type StreamingReviewContent,
} from "@/data/streaming/platforms";

/**
 * English review content. No prices are published here: membership rates
 * and introductory offers change, so every page explains the billing model
 * and points to the provider site for current figures.
 */

const AFFILIATE_NOTE =
  "TheDateCompass does not operate this platform and may earn a commission if you subscribe through our links. The rating above is our editorial opinion, not a measured score, and this review sticks to things you can confirm yourself on the provider site.";

export const adultTimeReview: StreamingReviewContent = {
  platformId: "adulttime",
  path: "/streaming/adulttime-review",
  locale: "en",
  ogLocale: "en_US",
  title: "AdultTime Review 2027: Membership Plans, Catalog & Pros/Cons",
  metaDescription:
    "Our 2027 AdultTime review explains the membership plans, catalog, billing and cancellation, device support, pros and cons, and the best alternatives.",
  breadcrumbLabel: "AdultTime Review",
  lastUpdated: STREAMING_LAST_UPDATED,
  heroCta: "Visit AdultTime",
  verdict: {
    headline:
      "Our top-rated streaming membership: many channels, one plan, worldwide.",
    summary:
      "AdultTime is our top-rated premium streaming membership. One recurring plan unlocks a large catalog of channels and original series, it works on all devices and it is available worldwide. Confirm current membership rates on the provider site.",
    bestFor:
      "Viewers aged 18 and over who want the widest choice from a single membership, in almost any country.",
    notIdealFor:
      "Viewers who prefer a small, hand-picked catalog, or who want a French-language service.",
    detail: [
      "AdultTime works like a mainstream video-on-demand service. Instead of buying titles one at a time, you pay for a membership and browse a catalog arranged into channels and series, with new releases added on a regular schedule. What sets it apart in our comparison is breadth: it gathers the output of many studios in one place, so a single membership goes further than on a single-studio platform.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "Subscription video-on-demand platform" },
    { label: "Availability", value: "Worldwide; some features vary by country" },
    { label: "Membership", value: "Paid; one plan covers every channel" },
    {
      label: "Plan lengths",
      value: "Monthly or longer terms paid upfront, as listed at checkout",
    },
    {
      label: "Pricing",
      value: "Shown at checkout; introductory offers renew at the standard rate",
    },
    { label: "Catalog", value: "Many channels plus original series" },
    { label: "Devices", value: "All devices: desktop, mobile and tablet" },
    { label: "Minimum age", value: "18+" },
    {
      label: "Billing & support",
      value: "Handled by AdultTime and its payment processor, not TheDateCompass",
    },
  ],
  signupIntro:
    "AdultTime sells one membership in several term lengths. The choice that matters is how long you commit for, because that sets both the price and the renewal date.",
  signupSteps: [
    {
      title: "Open the membership page",
      text: "The provider site lists the plans on offer in your country, with the price of each term and any introductory offer.",
    },
    {
      title: "Choose a term",
      text: "A monthly plan costs more per month but is the easiest to stop. A longer term is paid upfront and usually lowers the monthly cost.",
    },
    {
      title: "Check the renewal terms",
      text: "The checkout screen shows when the plan renews and at what price. A short introductory period normally rolls into a full-price membership unless you cancel first.",
    },
    {
      title: "Create your account and pay",
      text: "Enter an email address and a payment method, and confirm that you are 18 or older. Access starts as soon as payment is accepted.",
    },
    {
      title: "Manage or cancel",
      text: "Turn off renewal in your account settings, or through the billing support page named in your receipt, before the next billing date.",
    },
  ],
  billingNotes: [
    "The membership renews automatically for the same term until you cancel. Put the renewal date in your calendar when you subscribe.",
    "The name on your card statement can differ from the platform name. The provider's billing help page lists the descriptor to expect.",
    "Cancelling stops the next renewal; it does not normally refund the current term. Read the refund terms before choosing a long plan.",
    "Use a unique password and enter payment details on the provider's checkout page only.",
  ],
  pros: [
    "One membership covers every channel in the catalog",
    "Broad choice, with original series alongside partner channels",
    "Available worldwide",
    "Works on all devices in a web browser",
    "New releases are added on a regular schedule",
  ],
  cons: [
    "No free tier; a paid membership is needed to watch",
    "Renews automatically unless you cancel",
    "Introductory offers usually renew at a higher standard rate",
    "The size of the catalog can make it harder to find a starting point",
    "The interface and support are in English first",
  ],
  alternativesIntro:
    "How AdultTime compares with the other three platforms in our streaming guide. Pick by catalog style and language first, then by country.",
  faqs: [
    {
      question: "Is AdultTime legit?",
      answer:
        "AdultTime is an established subscription streaming platform with public terms of service, a privacy policy and a billing support page. The practical checks are yours to make: read the renewal terms before paying and confirm the price on the checkout screen. TheDateCompass does not operate AdultTime.",
    },
    {
      question: "How much does an AdultTime membership cost?",
      answer:
        "The price depends on the term you choose and on any offer running when you subscribe. We do not publish figures because they change, so confirm the current rates on the provider site. Longer terms usually cost less per month but are paid upfront.",
    },
    {
      question: "What does an AdultTime membership include?",
      answer:
        "A membership unlocks the full catalog: a large set of channels plus series produced for the platform. You do not pay per title for content included in the plan.",
    },
    {
      question: "How do I cancel AdultTime?",
      answer:
        "Turn off renewal in your account settings or through the billing support page named in your receipt, before the next billing date. Access normally continues until the end of the term you have paid for. Check the provider's help pages for the exact steps and the refund rules.",
    },
    {
      question: "Is AdultTime available in my country?",
      answer:
        "AdultTime accepts members worldwide and works on desktop, mobile and tablet. Payment methods can vary by country, and the options for yours are shown at checkout.",
    },
  ],
  bottomCta: {
    heading: "Ready to try AdultTime?",
    text: "Compare the plans on offer in your country and confirm current rates on the provider site. 18+ only.",
    button: "Visit AdultTime",
  },
};

export const bellesaPlusReview: StreamingReviewContent = {
  platformId: "bellesaplus",
  path: "/streaming/bellesa-plus-review",
  locale: "en",
  ogLocale: "en_US",
  title: "BellesaPlus Review 2027: Pricing, Features & Is It Worth It?",
  metaDescription:
    "Is BellesaPlus worth it? Our 2027 review covers the pricing model, features, billing and cancellation, supported countries, pros, cons and alternatives.",
  breadcrumbLabel: "BellesaPlus Review",
  lastUpdated: STREAMING_LAST_UPDATED,
  heroCta: "Visit BellesaPlus",
  verdict: {
    headline: "A curated streaming membership for the US, UK, CA, AU and NZ.",
    summary:
      "BellesaPlus is our pick for viewers who want a smaller, curated catalog. It is a recurring membership built around original films, made with women and couples in mind, and it is available in the US, UK, Canada, Australia and New Zealand only. Confirm current rates on the provider site.",
    bestFor:
      "Viewers aged 18 and over in the five supported countries who value curation and original productions over sheer volume.",
    notIdealFor:
      "Viewers outside the US, UK, Canada, Australia and New Zealand. AdultTime and Dorcel Club both accept members worldwide.",
    detail: [
      "BellesaPlus is the paid membership tier of the Bellesa brand. It takes the opposite approach to a large multi-channel platform: the catalog is smaller and selected by an editorial team, with the brand's own original films at the centre. If you find big catalogs tiring to browse, that focus is the main reason to choose it.",
      "Availability is the main limit. BellesaPlus is open to viewers in the US, UK, Canada, Australia and New Zealand only. If you live elsewhere, AdultTime is the closest English-language alternative and Dorcel Club is the better fit for French speakers.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "Curated subscription video-on-demand platform" },
    { label: "Availability", value: "US, UK, Canada, Australia and New Zealand only" },
    { label: "Membership", value: "Paid; one plan covers the full catalog" },
    {
      label: "Plan lengths",
      value: "Monthly or longer terms paid upfront, as listed at checkout",
    },
    {
      label: "Pricing",
      value: "Shown at checkout; introductory offers renew at the standard rate",
    },
    { label: "Catalog", value: "Original films plus a hand-picked selection" },
    { label: "Devices", value: "All devices: desktop, mobile and tablet" },
    { label: "Minimum age", value: "18+" },
    {
      label: "Billing & support",
      value: "Handled by BellesaPlus and its payment processor, not TheDateCompass",
    },
  ],
  signupIntro:
    "BellesaPlus sells a single membership in more than one term length. Check that your country is supported first, then decide how long to commit for.",
  signupSteps: [
    {
      title: "Check your country",
      text: "BellesaPlus is open to viewers in the US, UK, Canada, Australia and New Zealand. Elsewhere, AdultTime or Dorcel Club is the better starting point.",
    },
    {
      title: "Choose a term",
      text: "A monthly plan is the easiest to stop. A longer term is paid upfront and usually lowers the monthly cost.",
    },
    {
      title: "Check the renewal terms",
      text: "The checkout screen shows the price today, the renewal date and the renewal price. An introductory rate normally renews at the standard rate.",
    },
    {
      title: "Create your account and pay",
      text: "Enter an email address and a payment method, and confirm that you are 18 or older. Access starts once payment is accepted.",
    },
    {
      title: "Manage or cancel",
      text: "Turn off renewal in your account settings, or through the billing support page named in your receipt, before the next billing date.",
    },
  ],
  billingNotes: [
    "The membership renews automatically for the same term until you cancel. Note the renewal date when you subscribe.",
    "The name on your card statement can differ from the platform name. The provider's billing help page lists the descriptor to expect.",
    "Cancelling stops the next renewal; it does not normally refund the current term. Read the refund terms before choosing a long plan.",
    "Use a unique password and enter payment details on the provider's checkout page only.",
  ],
  pros: [
    "A curated catalog that is quick to browse",
    "Original films produced for the platform",
    "One membership covers the full catalog",
    "Works on all devices in a web browser",
    "Clear editorial focus on women and couples",
  ],
  cons: [
    "Available in five countries only",
    "A smaller catalog than multi-channel platforms",
    "No free tier for the premium catalog",
    "Renews automatically unless you cancel",
    "Introductory offers usually renew at a higher standard rate",
  ],
  alternativesIntro:
    "How BellesaPlus compares with the other three platforms in our streaming guide. If you live outside its five countries, AdultTime and Dorcel Club are the two to look at.",
  faqs: [
    {
      question: "Is BellesaPlus worth it?",
      answer:
        "It is worth it if you want a curated catalog and original films rather than the largest possible library, and you live in a supported country. If breadth matters more to you, AdultTime offers more channels under one membership.",
    },
    {
      question: "How much does BellesaPlus cost?",
      answer:
        "The price depends on the term you choose and on any offer running when you subscribe. We do not publish figures because they change, so confirm the current rates on the provider site. Longer terms usually cost less per month but are paid upfront.",
    },
    {
      question: "Which countries is BellesaPlus available in?",
      answer:
        "BellesaPlus is available in the US, UK, Canada, Australia and New Zealand. Visitors from other countries can look at AdultTime, which is open worldwide, or Dorcel Club, which is strongest in France, Belgium, Switzerland and Germany.",
    },
    {
      question: "How do I cancel BellesaPlus?",
      answer:
        "Turn off renewal in your account settings or through the billing support page named in your receipt, before the next billing date. Access normally continues until the end of the term you have paid for. Check the provider's help pages for the exact steps and the refund rules.",
    },
    {
      question: "Is billing on BellesaPlus private?",
      answer:
        "Payment is taken on the provider's own checkout page. Platforms in this category often use a neutral billing name on statements, but you should confirm the descriptor on the provider's billing help page before you subscribe.",
    },
  ],
  bottomCta: {
    heading: "Ready to try BellesaPlus?",
    text: "Compare the plans on offer and confirm current rates on the provider site. 18+ only.",
    button: "Visit BellesaPlus",
  },
};

export const playboyTvReview: StreamingReviewContent = {
  platformId: "playboytv",
  path: "/streaming/playboytv-review",
  locale: "en",
  ogLocale: "en_US",
  title: "PlayboyTV Review 2027: Streaming Plans, Features & Billing Guide",
  metaDescription:
    "Our 2027 PlayboyTV review explains the streaming plans, features, billing and cancellation, device support, pros and cons, and the best alternatives.",
  breadcrumbLabel: "PlayboyTV Review",
  lastUpdated: STREAMING_LAST_UPDATED,
  heroCta: "Visit PlayboyTV",
  verdict: {
    headline:
      "Episodic series from a long-running TV brand, streamed on all devices.",
    summary:
      "PlayboyTV is our pick for viewers who prefer shows and series to a film library. It is a recurring streaming membership from a long-running television brand, available worldwide on all devices. Confirm current plan rates on the provider site.",
    bestFor:
      "Viewers aged 18 and over who like episodic, television-style programming from a familiar brand.",
    notIdealFor:
      "Viewers who want the largest possible catalog. AdultTime covers far more channels under one membership.",
    detail: [
      "PlayboyTV began as a premium television channel and now sells its programming as a streaming membership. The catalog is organised the way a TV service is, into shows with seasons and episodes, which makes it feel different from the film-led platforms in this guide. You are paying for a recognisable brand and a consistent house style rather than for volume.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "Subscription streaming service for TV-style series" },
    { label: "Availability", value: "Worldwide; strongest in US, UK, CA, AU and NZ" },
    { label: "Membership", value: "Paid; one plan covers every show" },
    {
      label: "Plan lengths",
      value: "Monthly or longer terms paid upfront, as listed at checkout",
    },
    {
      label: "Pricing",
      value: "Shown at checkout; introductory offers renew at the standard rate",
    },
    { label: "Catalog", value: "Original shows in seasons and episodes" },
    { label: "Devices", value: "All devices: desktop, mobile and tablet" },
    { label: "Minimum age", value: "18+" },
    {
      label: "Billing & support",
      value: "Handled by PlayboyTV and its payment processor, not TheDateCompass",
    },
  ],
  signupIntro:
    "PlayboyTV sells one streaming plan in several term lengths. This short billing guide covers what to check at each step.",
  signupSteps: [
    {
      title: "Open the plans page",
      text: "The provider site lists the streaming plans on offer in your country, with the price of each term and any introductory offer.",
    },
    {
      title: "Choose a term",
      text: "A monthly plan is the easiest to stop. A longer term is paid upfront and usually lowers the monthly cost.",
    },
    {
      title: "Check the renewal terms",
      text: "The checkout screen shows the price today, the renewal date and the renewal price. A short introductory period normally rolls into a full-price plan unless you cancel first.",
    },
    {
      title: "Create your account and pay",
      text: "Enter an email address and a payment method, and confirm that you are 18 or older. Streaming starts once payment is accepted.",
    },
    {
      title: "Manage or cancel",
      text: "Turn off renewal in your account settings, or through the billing support page named in your receipt, before the next billing date.",
    },
  ],
  billingNotes: [
    "The plan renews automatically for the same term until you cancel. Note the renewal date when you subscribe.",
    "The name on your card statement can differ from the platform name. The provider's billing help page lists the descriptor to expect.",
    "Cancelling stops the next renewal; it does not normally refund the current term. Read the refund terms before choosing a long plan.",
    "Use a unique password and enter payment details on the provider's checkout page only.",
  ],
  pros: [
    "Episodic shows with seasons, easy to follow week to week",
    "A long-running, recognisable brand",
    "One plan covers every show",
    "Available worldwide on all devices",
    "A consistent house style across the catalog",
  ],
  cons: [
    "A smaller catalog than multi-channel platforms",
    "No free tier; a paid plan is needed to watch",
    "Renews automatically unless you cancel",
    "Introductory offers usually renew at a higher standard rate",
    "Less variety for viewers who want films from many studios",
  ],
  alternativesIntro:
    "How PlayboyTV compares with the other three platforms in our streaming guide. Pick by format first: series, a broad multi-channel catalog or a curated film selection.",
  faqs: [
    {
      question: "What is PlayboyTV?",
      answer:
        "PlayboyTV is the streaming membership of a television brand that started as a premium cable channel. Members can watch its original shows on demand in a web browser. It is for viewers aged 18 and over.",
    },
    {
      question: "How much do PlayboyTV streaming plans cost?",
      answer:
        "The price depends on the term you choose and on any offer running when you subscribe. We do not publish figures because they change, so confirm the current rates on the provider site. Longer terms usually cost less per month but are paid upfront.",
    },
    {
      question: "How does PlayboyTV billing work?",
      answer:
        "You pay for the first term at checkout and the plan renews for the same term until you cancel. The renewal date and renewal price are shown before you confirm. The name on your statement may differ from the platform name, so check the provider's billing help page.",
    },
    {
      question: "How do I cancel PlayboyTV?",
      answer:
        "Turn off renewal in your account settings or through the billing support page named in your receipt, before the next billing date. Access normally continues until the end of the term you have paid for. Check the provider's help pages for the exact steps and the refund rules.",
    },
    {
      question: "Which devices does PlayboyTV work on?",
      answer:
        "PlayboyTV streams in a web browser on desktop, mobile and tablet. If you want to watch on a television, check the provider's help pages for the apps and casting options supported in your country.",
    },
  ],
  bottomCta: {
    heading: "Ready to try PlayboyTV?",
    text: "Compare the streaming plans on offer in your country and confirm current rates on the provider site. 18+ only.",
    button: "Visit PlayboyTV",
  },
};
