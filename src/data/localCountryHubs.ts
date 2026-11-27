import { denmarkOffers } from "@/data/countries/denmark";
import { franceOffers } from "@/data/countries/france";
import { germanyPageOffers } from "@/data/germanyOffers";
import { getHubReviewLinks, type HubLink, type LocalHubSlug } from "@/lib/countryHubs";

type SourceOffer = {
  name: string;
  slug: string;
  image: string;
  sponsored?: boolean;
  guideHref?: string;
};

export type LocalHubOffer = SourceOffer & {
  /** Native-language category label. */
  category: string;
  /** Native-language short description. */
  text: string;
};

export type LocalHubFaq = { question: string; answer: string };

export type LocalHubContent = {
  slug: LocalHubSlug;
  /** `country=` token for /go/ links; same value the English hub sends. */
  goCountry: string;
  englishPath: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string[];
  disclosure: string;
  offersEyebrow: string;
  offersHeading: string;
  visitLabel: (name: string) => string;
  sponsoredLabel: string;
  guideLabel: string;
  offers: LocalHubOffer[];
  guidesHeading: string;
  guides: HubLink[];
  reviewsHeading: string;
  reviews: HubLink[];
  englishVersionLabel: string;
  otherCountriesHeading: string;
  safetyHeading: string;
  safety: string[];
  faqHeading: string;
  faqs: LocalHubFaq[];
  breadcrumbHome: string;
  breadcrumbCountry: string;
  about: string[];
};

function withCopy(
  source: readonly SourceOffer[],
  copy: Record<string, { category: string; text: string }>,
): LocalHubOffer[] {
  return source.flatMap((offer) => {
    const native = copy[offer.slug];
    return native ? [{ ...offer, ...native }] : [];
  });
}

function englishReviews(hub: "germany" | "france" | "denmark", suffix: string): HubLink[] {
  return getHubReviewLinks(hub).map((link) => ({
    href: link.href,
    label: `${link.label.replace(/ review$/, "")} ${suffix}`,
  }));
}

