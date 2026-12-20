import type { AffiliateOffer, OfferGeo } from "@/data/affiliateOfferRegistry";
import type { BlogLocale } from "@/data/blog/types";

type OfferCopy = {
  category: string;
  bestFor: string;
  summary: string;
};

const GEO_LABELS: Record<BlogLocale, Record<OfferGeo, string>> = {
  en: {
    US: "United States",
    UK: "United Kingdom",
    CA: "Canada",
    AU: "Australia",
    DE: "Germany",
    AT: "Austria",
    FR: "France",
    DK: "Denmark",
    NO: "Norway",
    SE: "Sweden",
    FI: "Finland",
    IT: "Italy",
  },
  de: {
    US: "USA",
    UK: "Vereinigtes Königreich",
    CA: "Kanada",
    AU: "Australien",
    DE: "Deutschland",
    AT: "Österreich",
    FR: "Frankreich",
    DK: "Dänemark",
    NO: "Norwegen",
    SE: "Schweden",
    FI: "Finnland",
    IT: "Italien",
  },
  fr: {
    US: "États-Unis",
    UK: "Royaume-Uni",
    CA: "Canada",
    AU: "Australie",
    DE: "Allemagne",
    AT: "Autriche",
    FR: "France",
    DK: "Danemark",
    NO: "Norvège",
    SE: "Suède",
    FI: "Finlande",
    IT: "Italie",
  },
  it: {
    US: "Stati Uniti",
    UK: "Regno Unito",
    CA: "Canada",
    AU: "Australia",
    DE: "Germania",
    AT: "Austria",
    FR: "Francia",
    DK: "Danimarca",
    NO: "Norvegia",
    SE: "Svezia",
    FI: "Finlandia",
    IT: "Italia",
  },
};

const LOCALIZED_COPY: Record<
  Exclude<BlogLocale, "en">,
  Record<string, OfferCopy>
> = {
  de: {
    fremdgehen69: {
      category: "Casual Dating",
      bestFor: "Erwachsene in Deutschland und Österreich, die diskretes Casual Dating vergleichen",
      summary:
        "Fremdgehen69 ist für Erwachsene in Deutschland und Österreich gelistet, die diskretes Casual Dating suchen.",
    },
    fuckfinder: {
      category: "Casual Dating",
      bestFor: "Erwachsene in Deutschland und den nordischen Ländern",
      summary:
        "FuckFinder ist für Erwachsene in Deutschland, Dänemark, Norwegen, Schweden und Finnland gelistet.",
    },
    realsexclub: {
      category: "Erwachsenen-Dating",
      bestFor: "Erwachsene, die breitere Dating- und Social-Angebote vergleichen",
      summary:
        "RealSexClub ist für Erwachsene in mehreren Märkten gelistet, darunter Deutschland.",
    },
    singleflirt: {
      category: "Online-Dating",
      bestFor: "Singles, die einen leichteren Dating-Einstieg suchen",
      summary:
        "Singleflirt ist für Erwachsene in den USA, Kanada, Deutschland und Italien gelistet.",
    },
    dirtydating: {
      category: "Casual Dating",
      bestFor: "Erwachsene in Kanada, Australien, Deutschland und Schweden",
      summary:
        "DirtyDating ist für Erwachsene in Kanada, Australien, Deutschland und Schweden gelistet.",
    },
    grannyhunter: {
      category: "Reiferes Dating",
      bestFor: "Erwachsene, die reiferes Dating vergleichen",
      summary:
        "Grannyhunter ist für Erwachsene gelistet, die reiferes Dating und altersbezogene Vorlieben suchen.",
    },
    fetishpartner: {
      category: "Interessebasiertes Dating",
      bestFor: "Erwachsene in Deutschland mit Interesse an bestimmten Vorlieben",
      summary:
        "FetishPartner ist für Erwachsene in Deutschland gelistet, die interessebasiertes Dating suchen.",
    },
  },
  fr: {
    manfinder: {
      category: "Rencontre gay",
      bestFor: "Hommes qui souhaitent rencontrer d’autres hommes",
      summary:
        "Manfinder est listé pour les adultes en France qui cherchent une rencontre gay et une messagerie privée.",
    },
    realsexclub: {
      category: "Rencontre adulte",
      bestFor: "Adultes qui comparent des offres de rencontre plus larges",
      summary:
        "RealSexClub est listé pour les adultes en France qui veulent une offre de rencontre adulte plus large.",
    },
    milffinder: {
      category: "Rencontre mature",
      bestFor: "Adultes intéressés par la rencontre mature",
      summary:
        "MilfFinder est listé pour les adultes qui recherchent une rencontre mature dans un cadre respectueux.",
    },
    grannyhunter: {
      category: "Rencontre mature",
      bestFor: "Adultes qui comparent des options de rencontre mature",
      summary:
        "Grannyhunter est listé pour les adultes intéressés par la rencontre mature.",
    },
  },
  it: {
    singleflirt: {
      category: "Incontri online",
      bestFor: "Single che cercano un percorso di incontri più leggero",
      summary:
        "Singleflirt è elencato per adulti in Italia che vogliono incontri online con un avvio rapido.",
    },
  },
};

export function formatLocalizedGeos(
  geos: readonly OfferGeo[],
  locale: BlogLocale,
): string {
  return geos.map((geo) => GEO_LABELS[locale][geo]).join(", ");
}

export function localizedOfferCopy(
  offer: AffiliateOffer,
  locale: BlogLocale,
): OfferCopy {
  if (locale === "en") {
    return {
      category: offer.category,
      bestFor: offer.bestFor,
      summary: offer.summary,
    };
  }
  return (
    LOCALIZED_COPY[locale][offer.slug] ?? {
      category: offer.category,
      bestFor: offer.bestFor,
      summary: offer.summary,
    }
  );
}
