import { CREATORS_LAST_UPDATED } from "@/data/creators/platforms";
import type { CreatorReviewContent } from "@/data/creators/types";

/**
 * English review content. No prices are published here: rates are set by
 * creators and change, so every page points to the provider site for them.
 */

const AFFILIATE_NOTE =
  "TheDateCompass does not operate this platform and may earn a commission if you sign up through our links. The rating above is our editorial opinion, not a measured score, and this review sticks to things you can confirm yourself on the provider site.";

export const fanvueReview: CreatorReviewContent = {
  platformId: "fanvue",
  path: "/creators/fanvue-review",
  locale: "en",
  ogLocale: "en_US",
  title: "Fanvue Review 2027: Pricing, Features & Is It Legit?",
  metaDescription:
    "Is Fanvue legit? Our 2027 Fanvue review explains pricing, free signup, billing and privacy, key features, pros and cons, and the best alternatives.",
  breadcrumbLabel: "Fanvue Review",
  lastUpdated: CREATORS_LAST_UPDATED,
  heroCta: "Visit Fanvue",
  verdict: {
    headline:
      "Our top-rated fan subscription site: free to join, searchable, worldwide.",
    summary:
      "Fanvue is our top-rated fan subscription site: a free account, per-creator memberships, built-in search and worldwide availability. Each creator sets their own price, so confirm it on the provider site.",
    bestFor:
      "Fans who want a mainstream fan subscription site with search tools, in almost any country.",
    notIdealFor:
      "Fans who want direct 1-on-1 conversations or live sessions rather than a feed of posts.",
    detail: [
      "Fanvue works like most fan subscription sites. Creators publish posts behind a monthly membership, and fans choose which creators to support. What sets it apart in our comparison is discovery: you can search and browse creators on the platform itself instead of arriving with a link from social media.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "Fan subscription site for creators" },
    { label: "Availability", value: "Worldwide; some features vary by country" },
    { label: "Account", value: "Free to create" },
    {
      label: "What you pay for",
      value: "Per-creator monthly memberships, paid messages, unlockable posts and tips",
    },
    { label: "Pricing", value: "Set by each creator and shown before you confirm" },
    { label: "Free content", value: "Some creators run free-to-follow pages" },
    { label: "Discovery", value: "On-site search and recommendations" },
    { label: "Access", value: "Web browser on desktop and mobile" },
    { label: "Minimum age", value: "18+" },
    { label: "Billing & support", value: "Handled by Fanvue, not TheDateCompass" },
  ],
  signupIntro:
    "Signup takes a few minutes and does not need a payment method. You only pay once you choose a creator to support.",
  signupSteps: [
    {
      title: "Create a free account",
      text: "Sign up with an email address and confirm that you are 18 or older. No payment is needed to open an account.",
    },
    {
      title: "Find creators",
      text: "Use search and recommendations to browse profiles. Each profile shows whether it is free to follow or needs a paid membership.",
    },
    {
      title: "Subscribe",
      text: "Paid memberships are priced by the creator and billed through Fanvue's checkout. Review the price and the renewal terms on the confirmation screen.",
    },
    {
      title: "Add extras if you want them",
      text: "Paid messages, unlockable posts and tips are charged separately from a membership, and only when you choose them.",
    },
    {
      title: "Manage or cancel",
      text: "Memberships normally renew until you cancel. Turn off renewal in your account settings before the next billing date if you want to stop.",
    },
  ],
  billingNotes: [
    "Each membership is separate. Three creators means three recurring charges, so check your active subscriptions regularly.",
    "See the provider's help pages for how charges appear on your statement and which payment methods are offered in your country.",
    "Use an email address you control and a unique password. Enter payment details on the provider's checkout only, never in a message.",
  ],
  pros: [
    "Free account, with no payment needed to browse",
    "On-site search makes it easier to find creators than on link-only platforms",
    "Available worldwide",
    "The price is shown on each profile before you subscribe",
    "Memberships, messages and tips all sit in one account",
  ],
  cons: [
    "Costs add up quickly across several memberships",
    "Memberships renew automatically unless you cancel",
    "Extras such as paid messages are charged on top",
    "A smaller creator catalogue than the largest platform in the category",
    "The platform permits AI-generated creator profiles, so check profile labels if you only want to follow human creators",
  ],
  alternativesIntro:
    "How Fanvue compares with the other four platforms in our creator guide. Pick by format first: posts, messaging or live sessions.",
  faqs: [
    {
      question: "Is Fanvue legit?",
      answer:
        "Fanvue is an established fan subscription platform with public terms of service, a privacy policy and a help centre. As with any subscription site, the practical checks are yours to make: read the renewal terms before paying and confirm the price on the checkout screen. TheDateCompass does not operate Fanvue and cannot vouch for individual creators.",
    },
    {
      question: "Is Fanvue free to use?",
      answer:
        "Creating an account and browsing is free. Most creators charge a monthly membership, and paid messages, unlockable posts and tips cost extra. Some creators run free-to-follow pages.",
    },
    {
      question: "How much does Fanvue cost?",
      answer:
        "There is no single price. Each creator sets a monthly membership price, which is shown on the profile before you subscribe. We do not publish figures because they change, so confirm the current price on the provider site.",
    },
    {
      question: "How do I cancel a Fanvue subscription?",
      answer:
        "Memberships renew until you turn renewal off in your account settings. Access normally continues until the end of the period you have paid for. Check the provider's help pages for the exact steps and the refund rules.",
    },
    {
      question: "Is Fanvue a good OnlyFans alternative?",
      answer:
        "For most fans, yes. It follows the same membership model and adds on-site search. If you prefer direct conversations to a feed of posts, SextPanther is the better fit, and Flirtbate suits live sessions.",
    },
  ],
  bottomCta: {
    heading: "Ready to try Fanvue?",
    text: "Create a free account, browse creators and confirm current prices on the provider site. 18+ only.",
    button: "Visit Fanvue",
  },
};

export const sextPantherReview: CreatorReviewContent = {
  platformId: "sextpanther",
  path: "/creators/sexpanther-review",
  locale: "en",
  ogLocale: "en_US",
  title: "SextPanther Review 2027: How It Works, Costs & Pros/Cons",
  metaDescription:
    "Our 2027 SextPanther review explains how 1-on-1 messaging and calls work, what credits cost, billing and privacy, plus pros, cons and alternatives.",
  breadcrumbLabel: "SextPanther Review",
  lastUpdated: CREATORS_LAST_UPDATED,
  heroCta: "Visit SextPanther",
  verdict: {
    headline:
      "Our pick for 1-on-1 messaging: prepaid credits and no monthly membership.",
    summary:
      "SextPanther is our pick for 1-on-1 messaging. Instead of a monthly membership you add credits and pay per message or call, at rates each creator sets. Confirm current rates on the provider site.",
    bestFor:
      "Fans who want direct, private conversations with creators and prefer to pay only for what they use.",
    notIdealFor:
      "Fans who want a library of posts for a fixed monthly price. Fanvue fits that better.",
    detail: [
      "SextPanther is built around conversation rather than a content feed. You pick a creator, see their rates, and message or call them through the platform. That makes spending easy to start and easy to lose track of, which is the main thing to plan for.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "1-on-1 messaging and call platform" },
    {
      label: "Availability",
      value: "United States, United Kingdom, Canada, Australia and the EU",
    },
    { label: "Account", value: "Free to create" },
    {
      label: "What you pay for",
      value: "Messages, voice calls, video calls and unlockable media",
    },
    {
      label: "Pricing",
      value: "Per-message and per-minute rates set by each creator",
    },
    {
      label: "Payment model",
      value: "Prepaid credits; no monthly membership required",
    },
    {
      label: "Privacy",
      value: "Conversations run through the platform rather than your personal number",
    },
    { label: "Access", value: "Web browser on desktop and mobile" },
    { label: "Minimum age", value: "18+" },
    {
      label: "Billing & support",
      value: "Handled by SextPanther, not TheDateCompass",
    },
  ],
  signupIntro:
    "There is no membership to choose. You open an account, add credits, and spend them on conversations with the creators you pick.",
  signupSteps: [
    {
      title: "Create a free account",
      text: "Sign up with an email address and confirm that you are 18 or older. Opening an account costs nothing.",
    },
    {
      title: "Add credits",
      text: "Credits are bought in advance through the provider's checkout. You choose the top-up amount.",
    },
    {
      title: "Choose a creator",
      text: "Each profile lists the rate for every type of contact, such as a text message, a media message, a voice call or a video call.",
    },
    {
      title: "Start a conversation",
      text: "Credits are deducted as you go: per message you send, or per minute for calls.",
    },
    {
      title: "Top up or stop",
      text: "When your credits run out the conversation pauses until you add more. Check your account settings for any automatic top-up and switch it off if you do not want it.",
    },
  ],
  billingNotes: [
    "Set a budget before you start. Per-message pricing feels small, but long conversations add up.",
    "Rates differ between creators and between message types. Read the rates on the profile first.",
    "See the provider's help pages for how charges appear on your statement.",
    "Do not share personal contact details, your address or payment details in a conversation.",
  ],
  pros: [
    "You pay only for what you use, with no monthly membership",
    "Prepaid credits put a natural cap on spending",
    "Direct 1-on-1 contact by text, voice or video",
    "Rates are visible on each profile before you start",
    "Conversations stay on the platform rather than your personal number",
  ],
  cons: [
    "Per-message and per-minute costs add up in long conversations",
    "Rates vary widely between creators",
    "Replies depend on when a creator is available",
    "It is not a content library, so there is little to browse without paying",
    "Not available in every country",
  ],
  alternativesIntro:
    "How SextPanther compares with the other four platforms in our creator guide. It is the only one here built around messaging first.",
  faqs: [
    {
      question: "How does SextPanther work?",
      answer:
        "You create a free account, add credits, and use them to message or call creators. Each creator sets their own rate per message and per minute, and the rate is shown on their profile. Conversations take place through the platform.",
    },
    {
      question: "How much does SextPanther cost?",
      answer:
        "There is no fixed price. You buy credits and spend them at the rates each creator sets, so the cost depends on who you talk to and for how long. We do not publish figures because they change; check the rates on the provider site.",
    },
    {
      question: "Do I need a subscription on SextPanther?",
      answer:
        "No. SextPanther works on prepaid credits rather than a monthly membership. If you stop adding credits, you stop spending.",
    },
    {
      question: "Is SextPanther legit and private?",
      answer:
        "SextPanther is a long-running messaging platform with public terms and a privacy policy. Conversations are routed through the platform, so you do not hand out your personal number. Read the privacy policy for what is stored, and keep personal details out of your messages. TheDateCompass does not operate the platform.",
    },
    {
      question: "Which countries is SextPanther available in?",
      answer:
        "In our comparison it is listed for the United States, the United Kingdom, Canada, Australia and the EU. If you are elsewhere, Fanvue is available worldwide.",
    },
  ],
  bottomCta: {
    heading: "Ready to try SextPanther?",
    text: "Create a free account, check each creator's rates and decide your budget first. 18+ only.",
    button: "Visit SextPanther",
  },
};

export const flirtbateReview: CreatorReviewContent = {
  platformId: "flirtbate",
  path: "/creators/flirtbate-review",
  locale: "en",
  ogLocale: "en_US",
  title: "Flirtbate Review 2027: Features, Pricing & Who It Suits",
  metaDescription:
    "Our 2027 Flirtbate review covers live interactive sessions, pay-as-you-go pricing, signup and billing, who it suits, pros and cons, and alternatives.",
  breadcrumbLabel: "Flirtbate Review",
  lastUpdated: CREATORS_LAST_UPDATED,
  heroCta: "Visit Flirtbate",
  verdict: {
    headline:
      "Our pick for live sessions, paid as you go. iOS mobile only.",
    summary:
      "Flirtbate is our pick for live interactive sessions. You connect with a creator in real time and pay as you go rather than by monthly membership. It is iOS mobile only, so you need an iPhone. Check the rate shown before each session starts.",
    bestFor:
      "iPhone users who want real-time video sessions with a creator rather than posts or text.",
    notIdealFor:
      "Anyone on desktop or Android, since Flirtbate is iOS mobile only. Also fans on a fixed monthly budget, or anyone who prefers to browse content in their own time.",
    detail: [
      "Flirtbate is a live platform. The product is time spent in a real-time session with a creator, not a feed you scroll later. That suits people who value interaction, and it means the cost depends directly on how long you stay.",
      AFFILIATE_NOTE,
    ],
  },
  specs: [
    { label: "Platform type", value: "Live interactive session platform" },
    {
      label: "Availability",
      value: "United States, United Kingdom, Canada, Australia and Brazil",
    },
    { label: "Account", value: "Free to create" },
    { label: "What you pay for", value: "Time in live 1-on-1 sessions" },
    {
      label: "Pricing",
      value: "Set per creator and shown before a session starts",
    },
    {
      label: "Payment model",
      value: "Pay as you go; see the provider site for current terms",
    },
    { label: "Format", value: "Real-time video with chat alongside" },
    {
      label: "Devices",
      value:
        "iOS mobile only (iPhone). Not available on desktop or Android; a stable connection matters",
    },
    { label: "Minimum age", value: "18+" },
    {
      label: "Billing & support",
      value: "Handled by Flirtbate, not TheDateCompass",
    },
  ],
  signupIntro:
    "Signup is free. You pay when you start a live session, so the steps that matter are checking the rate and watching the clock.",
  signupSteps: [
    {
      title: "Create a free account",
      text: "Sign up on your iPhone with an email address and confirm that you are 18 or older. Flirtbate is iOS mobile only, so signup does not work on desktop or Android.",
    },
    {
      title: "See who is online",
      text: "Live platforms depend on who is available, so the list of creators changes through the day and with your time zone.",
    },
    {
      title: "Check the rate",
      text: "The cost of a session is shown on the creator's profile or before you connect. Read it before you start.",
    },
    {
      title: "Add funds and start",
      text: "Sessions are paid as you go through the provider's checkout. A session ends when you leave or when your balance runs out.",
    },
    {
      title: "Review your history",
      text: "Check your account for past sessions and charges, and switch off any automatic top-up you do not want.",
    },
  ],
  billingNotes: [
    "Time-based billing moves fast. Decide how long you want to stay before you connect.",
    "See the provider's help pages for how charges appear on your statement and for the refund rules.",
    "Live video uses your camera and microphone only if you allow it. Check the permissions on your iPhone.",
    "Do not share personal contact details or payment details during a session.",
  ],
  pros: [
    "Real-time interaction rather than pre-recorded posts",
    "No long-term commitment: you pay for the time you use",
    "The rate is visible before a session starts",
    "Available in Brazil as well as the main English-speaking markets",
    "A simple format that is quick to understand",
  ],
  cons: [
    "iOS mobile only: it does not work on desktop or Android",
    "Time-based billing adds up quickly",
    "Availability depends on who is online and on your time zone",
    "There is no library of content to return to afterwards",
    "Not listed for most of continental Europe in our comparison",
  ],
  alternativesIntro:
    "How Flirtbate compares with the other four platforms in our creator guide. It is the only one here centred on live sessions. On desktop or Android, look at Fanvue or SextPanther instead.",
  faqs: [
    {
      question: "What is Flirtbate?",
      answer:
        "Flirtbate is a platform for live, real-time sessions with creators. Instead of subscribing to a feed of posts, you connect with a creator who is online and pay for the time you spend in the session.",
    },
    {
      question: "How much does Flirtbate cost?",
      answer:
        "Creating an account is free. Sessions are paid as you go at a rate set per creator, which is shown before you connect. We do not publish figures because they change; check the current rates on the provider site.",
    },
    {
      question: "Who is Flirtbate best for?",
      answer:
        "It suits iPhone users who want live interaction and are comfortable paying for time. If you prefer a fixed monthly cost, a fan subscription site such as Fanvue is easier to budget for.",
    },
    {
      question: "Is Flirtbate legit?",
      answer:
        "Flirtbate publishes terms of service and a privacy policy, and billing runs through its own checkout. Read both before adding funds, and check the rate before each session. TheDateCompass does not operate the platform and cannot vouch for individual creators.",
    },
    {
      question: "Which countries and devices can use Flirtbate?",
      answer:
        "Flirtbate is iOS mobile only, so you need an iPhone. In our comparison it is listed for the United States, the United Kingdom, Canada, Australia and Brazil. On desktop or Android, Fanvue and SextPanther are the alternatives to look at. For Germany, Austria and Switzerland see 4Based, and for France see MYM.fans.",
    },
  ],
  bottomCta: {
    heading: "Ready to try Flirtbate?",
    text: "Create a free account on your iPhone, see who is online and check the rate before you connect. 18+ only.",
    button: "Visit Flirtbate",
  },
};