const de: LocalHubContent = {
  slug: "de",
  goCountry: "germany",
  englishPath: "/germany",
  title: "Dating-Seiten in Deutschland vergleichen | TheDateCompass",
  description:
    "Dating-Seiten für Erwachsene in Deutschland im Vergleich: Casual Dating, reife Singles und Nischen-Kontakte, dazu deutsche Ratgeber zu jedem Anbieter.",
  eyebrow: "Deutschland · Ab 18",
  h1: "Dating-Seiten in Deutschland",
  h1Accent: "vergleichen, bevor du dich anmeldest.",
  intro: [
    "Hier findest du Dating-Plattformen für Erwachsene mit Fokus auf Deutschland. Wir ordnen jedes Angebot nach Kategorie ein und verlinken auf ausführliche deutsche Ratgeber.",
    "TheDateCompass ist ein unabhängiges Vergleichsportal. Wir betreiben keine der Plattformen. Preise, Funktionen und Bedingungen stehen nur auf der jeweiligen Anbieterseite.",
  ],
  disclosure:
    "Nur für Erwachsene ab 18. Diese Seite enthält Affiliate-Links. TheDateCompass kann eine Provision erhalten, wenn du dich über einen Button anmeldest.",
  offersEyebrow: "Angebote für Deutschland",
  offersHeading: "Plattformen im Vergleich",
  visitLabel: (name) => `${name} besuchen`,
  sponsoredLabel: "Anzeige",
  guideLabel: "Ratgeber lesen",
  offers: withCopy(germanyPageOffers, {
    fremdgehen69: {
      category: "Casual Dating",
      text: "Diskrete, lockere Kontakte für Erwachsene in Deutschland und Österreich. Bezahlte Platzierung.",
    },
    dirtydating: {
      category: "Casual Dating für Erwachsene",
      text: "Lockeres Dating mit Erwachsenen-Fokus: Profile durchsehen, Nachrichten schreiben, ohne Druck treffen.",
    },
    grannyhunter: {
      category: "Dating mit reifen Singles",
      text: "Für Erwachsene, die reife, erfahrene Singles kennenlernen möchten. Gespräche zuerst, alles Weitere auf eigene Art.",
    },
  }),
  guidesHeading: "Deutsche Ratgeber",
  guides: [
    { href: "/de/fuckfinder", label: "FuckFinder Ratgeber" },
    { href: "/de/manfinder", label: "Manfinder Ratgeber" },
    { href: "/de/fetishpartner", label: "FetishPartner Ratgeber" },
    { href: "/de/fremdgehen69", label: "Fremdgehen69 Ratgeber" },
  ],
  reviewsHeading: "Testberichte (auf Englisch)",
  reviews: englishReviews("germany", "Testbericht"),
  englishVersionLabel: "English version: Germany",
  otherCountriesHeading: "Andere Länder",
  safetyHeading: "Sicher und diskret daten",
  safety: [
    "Nur ab 18 Jahren. Prüfe die Altersregeln auf der Anbieterseite.",
    "Lies Datenschutzerklärung und Nutzungsbedingungen, bevor du ein Konto anlegst.",
    "Schicke niemandem Geld oder Bankdaten, den du online kennengelernt hast.",
    "Bleib bei ersten Gesprächen auf der Plattform und triff dich zuerst an öffentlichen Orten.",
  ],
  faqHeading: "Häufige Fragen",
  faqs: [
    {
      question: "Ist Online-Dating für Erwachsene in Deutschland erlaubt?",
      answer:
        "Erwachsene ab 18 Jahren dürfen Dating-Plattformen in Deutschland nutzen. Jeder Anbieter legt eigene Bedingungen, Alterskontrollen und Regeln fest. Prüfe diese auf der Anbieterseite, bevor du dich registrierst.",
    },
    {
      question: "Sind die Seiten sicher und diskret?",
      answer:
        "Sicherheits- und Datenschutzfunktionen unterscheiden sich je nach Anbieter. Lies die Datenschutzerklärung, prüfe die Sichtbarkeit deines Profils und nutze Melde- und Blockierfunktionen. TheDateCompass betreibt keine der Plattformen.",
    },
    {
      question: "Gibt es kostenlose Angebote?",
      answer:
        "Ob die Anmeldung kostenlos ist und welche Funktionen etwas kosten, legt jeder Anbieter selbst fest. Wir nennen hier keine Preise. Aktuelle Konditionen findest du auf der Anbieterseite.",
    },
    {
      question: "Was bedeutet „Anzeige“ bei einem Angebot?",
      answer:
        "Fremdgehen69 ist eine bezahlte Platzierung für Deutschland und Österreich und deshalb als Anzeige gekennzeichnet. Das ist keine redaktionelle Empfehlung. Vergleiche die Beschreibungen und entscheide selbst.",
    },
    {
      question: "Wie wählt TheDateCompass die Seiten aus?",
      answer:
        "Wir listen Drittanbieter mit Deutschland-Fokus nach Kategorie, öffentlich beschriebenen Funktionen und Vergleichbarkeit. Für manche Links erhalten wir eine Provision. Das heißt nicht, dass jede Seite für jeden passt.",
    },
  ],
  breadcrumbHome: "Startseite",
  breadcrumbCountry: "Deutschland",
  about: ["Dating-Seiten in Deutschland", "Casual Dating", "Dating mit reifen Singles"],
};

