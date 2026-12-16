import type { CountryFaqItem } from "@/components/country/common/CountryFaqSection";

type ReviewFaqInput = {
  brand: string;
  country: string;
  category: string;
  keyFocus: string;
  freeNote: string;
  signupNote: string;
  legitNote: string;
  availabilityNote: string;
  reviewSummary: string;
};

/** Search-intent FAQs for country provider review pages (4–6 items). */
export function buildSearchIntentReviewFaqs(input: ReviewFaqInput): CountryFaqItem[] {
  return [
    {
      question: `${input.brand} review: what does this page cover?`,
      answer: input.reviewSummary,
    },
    {
      question: `Is ${input.brand} legit?`,
      answer: input.legitNote,
    },
    {
      question: `Is ${input.brand} available in ${input.country}?`,
      answer: input.availabilityNote,
    },
    {
      question: `Is ${input.brand} free?`,
      answer: input.freeNote,
    },
    {
      question: `How do I sign up for ${input.brand}?`,
      answer: input.signupNote,
    },
    {
      question: `Who is ${input.brand} for?`,
      answer: `${input.brand} is listed under ${input.category.toLowerCase()} with a focus on ${input.keyFocus.toLowerCase()}. It is intended for adults 18+. Confirm eligibility and community rules on the provider site.`,
    },
  ];
}