import type { SeoSection } from "@/data/seo/seoTypes";

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Rough on-page word count from intro + sections (+ optional extras). */
export function seoWordCount(parts: {
  intro?: string;
  sections?: SeoSection[];
  extras?: string[];
}): number {
  let total = 0;
  if (parts.intro) total += countWords(parts.intro);
  for (const section of parts.sections ?? []) {
    total += countWords(section.heading);
    for (const p of section.paragraphs) total += countWords(p);
  }
  for (const extra of parts.extras ?? []) total += countWords(extra);
  return total;
}