const fr: LocalHubContent = {
  slug: "fr",
  goCountry: "france",
  englishPath: "/france",
  title: "Sites de rencontre en France : comparatif | TheDateCompass",
  description:
    "Comparatif des sites de rencontre pour adultes en France : rencontres matures, gays, adultes et fétichistes, avec un guide FetishPartner en français.",
  eyebrow: "France · Réservé aux adultes",
  h1: "Sites de rencontre en France",
  h1Accent: "comparez avant de vous inscrire.",
  intro: [
    "Cette page réunit des plateformes de rencontre pour adultes proposées aux visiteurs en France. Chaque offre est classée par catégorie pour faciliter la comparaison.",
    "TheDateCompass est un comparateur indépendant. Nous n’exploitons aucune de ces plateformes. Les tarifs, fonctionnalités et conditions figurent uniquement sur le site de chaque éditeur.",
  ],
  disclosure:
    "Réservé aux adultes. Cette page contient des liens affiliés. TheDateCompass peut percevoir une commission si vous vous inscrivez via un bouton.",
  offersEyebrow: "Offres pour la France",
  offersHeading: "Plateformes à comparer",
  visitLabel: (name) => `Visiter ${name}`,
  sponsoredLabel: "Annonce",
  guideLabel: "Lire le guide",
  offers: withCopy(franceOffers, {
    grannyhunter: {
      category: "Rencontres matures",
      text: "Pour les adultes qui souhaitent rencontrer des célibataires matures et expérimentés, à leur rythme.",
    },
    manfinder: {
      category: "Rencontres gays",
      text: "Des hommes qui veulent rencontrer d’autres hommes : rencontres et fonctions sociales au même endroit.",
    },
    realsexclub: {
      category: "Rencontres adultes",
      text: "Une option sociale et de rencontre pour adultes en quête de contacts directs, avec messagerie et profils.",
    },
    fetishpartner: {
      category: "Rencontres fétichistes",
      text: "Des contacts autour d’intérêts précis, du BDSM au kink, avec profils et messages directs.",
    },
  }),
  guidesHeading: "Guides en français",
  guides: [{ href: "/fr/fetishpartner", label: "Guide FetishPartner" }],
  reviewsHeading: "Avis (en anglais)",
  reviews: englishReviews("france", "– avis"),
  englishVersionLabel: "English version: France",
  otherCountriesHeading: "Autres pays",
  safetyHeading: "Rencontrer en toute sécurité",
  safety: [
    "Réservé aux personnes majeures. Vérifiez les règles d’âge sur le site de l’éditeur.",
    "Lisez la politique de confidentialité et les conditions avant de créer un compte.",
    "N’envoyez jamais d’argent ni de coordonnées bancaires à une personne rencontrée en ligne.",
    "Gardez les premiers échanges sur la plateforme et privilégiez un lieu public pour un premier rendez-vous.",
  ],
  faqHeading: "Questions fréquentes",
  faqs: [
    {
      question: "Les sites de rencontre pour adultes sont-ils légaux en France ?",
      answer:
        "Les personnes majeures peuvent utiliser des plateformes de rencontre en France. Chaque éditeur fixe ses propres conditions, contrôles d’âge et règles. Vérifiez-les sur le site avant de vous inscrire.",
    },
    {
      question: "Ces sites sont-ils sûrs et discrets ?",
      answer:
        "Les outils de sécurité et de confidentialité varient selon l’éditeur. Consultez la politique de confidentialité, réglez la visibilité de votre profil et utilisez les fonctions de signalement. TheDateCompass n’exploite aucune de ces plateformes.",
    },
    {
      question: "Existe-t-il des offres gratuites ?",
      answer:
        "L’inscription gratuite et les options payantes sont définies par chaque éditeur et peuvent changer. Nous n’indiquons pas de prix ici. Consultez le site de l’éditeur pour les conditions actuelles.",
    },
    {
      question: "Comment TheDateCompass choisit-il les sites listés ?",
      answer:
        "Nous listons des plateformes tierces proposées en France selon leur catégorie et les fonctionnalités décrites publiquement. Certains liens peuvent nous rapporter une commission, ce qui ne signifie pas qu’un site convient à tout le monde.",
    },
  ],
  breadcrumbHome: "Accueil",
  breadcrumbCountry: "France",
  about: ["Sites de rencontre en France", "Rencontres matures", "Rencontres gays"],
};

