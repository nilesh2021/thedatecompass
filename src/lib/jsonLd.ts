export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function webPageJsonLd(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: params.name,
    description: params.description,
    url: params.url,
    isPartOf: {
      "@type": "WebSite",
      name: "TheDateCompass",
      url: "https://www.thedatecompass.com",
    },
  };
}

export function faqPageJsonLd(
  faqs: { question: string; answer: string }[],
  inLanguage?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Editorial review of a third-party platform, authored by TheDateCompass. */
export function reviewJsonLd(params: {
  name: string;
  url: string;
  itemName: string;
  ratingValue: number;
  reviewBody: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    name: params.name,
    url: params.url,
    ...(params.inLanguage ? { inLanguage: params.inLanguage } : {}),
    itemReviewed: {
      "@type": "Organization",
      name: params.itemName,
    },
    author: {
      "@type": "Organization",
      name: "TheDateCompass",
      url: "https://www.thedatecompass.com",
    },
    publisher: {
      "@type": "Organization",
      name: "TheDateCompass",
      url: "https://www.thedatecompass.com",
    },
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    reviewBody: params.reviewBody,
    reviewRating: {
      "@type": "Rating",
      ratingValue: params.ratingValue,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; url?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: item.url } : {}),
    })),
  };
}
