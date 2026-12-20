import type {
  SiloConfig,
  SiloLabels,
  SiloLocale,
  SiloPage,
  SiloPageCopy,
  SiloPlatform,
  SiloPlatformCopy,
  SiloResolvedNote,
} from "@/data/silo/types";

export function fillName(template: string, name: string): string {
  return template.replace(/\{name\}/g, name);
}

export function getSiloPlatform(silo: SiloConfig, id: string): SiloPlatform {
  const platform = silo.platforms.find((entry) => entry.id === id);
  if (!platform) throw new Error(`Unknown platform in ${silo.hubPath}: ${id}`);
  return platform;
}

/** UI strings for a page language; English when the silo has no translation. */
export function siloLabels(silo: SiloConfig, locale: SiloLocale): SiloLabels {
  return (locale !== "en" && silo.labels[locale]) || silo.labels.en;
}

/** Language-specific table cells for a platform. */
export function siloPlatformCopy(
  platform: SiloPlatform,
  locale: SiloLocale,
): SiloPlatformCopy {
  return (locale !== "en" && platform[locale]) || platform;
}

/** Language-specific label and blurb for a page in the related block. */
export function siloPageCopy(page: SiloPage, locale: SiloLocale): SiloPageCopy {
  return (locale !== "en" && page[locale]) || page;
}

/** Rating as shown to readers: 4.6/5 in English, 4,6/5 in German and French. */
export function formatSiloRating(rating: number, locale: SiloLocale): string {
  const value = rating.toFixed(1);
  return locale === "en" ? value : value.replace(".", ",");
}

/**
 * Language of a silo page, for hreflang on links that cross languages.
 * Accepts a path with an optional #fragment.
 */
export function siloPathLang(silo: SiloConfig, href: string): SiloLocale {
  const path = href.split("#")[0];
  return silo.pages.find((page) => page.path === path)?.lang ?? "en";
}

/** The platform's availability note with its fallback platforms looked up. */
export function resolveSiloNote(
  silo: SiloConfig,
  platform: SiloPlatform,
): SiloResolvedNote | undefined {
  const note = platform.availabilityNote;
  if (!note) return undefined;
  return {
    note: note.note,
    fallbackPrompt: note.fallbackPrompt,
    fallbacks: note.fallbackIds.map((id) => {
      const fallback = getSiloPlatform(silo, id);
      return { name: fallback.name, goHref: fallback.goHref };
    }),
  };
}