const dk: LocalHubContent = {
  slug: "dk",
  goCountry: "denmark",
  englishPath: "/denmark",
  title: "Datingsider i Danmark – sammenlign | TheDateCompass",
  description:
    "Sammenlign datingsider for voksne i Danmark: casual dating, gay dating, modne singler og nichekontakter, med danske guides til FuckFinder og Manfinder.",
  eyebrow: "Danmark · Kun for voksne",
  h1: "Datingsider i Danmark",
  h1Accent: "sammenlign, før du tilmelder dig.",
  intro: [
    "Her finder du datingplatforme for voksne med fokus på Danmark. Hvert tilbud er sorteret efter kategori, så du nemt kan sammenligne.",
    "TheDateCompass er en uafhængig sammenligningsside. Vi driver ingen af platformene. Priser, funktioner og vilkår står kun på udbyderens egen side.",
  ],
  disclosure:
    "Kun for voksne over atten. Siden indeholder affiliate-links. TheDateCompass kan modtage provision, hvis du tilmelder dig via en knap.",
  offersEyebrow: "Tilbud i Danmark",
  offersHeading: "Platforme at sammenligne",
  visitLabel: (name) => `Besøg ${name}`,
  sponsoredLabel: "Annonce",
  guideLabel: "Læs guiden",
  offers: withCopy(denmarkOffers, {
    realsexclub: {
      category: "Voksendating og socialt",
      text: "Voksendating og sociale kontakter med fokus på direkte forbindelser, beskeder og profiler.",
    },
    dirtydating: {
      category: "Casual dating for voksne",
      text: "Afslappet dating med en voksen kant: se profiler, skriv beskeder og mød nye mennesker uden pres.",
    },
    fuckfinder: {
      category: "Casual dating for voksne",
      text: "Uforpligtende kontakter og beskeder for voksne med hurtig tilmelding og enkel browsing.",
    },
    grannyhunter: {
      category: "Dating med modne singler",
      text: "For voksne, der vil møde modne, erfarne singler og tage samtalen i deres eget tempo.",
    },
    manfinder: {
      category: "Gay dating for mænd",
      text: "Mænd, der vil møde andre mænd: dating og sociale funktioner samlet ét sted.",
    },
    transdate: {
      category: "Trans og inkluderende dating",
      text: "Inkluderende dating for transkønnede forbindelser med respektfuld kommunikation og private beskeder.",
    },
    fetishpartner: {
      category: "Nicheinteresser for voksne",
      text: "Kontakter omkring særlige interesser med profiler og direkte beskeder.",
    },
  }),
  guidesHeading: "Danske guides",
  guides: [
    { href: "/dk/fuckfinder", label: "FuckFinder guide" },
    { href: "/dk/manfinder", label: "Manfinder guide" },
    { href: "/offers/realsexclub-denmark", label: "RealSexClub i Danmark (engelsk)" },
  ],
  reviewsHeading: "Anmeldelser (på engelsk)",
  reviews: englishReviews("denmark", "anmeldelse"),
  englishVersionLabel: "English version: Denmark",
  otherCountriesHeading: "Andre lande",
  safetyHeading: "Date trygt og diskret",
  safety: [
    "Kun for voksne. Tjek aldersreglerne på udbyderens side.",
    "Læs privatlivspolitik og vilkår, før du opretter en konto.",
    "Send aldrig penge eller bankoplysninger til nogen, du har mødt online.",
    "Hold de første samtaler på platformen, og mød hinanden første gang på et offentligt sted.",
  ],
  faqHeading: "Ofte stillede spørgsmål",
  faqs: [
    {
      question: "Er datingsider for voksne lovlige i Danmark?",
      answer:
        "Voksne må bruge datingplatforme i Danmark. Hver udbyder fastsætter egne vilkår, alderskontrol og regler. Tjek dem på udbyderens side, før du tilmelder dig.",
    },
    {
      question: "Er siderne sikre og diskrete?",
      answer:
        "Sikkerheds- og privatlivsværktøjer varierer fra udbyder til udbyder. Læs privatlivspolitikken, justér profilens synlighed og brug blokerings- og rapporteringsfunktioner. TheDateCompass driver ingen af platformene.",
    },
    {
      question: "Er der gratis muligheder?",
      answer:
        "Gratis tilmelding og betalte funktioner fastsættes af hver udbyder og kan ændre sig. Vi oplyser ikke priser her. Se udbyderens side for de aktuelle vilkår.",
    },
    {
      question: "Hvordan vælger TheDateCompass siderne?",
      answer:
        "Vi lister tredjepartsplatforme med fokus på Danmark efter kategori og offentligt beskrevne funktioner. Nogle links kan give os provision. Det betyder ikke, at alle sider passer til alle.",
    },
  ],
  breadcrumbHome: "Forside",
  breadcrumbCountry: "Danmark",
  about: ["Datingsider i Danmark", "Casual dating", "Gay dating"],
};

export const localCountryHubs: Record<LocalHubSlug, LocalHubContent> = { de, fr, dk };
