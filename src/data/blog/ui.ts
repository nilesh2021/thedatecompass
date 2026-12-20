import type { BlogFilterId, BlogLocale, BlogUiCopy } from "@/data/blog/types";

export const BLOG_FILTERS: { id: BlogFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "usa", label: "USA" },
  { id: "uk", label: "UK" },
  { id: "ca-au", label: "Canada & Australia" },
  { id: "de", label: "Germany & Austria (DE)" },
  { id: "fr", label: "France (FR)" },
  { id: "nordics", label: "Nordics" },
  { id: "it", label: "Italy (IT)" },
  { id: "safety", label: "Safety & Guides" },
];

export const BLOG_UI: Record<BlogLocale, BlogUiCopy> = {
  en: {
    home: "Home",
    blog: "Blog",
    lastUpdated: "Last updated",
    disclosure:
      "TheDateCompass is an independent comparison site. Some links on this page are affiliate links. If you join a listed platform, we may earn a commission at no extra cost to you. We do not operate the dating sites we mention.",
    disclosureLink: "Read the affiliate disclosure",
    offersHeading: "Listed platforms for this guide",
    offersIntro:
      "Availability depends on the provider and your location. Confirm signup terms, privacy settings, and pricing on the destination site before you create an account. Adults 18+ only.",
    tableHeading: "Quick comparison",
    tableName: "Platform",
    tableBestFor: "Best for",
    tableAvailability: "Listed countries",
    tableCta: "Visit",
    visit: "Visit site",
    prosHeading: "Pros",
    consHeading: "Cons",
    faqHeading: "FAQ",
    relatedHeading: "Keep reading",
    bottomHeading: "Ready to compare a listed platform?",
    bottomBody:
      "Open a provider page, read the current terms, and only continue if the signup flow feels clear. You can leave at any time.",
    bottomCta: "Visit a listed site",
    switcherHeading: "Choose a regional guide",
    switcherIntro:
      "Dating rules, language, and listed platforms change by country. Open the guide that matches where you live.",
    adultsOnly: "Adults 18+ only.",
  },
  de: {
    home: "Startseite",
    blog: "Blog",
    lastUpdated: "Zuletzt aktualisiert",
    disclosure:
      "TheDateCompass ist eine unabhängige Vergleichsseite. Einige Links auf dieser Seite sind Affiliate-Links. Wenn Sie sich bei einer genannten Plattform anmelden, können wir eine Provision erhalten, ohne dass Ihnen Mehrkosten entstehen. Wir betreiben die genannten Dating-Seiten nicht.",
    disclosureLink: "Affiliate-Hinweis lesen",
    offersHeading: "Gelistete Plattformen in diesem Ratgeber",
    offersIntro:
      "Die Verfügbarkeit hängt vom Anbieter und Ihrem Standort ab. Prüfen Sie Anmeldung, Datenschutz und Preise auf der Zielseite, bevor Sie ein Konto erstellen. Nur für Erwachsene ab 18.",
    tableHeading: "Schneller Vergleich",
    tableName: "Plattform",
    tableBestFor: "Geeignet für",
    tableAvailability: "Gelistete Länder",
    tableCta: "Besuchen",
    visit: "Seite öffnen",
    prosHeading: "Vorteile",
    consHeading: "Nachteile",
    faqHeading: "Häufige Fragen",
    relatedHeading: "Weiterlesen",
    bottomHeading: "Eine gelistete Plattform vergleichen?",
    bottomBody:
      "Öffnen Sie die Anbieterseite, lesen Sie die aktuellen Bedingungen und fahren Sie nur fort, wenn die Anmeldung klar wirkt. Sie können jederzeit abbrechen.",
    bottomCta: "Gelistete Seite öffnen",
    switcherHeading: "Regionalen Ratgeber wählen",
    switcherIntro:
      "Regeln, Sprache und gelistete Plattformen unterscheiden sich je nach Land.",
    adultsOnly: "Nur für Erwachsene ab 18.",
  },
  fr: {
    home: "Accueil",
    blog: "Blog",
    lastUpdated: "Dernière mise à jour",
    disclosure:
      "TheDateCompass est un site de comparaison indépendant. Certains liens de cette page sont des liens d’affiliation. Si vous vous inscrivez sur une plateforme citée, nous pouvons percevoir une commission sans coût supplémentaire pour vous. Nous n’exploitons pas les sites de rencontre mentionnés.",
    disclosureLink: "Lire la mention d’affiliation",
    offersHeading: "Plateformes listées dans ce guide",
    offersIntro:
      "La disponibilité dépend du prestataire et de votre localisation. Vérifiez l’inscription, la confidentialité et les tarifs sur le site de destination avant de créer un compte. Réservé aux adultes de 18 ans et plus.",
    tableHeading: "Comparatif rapide",
    tableName: "Plateforme",
    tableBestFor: "Idéal pour",
    tableAvailability: "Pays listés",
    tableCta: "Visiter",
    visit: "Voir le site",
    prosHeading: "Avantages",
    consHeading: "Limites",
    faqHeading: "Questions fréquentes",
    relatedHeading: "À lire aussi",
    bottomHeading: "Comparer une plateforme listée ?",
    bottomBody:
      "Ouvrez la page du prestataire, lisez les conditions en vigueur et continuez seulement si l’inscription vous paraît claire. Vous pouvez quitter à tout moment.",
    bottomCta: "Voir un site listé",
    switcherHeading: "Choisir un guide régional",
    switcherIntro:
      "Les règles, la langue et les plateformes listées changent selon le pays.",
    adultsOnly: "Réservé aux adultes de 18 ans et plus.",
  },
  it: {
    home: "Home",
    blog: "Blog",
    lastUpdated: "Ultimo aggiornamento",
    disclosure:
      "TheDateCompass è un sito di confronto indipendente. Alcuni link in questa pagina sono link di affiliazione. Se ti iscrivi a una piattaforma citata, possiamo ricevere una commissione senza costi extra per te. Non gestiamo i siti di incontri menzionati.",
    disclosureLink: "Leggi l’informativa di affiliazione",
    offersHeading: "Piattaforme elencate in questa guida",
    offersIntro:
      "La disponibilità dipende dal fornitore e dalla tua posizione. Controlla iscrizione, privacy e prezzi sul sito di destinazione prima di creare un account. Solo per adulti 18+.",
    tableHeading: "Confronto rapido",
    tableName: "Piattaforma",
    tableBestFor: "Ideale per",
    tableAvailability: "Paesi elencati",
    tableCta: "Visita",
    visit: "Apri il sito",
    prosHeading: "Pro",
    consHeading: "Contro",
    faqHeading: "Domande frequenti",
    relatedHeading: "Continua a leggere",
    bottomHeading: "Vuoi confrontare una piattaforma elencata?",
    bottomBody:
      "Apri la pagina del fornitore, leggi i termini aggiornati e continua solo se l’iscrizione ti sembra chiara. Puoi uscire in qualsiasi momento.",
    bottomCta: "Apri un sito elencato",
    switcherHeading: "Scegli una guida regionale",
    switcherIntro:
      "Regole, lingua e piattaforme elencate cambiano da paese a paese.",
    adultsOnly: "Solo per adulti 18+.",
  },
};

export const BLOG_HTML_LANG: Record<string, BlogLocale> = {
  "beste-casual-dating-seiten-deutschland-oesterreich-2027": "de",
  "meilleurs-sites-rencontre-france-2027": "fr",
  "migliori-siti-incontri-italia-2027": "it",
};
