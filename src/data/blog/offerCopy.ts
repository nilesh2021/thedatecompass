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
    CH: "Switzerland",
    LI: "Liechtenstein",
    BE: "Belgium",
    NL: "Netherlands",
    CZ: "Czechia",
    PL: "Poland",
    HU: "Hungary",
    PT: "Portugal",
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
    CH: "Schweiz",
    LI: "Liechtenstein",
    BE: "Belgien",
    NL: "Niederlande",
    CZ: "Tschechien",
    PL: "Polen",
    HU: "Ungarn",
    PT: "Portugal",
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
    CH: "Suisse",
    LI: "Liechtenstein",
    BE: "Belgique",
    NL: "Pays-Bas",
    CZ: "Tchéquie",
    PL: "Pologne",
    HU: "Hongrie",
    PT: "Portugal",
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
    CH: "Svizzera",
    LI: "Liechtenstein",
    BE: "Belgio",
    NL: "Paesi Bassi",
    CZ: "Cechia",
    PL: "Polonia",
    HU: "Ungheria",
    PT: "Portogallo",
  },
  nl: {
    US: "Verenigde Staten",
    UK: "Verenigd Koninkrijk",
    CA: "Canada",
    AU: "Australië",
    DE: "Duitsland",
    AT: "Oostenrijk",
    CH: "Zwitserland",
    LI: "Liechtenstein",
    FR: "Frankrijk",
    DK: "Denemarken",
    NO: "Noorwegen",
    SE: "Zweden",
    FI: "Finland",
    IT: "Italië",
    BE: "België",
    NL: "Nederland",
    CZ: "Tsjechië",
    PL: "Polen",
    HU: "Hongarije",
    PT: "Portugal",
  },
  cs: {
    US: "USA",
    UK: "Spojené království",
    CA: "Kanada",
    AU: "Austrálie",
    DE: "Německo",
    AT: "Rakousko",
    CH: "Švýcarsko",
    LI: "Lichtenštejnsko",
    FR: "Francie",
    DK: "Dánsko",
    NO: "Norsko",
    SE: "Švédsko",
    FI: "Finsko",
    IT: "Itálie",
    BE: "Belgie",
    NL: "Nizozemsko",
    CZ: "Česko",
    PL: "Polsko",
    HU: "Maďarsko",
    PT: "Portugalsko",
  },
  pl: {
    US: "USA",
    UK: "Wielka Brytania",
    CA: "Kanada",
    AU: "Australia",
    DE: "Niemcy",
    AT: "Austria",
    CH: "Szwajcaria",
    LI: "Liechtenstein",
    FR: "Francja",
    DK: "Dania",
    NO: "Norwegia",
    SE: "Szwecja",
    FI: "Finlandia",
    IT: "Włochy",
    BE: "Belgia",
    NL: "Holandia",
    CZ: "Czechy",
    PL: "Polska",
    HU: "Węgry",
    PT: "Portugalia",
  },
  hu: {
    US: "USA",
    UK: "Egyesült Királyság",
    CA: "Kanada",
    AU: "Ausztrália",
    DE: "Németország",
    AT: "Ausztria",
    CH: "Svájc",
    LI: "Liechtenstein",
    FR: "Franciaország",
    DK: "Dánia",
    NO: "Norvégia",
    SE: "Svédország",
    FI: "Finnország",
    IT: "Olaszország",
    BE: "Belgium",
    NL: "Hollandia",
    CZ: "Csehország",
    PL: "Lengyelország",
    HU: "Magyarország",
    PT: "Portugália",
  },
  pt: {
    US: "Estados Unidos",
    UK: "Reino Unido",
    CA: "Canadá",
    AU: "Austrália",
    DE: "Alemanha",
    AT: "Áustria",
    CH: "Suíça",
    LI: "Liechtenstein",
    FR: "França",
    DK: "Dinamarca",
    NO: "Noruega",
    SE: "Suécia",
    FI: "Finlândia",
    IT: "Itália",
    BE: "Bélgica",
    NL: "Países Baixos",
    CZ: "Chéquia",
    PL: "Polónia",
    HU: "Hungria",
    PT: "Portugal",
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
    funchat: {
      category: "Casual Dating",
      bestFor: "Erwachsene in Deutschland, Österreich, der Schweiz und Liechtenstein",
      summary:
        "Fun-Chat ist für Erwachsene in Deutschland, Österreich, der Schweiz und Liechtenstein gelistet.",
    },
    singlesoesterreich: {
      category: "Online-Dating",
      bestFor: "Erwachsene in Österreich, die einen lokalen Dating-Einstieg suchen",
      summary:
        "SinglesÖsterreich ist für Erwachsene in Österreich gelistet.",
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
  nl: {
    erofantasie: {
      category: "Volwassen dating",
      bestFor: "Volwassenen in België en Nederland",
      summary:
        "EroFantasie is vermeld voor volwassenen in België en Nederland.",
    },
  },
  cs: {
    flirticzech: {
      category: "Seznamování",
      bestFor: "Dospělí v Česku, kteří porovnávají místní seznamky",
      summary: "FlirtiCzech je uvedena pro dospělé v Česku.",
    },
  },
  pl: {
    flirtwokolicy: {
      category: "Randki",
      bestFor: "Dorośli w Polsce porównujący lokalne portale",
      summary: "FlirtWokolicy jest wymieniony dla dorosłych w Polsce.",
    },
  },
  hu: {
    kalandosvagyak: {
      category: "Társkeresés",
      bestFor: "Felnőttek Magyarországon, akik helyi oldalakat hasonlítanak össze",
      summary: "A KalandosVagyak felnőttek számára van felsorolva Magyarországon.",
    },
  },
  pt: {
    beijosquentes: {
      category: "Encontros online",
      bestFor: "Adultos em Portugal a comparar encontros locais",
      summary: "O BeijosQuentes está listado para adultos em Portugal.",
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
