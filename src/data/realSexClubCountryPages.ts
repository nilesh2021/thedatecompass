import type { Metadata } from "next";

import { REAL_SEX_CLUB_TRACKING_URL } from "@/data/affiliateTracking";
import {
  getOfferVisuals,
  toAbsoluteImageUrl,
  unsplashPhoto,
} from "@/data/adultOfferImages";

export const REALSEXCLUB_SITE_URL = "https://www.thedatecompass.com";
export const REALSEXCLUB_GENERAL_PATH = "/offers/realsexclub";

const rscBaseVisuals = getOfferVisuals("realsexclub");

export const realSexClubCountryVisuals = {
  /** High-contrast dark studio portrait matching the RealSexClub reference layout. */
  heroPortrait: rscBaseVisuals.hero,
  ogImage: toAbsoluteImageUrl(
    unsplashPhoto("photo-1534528741775-53994a69daeb", {
      w: 1200,
      h: 630,
      q: 82,
    }),
    REALSEXCLUB_SITE_URL,
  ),
} as const;

export type RealSexClubFact = { label: string; value: string };
export type RealSexClubStep = { number: string; title: string; description: string };
export type RealSexClubRegion = { region: string; cities: string; summary: string };
export type RealSexClubFaq = { question: string; answer: string };

export type RealSexClubCountryPage = {
  id: string;
  path: string;
  hreflang: string;
  ogLocale: string;
  geoRegion: string;
  geoPlacename: string;
  countryCode: string;
  countryToken: string;
  goSlug: string;
  hubHref?: string;
  title: string;
  description: string;
  keywords: string[];
  areaServedCountry: string;
  areaServedCities: string[];
  aboutTopics: string[];
  ui: {
    countryBadge: string;
    homeLabel: string;
    offersLabel: string;
    breadcrumbLabel: string;
    headerCta: string;
    cardHeading: string;
    cardSubtitle: string;
    cardIntents: readonly string[];
    heroCta: string;
    heroNote: string;
    disclosurePrefix: string;
    disclosureLink: string;
    imageAlt: string;
    welcomeStatement: string;
    quickFactsLabel: string;
    quickFacts: readonly RealSexClubFact[];
    stepsEyebrow: string;
    stepsHeading: string;
    stepsIntro: string;
    steps: readonly RealSexClubStep[];
    midCta: string;
    regionsEyebrow: string;
    regionsHeading: string;
    regionsIntro: string;
    regionExplorePrefix: string;
    regions: readonly RealSexClubRegion[];
    editorialEyebrow: string;
    editorialHeading: string;
    editorialParagraphs: readonly [string, string];
    prosTitle: string;
    pros: readonly string[];
    considerationsTitle: string;
    considerations: readonly string[];
    faqEyebrow: string;
    faqHeading: string;
    faqs: readonly RealSexClubFaq[];
    finalHeading: string;
    finalBody: string;
    finalCta: string;
    stickyCta: string;
    otherMarketsLabel: string;
  };
};

export const realSexClubCountryPages: RealSexClubCountryPage[] = [
  // 1. NORWAY ($7.70 Desktop / $6.16 Mobile)
  {
    id: "norway",
    path: "/no/realsexclub",
    hreflang: "nb-NO",
    ogLocale: "nb_NO",
    geoRegion: "NO",
    geoPlacename: "Norway",
    countryCode: "NO",
    countryToken: "no",
    goSlug: "realsexclub-no",
    title: "RealSexClub Norge: Voksen Dating & Chat 18+ | TheDateCompass",
    description:
      "Utforsk RealSexClub i Norge for voksne over 18 år. Gratis registrering for uforpliktende chat og dating i Oslo, Bergen, Trondheim og Stavanger.",
    keywords: [
      "RealSexClub",
      "RealSexClub Norge",
      "voksen dating Norge",
      "sex dating Norge",
      "uforpliktende dating Norge",
      "datingsider Norge",
      "flørt og chat Norge",
      "dating Oslo",
      "dating Bergen",
      "dating Trondheim",
      "dating Stavanger",
      "voksendating 18+",
    ],
    areaServedCountry: "Norway",
    areaServedCities: ["Oslo", "Bergen", "Trondheim", "Stavanger", "Drammen", "Kristiansand"],
    aboutTopics: [
      "RealSexClub Norge",
      "Voksen dating Norge",
      "Uforpliktende dating Norge",
      "Online dating Norge 18+",
    ],
    ui: {
      countryBadge: "Norge · 18+",
      homeLabel: "Hjem",
      offersLabel: "Tilbud",
      breadcrumbLabel: "RealSexClub Norge",
      headerCta: "Logg inn / Besøk",
      cardHeading: "BLI MED NÅ",
      cardSubtitle: "For voksne over 18 år i Norge som ønsker direkte kjemi uten småprat.",
      cardIntents: [
        "Direkte voksenchat 18+",
        "Profiler i hele Norge",
        "Gratis førstegangsregistrering",
        "Fungerer på mobil og PC",
      ],
      heroCta: "REGISTRER DEG GRATIS",
      heroNote: "Gratis opprettelse · Ingen skjema på denne siden · Kun 18+",
      disclosurePrefix: "Uavhengig oversikt · Annonselenke · Kun for voksne 18+.",
      disclosureLink: "Annonseinformasjon",
      imageAlt: "Stemningsfullt portrett for RealSexClub voksen dating i Norge",
      welcomeStatement:
        "Velkommen til RealSexClub — stedet der ekte kjemi møter ufiltrert tiltrekning. For voksne i Norge som liker tydelige personligheter, direkte chat og spennende kontakter uten endeløs småprat.",
      quickFactsLabel: "Kort oversikt over RealSexClub Norge",
      quickFacts: [
        { label: "Land", value: "Norge" },
        { label: "Språk", value: "Norsk" },
        { label: "Registrering", value: "Gratis" },
        { label: "Aldersgrense", value: "18+ år" },
        { label: "Byer", value: "Oslo, Bergen, Trondheim" },
        { label: "Tilgang", value: "Mobil & PC" },
      ],
      stepsEyebrow: "Slik fungerer det",
      stepsHeading: "Kom i gang med RealSexClub i Norge",
      stepsIntro:
        "Enkel inngang for voksne over 18 år — opprett en profil hos leverandøren og utforsk plattformen i ditt eget tempo.",
      steps: [
        {
          number: "01",
          title: "Gå direkte til RealSexClub",
          description:
            "Klikk på knappen for å åpne den offisielle tjenesten på mobil eller datamaskin uten å fylle ut skjema her.",
        },
        {
          number: "02",
          title: "Lag en diskret profil",
          description:
            "Velg brukernavn, bekreft at du er over 18 år og still inn preferansene dine for region og interesser i Norge.",
        },
        {
          number: "03",
          title: "Utforsk og send meldinger",
          description:
            "Se lokale profiler, start direkte samtaler og vurder eventuelle valgfrie oppgraderinger direkte hos leverandøren.",
        },
      ],
      midCta: "Besøk RealSexClub Norge",
      regionsEyebrow: "Voksendating i Norge",
      regionsHeading: "RealSexClub i norske byer og regioner",
      regionsIntro:
        "Utforsk hvor voksne 18+ søker uforpliktende dating og chat på tvers av Østlandet, Vestlandet, Midt-Norge og Sørlandet.",
      regionExplorePrefix: "Utforsk",
      regions: [
        {
          region: "Østlandet",
          cities: "Oslo · Drammen · Fredrikstad · Lillestrøm",
          summary:
            "Knytt direkte kontakt med voksne over 18 år i Oslo-området og på Østlandet for uforpliktende chat og flørt.",
        },
        {
          region: "Vestlandet",
          cities: "Bergen · Stavanger · Sandnes · Ålesund",
          summary:
            "Utforsk lokale profiler langs vestkysten med enkel søkefunksjon direkte fra mobilen eller nettleseren.",
        },
        {
          region: "Trøndelag & Nord",
          cities: "Trondheim · Tromsø · Bodø",
          summary:
            "Finn voksne i Midt- og Nord-Norge som foretrekker tydelig kommunikasjon og diskrete samtaler.",
        },
        {
          region: "Sørlandet",
          cities: "Kristiansand · Arendal · Grimstad",
          summary:
            "Start en gratis profil og se tilgjengelige kontakter på Sørlandet uten tunge personlighetstester.",
        },
      ],
      editorialEyebrow: "Redaksjonell oversikt · Norge",
      editorialHeading: "Om RealSexClub i Norge",
      editorialParagraphs: [
        "RealSexClub er rettet mot voksne over 18 år som foretrekker direkte flørt, voksenchat og uforpliktende dating fremfor tradisjonelle forholdsapper. Plattformen fungerer i nettleseren på både mobil og PC, slik at brukere i Oslo, Bergen, Trondheim, Stavanger og resten av Norge raskt kan få oversikt.",
        "TheDateCompass driver ikke RealSexClub og samler ikke inn kontodata på denne siden. Vi viser en uavhengig innføring slik at du alltid kan sjekke gjeldende vilkår, personvern og eventuelle betalte meldingsfunksjoner direkte hos leverandøren før du bestemmer deg.",
      ],
      prosTitle: "Hva som skiller tilbudet ut",
      pros: [
        "Gratis førstegangsregistrering for voksne over 18 år i Norge.",
        "Rett-på-sak fokus på kjemi, voksenchat og uforpliktende kontakter.",
        "Ingen app-nedlasting påkrevd — fungerer direkte i mobilnettleser og på PC.",
        "Tilgjengelig på tvers av store og mindre norske byer.",
      ],
      considerationsTitle: "Viktig å sjekke hos leverandøren",
      considerations: [
        "Utvidede meldingsfunksjoner eller medlemskap kan være betalte tilleggstjenester.",
        "Les alltid brukervilkår, fornyelsesregler og personvernerklæring på RealSexClub.",
        "Bruk et diskret kallenavn og del aldri bank- eller kortopplysninger i chat.",
        "Lenkene på denne siden er annonselenker; kundestøtte håndteres av operatøren.",
      ],
      faqEyebrow: "Ofte stilte spørsmål · Norge",
      faqHeading: "Spørsmål og svar om RealSexClub Norge",
      faqs: [
        {
          question: "Hva er RealSexClub i Norge?",
          answer:
            "RealSexClub er en voksendating- og chatplattform for personer over 18 år som ønsker direkte, uforpliktende kontakter. TheDateCompass driver ikke tjenesten, men presenterer en uavhengig oversikt.",
        },
        {
          question: "Er RealSexClub gratis å registrere seg på?",
          answer:
            "Opprettelse av en grunnprofil er gratis, mens valgfrie premium- eller meldingsfunksjoner kan koste penger hos leverandøren. Sjekk alltid gjeldende priser direkte på RealSexClub.",
        },
        {
          question: "Hvilke norske byer kan bruke RealSexClub?",
          answer:
            "Voksne over 18 år i hele Norge kan besøke RealSexClub, inkludert Oslo, Bergen, Trondheim, Stavanger, Drammen og Kristiansand.",
        },
        {
          question: "Hvem passer RealSexClub best for?",
          answer:
            "Tjenesten passer best for voksne over 18 år som ønsker uformell flørt, direkte chat og uforpliktende dating fremfor langvarig matchmaking.",
        },
        {
          question: "Fungerer RealSexClub på mobil i Norge?",
          answer:
            "Ja, plattformen kan åpnes direkte i nettleseren på iOS, Android og datamaskin.",
        },
        {
          question: "Samler denne siden inn opplysningene mine?",
          answer:
            "Nei. Denne siden inneholder ingen registreringsskjemaer. Knappene sender deg direkte til RealSexClub via en annonselenke.",
        },
        {
          question: "Hvordan fungerer annonselenker på TheDateCompass?",
          answer:
            "Hvis du besøker eller registrerer deg hos RealSexClub via en knapp på denne siden, kan TheDateCompass motta provisjon uten ekstra kostnad for deg.",
        },
      ],
      finalHeading: "Klar til å utforske RealSexClub i Norge?",
      finalBody:
        "Gå direkte videre til RealSexClub for å opprette en gratis profil, lese gjeldende vilkår og se hvem som er pålogget i nærheten av deg.",
      finalCta: "Gå til RealSexClub nå",
      stickyCta: "Besøk RealSexClub Norge (18+)",
      otherMarketsLabel: "RealSexClub i andre europeiske land",
    },
  },

  // 2. DENMARK ($7.32 Desktop / $5.57 Mobile)
  {
    id: "denmark",
    path: "/dk/realsexclub",
    hreflang: "da-DK",
    ogLocale: "da_DK",
    geoRegion: "DK",
    geoPlacename: "Denmark",
    countryCode: "DK",
    countryToken: "dk",
    goSlug: "realsexclub-dk",
    hubHref: "/denmark",
    title: "RealSexClub Danmark: Voksen Dating & Chat 18+ | TheDateCompass",
    description:
      "Oplev RealSexClub i Danmark for voksne over 18 år. Gratis oprettelse til uforpligtende chat og dating i København, Aarhus, Odense og Aalborg.",
    keywords: [
      "RealSexClub",
      "RealSexClub Danmark",
      "voksen dating Danmark",
      "sex dating Danmark",
      "uforpligtende dating Danmark",
      "datingsider Danmark",
      "dating København",
      "dating Aarhus",
      "dating Odense",
      "dating Aalborg",
      "voksenchat 18+",
    ],
    areaServedCountry: "Denmark",
    areaServedCities: ["København", "Aarhus", "Odense", "Aalborg", "Esbjerg", "Roskilde"],
    aboutTopics: [
      "RealSexClub Danmark",
      "Voksen dating Danmark",
      "Uforpligtende dating Danmark",
      "Online dating Danmark 18+",
    ],
    ui: {
      countryBadge: "Danmark · 18+",
      homeLabel: "Forside",
      offersLabel: "Danmark",
      breadcrumbLabel: "RealSexClub Danmark",
      headerCta: "Log ind / Besøg",
      cardHeading: "TILMELD DIG NU",
      cardSubtitle: "For voksne over 18 år i Danmark, der ønsker direkte kemi uden omsvøb.",
      cardIntents: [
        "Direkte voksenchat 18+",
        "Profiler i hele Danmark",
        "Gratis oprettelse af profil",
        "Mobil, tablet og computer",
      ],
      heroCta: "OPRET GRATIS PROFIL",
      heroNote: "Gratis start · Ingen formular på denne side · Kun 18+",
      disclosurePrefix: "Uafhængig oversigt · Annoncelink · Kun for voksne 18+.",
      disclosureLink: "Annonceoplysninger",
      imageAlt: "Stemningsfuldt portræt for RealSexClub voksendating i Danmark",
      welcomeStatement:
        "Velkommen til RealSexClub — stedet hvor ægte kemi møder direkte tiltrækning. Skabt til voksne i Danmark, der sætter pris på modige personligheder, flirt og uforpligtende chat uden unødig smalltalk.",
      quickFactsLabel: "Kort overblik over RealSexClub Danmark",
      quickFacts: [
        { label: "Land", value: "Danmark" },
        { label: "Sprog", value: "Dansk" },
        { label: "Oprettelse", value: "Gratis" },
        { label: "Aldersgrænse", value: "18+ år" },
        { label: "Byer", value: "København, Aarhus, Odense" },
        { label: "Enheder", value: "Mobil & PC" },
      ],
      stepsEyebrow: "Sådan fungerer det",
      stepsHeading: "Kom i gang med RealSexClub i Danmark",
      stepsIntro:
        "Hurtig adgang for voksne over 18 år — fortsæt direkte til udbyderen og udforsk mulighederne i dit eget tempo.",
      steps: [
        {
          number: "01",
          title: "Åbn RealSexClub direkte",
          description:
            "Klik på knappen for at gå videre til platformen på mobil eller computer uden tilmeldingsformular her.",
        },
        {
          number: "02",
          title: "Opret en diskret profil",
          description:
            "Vælg brugernavn, bekræft 18+ og indstil dine præferencer for danske byer og kontakter.",
        },
        {
          number: "03",
          title: "Chat og skab nye kontakter",
          description:
            "Udforsk profiler i Danmark, send beskeder og gennemgå eventuelle tilkøb direkte hos udbyderen.",
        },
      ],
      midCta: "Besøg RealSexClub Danmark",
      regionsEyebrow: "Voksendating i Danmark",
      regionsHeading: "RealSexClub på tværs af danske byer",
      regionsIntro:
        "Se hvor voksne over 18 år bruger RealSexClub til uforpligtende chat og dating fra Sjælland og Fyn til Jylland.",
      regionExplorePrefix: "Udforsk",
      regions: [
        {
          region: "Hovedstaden & Sjælland",
          cities: "København · Frederiksberg · Roskilde · Helsingør",
          summary:
            "Kom i kontakt med voksne 18+ i København og på Sjælland til direkte flirt, chat og uforpligtende møder.",
        },
        {
          region: "Østjylland",
          cities: "Aarhus · Randers · Horsens · Vejle",
          summary:
            "Udforsk aktive profiler i Aarhus og Østjylland med hurtig adgang direkte fra mobilens browser.",
        },
        {
          region: "Fyn & Syddanmark",
          cities: "Odense · Esbjerg · Kolding",
          summary:
            "Find ligesindede voksne på Fyn og i Sydjylland uden tidskrævende personlighedstests.",
        },
        {
          region: "Nordjylland",
          cities: "Aalborg · Hjørring · Frederikshavn",
          summary:
            "Opret en gratis profil og se lokale danske kontakter i Nordjylland i ro og mag.",
        },
      ],
      editorialEyebrow: "Redaktionel gennemgang · Danmark",
      editorialHeading: "Om RealSexClub i Danmark",
      editorialParagraphs: [
        "RealSexClub henvender sig til voksne over 18 år i Danmark, som ønsker direkte voksenchat, flirt og uforpligtende dating fremfor klassiske parforholdssider. Siden fungerer både på smartphone og desktop, så brugere i København, Aarhus, Odense og Aalborg hurtigt kan komme i gang.",
        "TheDateCompass driver ikke RealSexClub og opbevarer ingen brugerdata. Denne oversigt er uafhængig annonceinformation — tjek altid gældende vilkår, privatlivspolitik og priser på eventuelle betalte beskedfunktioner direkte på RealSexClub.",
      ],
      prosTitle: "Fordele i fokus",
      pros: [
        "Gratis oprettelse af grundprofil for voksne over 18 år i Danmark.",
        "Klart fokus på direkte kemi, voksenchat og uforpligtende kontakter.",
        "Fungerer direkte i mobil- og desktopbrowser uden app-krav.",
        "Landsdækkende adgang i både større og mindre danske byer.",
      ],
      considerationsTitle: "Værd at tjekke inden opgradering",
      considerations: [
        "Udvidede chatfunktioner eller medlemskaber kan kræve betaling hos udbyderen.",
        "Gennemgå altid vilkår, fornyelse og privatlivsindstillinger direkte på RealSexClub.",
        "Brug et diskret brugernavn og del aldrig betalingsoplysninger i private chats.",
        "Knapperne på siden er annoncelinks; kontosupport leveres af udbyderen.",
      ],
      faqEyebrow: "Ofte stillede spørgsmål · Danmark",
      faqHeading: "Spørgsmål og svar om RealSexClub Danmark",
      faqs: [
        {
          question: "Hvad er RealSexClub i Danmark?",
          answer:
            "RealSexClub er en voksen dating- og chatplatform for personer over 18 år, der søger direkte og uforpligtende kontakter. TheDateCompass er en uafhængig guide og driver ikke tjenesten.",
        },
        {
          question: "Er det gratis at oprette en profil på RealSexClub?",
          answer:
            "Selve oprettelsen er gratis, så du kan se platformen an. Eventuelle premiumfunktioner eller beskedpakker kan koste penge — tjek altid priser direkte på RealSexClub.",
        },
        {
          question: "Hvor i Danmark kan man bruge RealSexClub?",
          answer:
            "Voksne over 18 år i hele Danmark kan besøge RealSexClub, herunder København, Aarhus, Odense, Aalborg, Esbjerg og Roskilde.",
        },
        {
          question: "Hvilken type dating er RealSexClub målrettet?",
          answer:
            "Platformen er rettet mod voksne 18+, der søger flirt, direkte chat og uforpligtende voksendating.",
        },
        {
          question: "Virker RealSexClub på mobilen?",
          answer:
            "Ja, siden kan bruges direkte i browseren på iOS, Android, tablet og computer.",
        },
        {
          question: "Indsamler denne side mine tilmeldingsdata?",
          answer:
            "Nej. Der findes ingen formularer på denne side. Alle knapper sender dig direkte videre til RealSexClub.",
        },
        {
          question: "Er links på denne side annoncelinks?",
          answer:
            "Ja. TheDateCompass kan modtage kommission, hvis du besøger eller tilmelder dig RealSexClub via linket — uden ekstra omkostning for dig.",
        },
      ],
      finalHeading: "Klar til at prøve RealSexClub i Danmark?",
      finalBody:
        "Fortsæt direkte til RealSexClub for at oprette en gratis profil, læse aktuelle vilkår og udforske voksne kontakter i nærheden.",
      finalCta: "Gå til RealSexClub nu",
      stickyCta: "Besøg RealSexClub Danmark (18+)",
      otherMarketsLabel: "RealSexClub i andre europæiske lande",
    },
  },

  // 3. SWITZERLAND ($6.93 Desktop / $5.25 Mobile)
  {
    id: "switzerland",
    path: "/ch/realsexclub",
    hreflang: "de-CH",
    ogLocale: "de_CH",
    geoRegion: "CH",
    geoPlacename: "Switzerland",
    countryCode: "CH",
    countryToken: "ch",
    goSlug: "realsexclub-ch",
    title: "RealSexClub Schweiz: Casual Dating & Chat 18+ | TheDateCompass",
    description:
      "Entdecke RealSexClub in der Schweiz für Erwachsene ab 18 Jahren. Kostenlose Anmeldung für direkten Chat und Dating in Zürich, Basel, Bern und Luzern.",
    keywords: [
      "RealSexClub",
      "RealSexClub Schweiz",
      "Casual Dating Schweiz",
      "Sex Dating Schweiz",
      "Erwachsenen Dating Schweiz",
      "Erotik Chat Schweiz",
      "Dating Zürich",
      "Dating Basel",
      "Dating Bern",
      "Dating Luzern",
      "Dating St. Gallen",
    ],
    areaServedCountry: "Switzerland",
    areaServedCities: ["Zürich", "Basel", "Bern", "Luzern", "St. Gallen", "Winterthur"],
    aboutTopics: [
      "RealSexClub Schweiz",
      "Casual Dating Schweiz",
      "Erwachsenen Dating Schweiz 18+",
      "Direkter Chat Schweiz",
    ],
    ui: {
      countryBadge: "Schweiz · 18+",
      homeLabel: "Start",
      offersLabel: "Angebote",
      breadcrumbLabel: "RealSexClub Schweiz",
      headerCta: "Login / Besuchen",
      cardHeading: "JETZT ANMELDEN",
      cardSubtitle: "Für Erwachsene ab 18 Jahren in der Schweiz, die direkte Chemie suchen.",
      cardIntents: [
        "Direkter Erwachsenen-Chat 18+",
        "Profile in der ganzen Schweiz",
        "Kostenlose Erstanmeldung",
        "Mobil, Tablet & Desktop",
      ],
      heroCta: "KOSTENLOS REGISTRIEREN",
      heroNote: "Kostenloser Einstieg · Kein Formular hier · Nur 18+",
      disclosurePrefix: "Unabhängige Übersicht · Anzeige / Affiliate-Link · Nur 18+.",
      disclosureLink: "Hinweise zur Werbung",
      imageAlt: "Stimmungsvolles Porträt für RealSexClub Casual Dating in der Schweiz",
      welcomeStatement:
        "Willkommen bei RealSexClub — wo echte Chemie auf direkte Anziehung trifft. Für Erwachsene in der Schweiz, die klare Kommunikation, prickelnde Gespräche und unverbindliche Kontakte ohne langen Smalltalk schätzen.",
      quickFactsLabel: "Kurzüberblick zu RealSexClub Schweiz",
      quickFacts: [
        { label: "Land", value: "Schweiz" },
        { label: "Sprache", value: "Deutsch (CH)" },
        { label: "Anmeldung", value: "Kostenlos" },
        { label: "Alter", value: "Ab 18 Jahren" },
        { label: "Regionen", value: "Zürich, Basel, Bern, Luzern" },
        { label: "Geräte", value: "Mobil & Desktop" },
      ],
      stepsEyebrow: "Ablauf",
      stepsHeading: "So startest du bei RealSexClub in der Schweiz",
      stepsIntro:
        "Unkomplizierter Einstieg für Erwachsene ab 18 Jahren — wechsle direkt zur Anbieterseite und prüfe Funktionen und Konditionen selbst.",
      steps: [
        {
          number: "01",
          title: "Anbieterseite direkt öffnen",
          description:
            "Klicke auf den Button, um RealSexClub sofort im Smartphone- oder Desktop-Browser aufzurufen.",
        },
        {
          number: "02",
          title: "Diskretes Profil erstellen",
          description:
            "Wähle einen neutralen Benutzernamen, bestätige dein Alter (18+) und lege deine Region in der Schweiz fest.",
        },
        {
          number: "03",
          title: "Stöbern und chatten",
          description:
            "Entdecke Profile in deiner Nähe und prüfe vor kostenpflichtigen Optionen stets die aktuellen Bedingungen.",
        },
      ],
      midCta: "RealSexClub Schweiz besuchen",
      regionsEyebrow: "Casual Dating Schweiz",
      regionsHeading: "RealSexClub in Schweizer Städten & Regionen",
      regionsIntro:
        "Entdecke, wie Erwachsene ab 18 Jahren RealSexClub für direkte Chats und unverbindliche Kontakte von Zürich bis Bern nutzen.",
      regionExplorePrefix: "Entdecken:",
      regions: [
        {
          region: "Grossraum Zürich",
          cities: "Zürich · Winterthur · Zug · Baden",
          summary:
            "Direkte Kontakte und entspannte Chats für Erwachsene ab 18 Jahren im Raum Zürich und Umgebung.",
        },
        {
          region: "Nordwestschweiz",
          cities: "Basel · Aarau · Liestal · Olten",
          summary:
            "Unkompliziertes Kennenlernen in Basel und der Nordwestschweiz ohne endlose Fragebögen.",
        },
        {
          region: "Mittelland & Bern",
          cities: "Bern · Thun · Biel · Solothurn",
          summary:
            "Starte kostenlos am Handy oder Desktop und entdecke passende Profile im Raum Bern.",
        },
        {
          region: "Zentral- & Ostschweiz",
          cities: "Luzern · St. Gallen · Chur · Schaffhausen",
          summary:
            "Diskrete Erwachsenen-Chats und lockere Kontakte in der Zentral- und Ostschweiz.",
        },
      ],
      editorialEyebrow: "Redaktionelle Einordnung · Schweiz",
      editorialHeading: "Über RealSexClub in der Schweiz",
      editorialParagraphs: [
        "RealSexClub richtet sich an Erwachsene ab 18 Jahren in der Schweiz, die direkte Gespräche, Flirts und unverbindliches Casual Dating suchen. Durch den direkten Browserzugang auf Smartphone und Desktop lässt sich die Plattform in Zürich, Basel, Bern, Luzern und St. Gallen schnell ausprobieren.",
        "TheDateCompass betreibt RealSexClub nicht und erhebt auf dieser Seite keine Registrierungsdaten. Dieser Überblick dient der Orientierung — prüfe aktuelle Preise, mögliche kostenpflichtige Chatfunktionen sowie die Datenschutzerklärung immer direkt auf der Anbieterseite.",
      ],
      prosTitle: "Stärken im Überblick",
      pros: [
        "Kostenlose Registrierung für den ersten Einblick ab 18 Jahren in der Schweiz.",
        "Klarer Fokus auf direkte Anziehung, Flirt und unverbindlichen Chat.",
        "Direkt im Mobil- und Desktop-Browser nutzbar ohne App-Zwang.",
        "Landesweite Ausrichtung auf Schweizer Städte und Regionen.",
      ],
      considerationsTitle: "Worauf du vorab achten solltest",
      considerations: [
        "Erweiterte Nachrichten- oder Premiumfunktionen können beim Anbieter kostenpflichtig sein.",
        "Lies AGB, Laufzeiten und Datenschutzhinweise direkt bei RealSexClub.",
        "Verwende ein diskretes Pseudonym und teile keine Finanzdaten im Chat.",
        "Alle Buttons sind Affiliate-Links; Konto und Support liegen beim Anbieter.",
      ],
      faqEyebrow: "Häufige Fragen · Schweiz",
      faqHeading: "Fragen & Antworten zu RealSexClub Schweiz",
      faqs: [
        {
          question: "Was ist RealSexClub in der Schweiz?",
          answer:
            "RealSexClub ist eine Online-Plattform für Erwachsene ab 18 Jahren mit Fokus auf direkten Chat und unverbindliches Casual Dating. TheDateCompass ist eine unabhängige Übersichtsseite und nicht der Betreiber.",
        },
        {
          question: "Ist die Anmeldung bei RealSexClub kostenlos?",
          answer:
            "Die Erstanmeldung ist kostenlos. Optionale Premium- oder Nachrichtenfunktionen können kostenpflichtig sein — prüfe die aktuellen Konditionen direkt auf der Anbieterseite.",
        },
        {
          question: "In welchen Schweizer Regionen ist RealSexClub erreichbar?",
          answer:
            "Erwachsene ab 18 Jahren in der gesamten Schweiz können RealSexClub aufrufen, darunter Zürich, Basel, Bern, Luzern, St. Gallen und Winterthur.",
        },
        {
          question: "Für wen eignet sich RealSexClub besonders?",
          answer:
            "Für Erwachsene ab 18 Jahren, die unkomplizierte Flirts, direkte Chats und lockere Kontakte statt klassischer Partnervermittlung suchen.",
        },
        {
          question: "Funktioniert RealSexClub auf dem Smartphone?",
          answer:
            "Ja, die Plattform lässt sich direkt über mobile Browser (iOS und Android) sowie am Desktop nutzen.",
        },
        {
          question: "Speichert diese Seite meine Anmeldedaten?",
          answer:
            "Nein. Auf dieser Seite gibt es kein Formular. Jeder Button leitet dich direkt zur Anbieterseite weiter.",
        },
        {
          question: "Handelt es sich um Affiliate-Links?",
          answer:
            "Ja. Wenn du RealSexClub über unsere Links besuchst, kann TheDateCompass eine Provision erhalten — ohne Mehrkosten für dich.",
        },
      ],
      finalHeading: "Bereit, RealSexClub in der Schweiz zu testen?",
      finalBody:
        "Wechsle direkt zu RealSexClub, um kostenlos ein Profil anzulegen, aktuelle Bedingungen zu prüfen und Kontakte ab 18 Jahren zu entdecken.",
      finalCta: "Jetzt zu RealSexClub",
      stickyCta: "RealSexClub Schweiz besuchen (18+)",
      otherMarketsLabel: "RealSexClub in weiteren europäischen Ländern",
    },
  },

  // 4. GERMANY ($6.48 Desktop / $3.85 Mobile)
  {
    id: "germany",
    path: "/de/realsexclub",
    hreflang: "de-DE",
    ogLocale: "de_DE",
    geoRegion: "DE",
    geoPlacename: "Germany",
    countryCode: "DE",
    countryToken: "de",
    goSlug: "realsexclub-de",
    hubHref: "/germany",
    title: "RealSexClub Deutschland: Casual Dating 18+ | TheDateCompass",
    description:
      "Entdecke RealSexClub in Deutschland für Erwachsene ab 18 Jahren. Kostenlose Anmeldung für direkten Chat und Dating in Berlin, München, Hamburg und Köln.",
    keywords: [
      "RealSexClub",
      "RealSexClub Deutschland",
      "RealSexClub Erfahrungen",
      "Casual Dating Deutschland",
      "Sex Dating Deutschland",
      "Erwachsenen Dating Deutschland",
      "Erotik Chat Deutschland",
      "Dating Berlin",
      "Dating München",
      "Dating Hamburg",
      "Dating Köln",
      "Dating Frankfurt",
    ],
    areaServedCountry: "Germany",
    areaServedCities: ["Berlin", "München", "Hamburg", "Köln", "Frankfurt am Main", "Stuttgart"],
    aboutTopics: [
      "RealSexClub Deutschland",
      "Casual Dating Deutschland",
      "Erwachsenen Dating Deutschland 18+",
      "Online Flirt & Chat Deutschland",
    ],
    ui: {
      countryBadge: "Deutschland · 18+",
      homeLabel: "Start",
      offersLabel: "Deutschland",
      breadcrumbLabel: "RealSexClub Deutschland",
      headerCta: "Login / Besuchen",
      cardHeading: "JETZT ANMELDEN",
      cardSubtitle: "Für Erwachsene ab 18 Jahren in Deutschland, die direkte Chemie ohne Umwege suchen.",
      cardIntents: [
        "Direkter Erwachsenen-Chat 18+",
        "Profile in ganz Deutschland",
        "Kostenlose Registrierung",
        "Sofort auf Handy & Desktop",
      ],
      heroCta: "KOSTENLOS REGISTRIEREN",
      heroNote: "Kostenloser Einstieg · Kein Formular hier · Nur 18+",
      disclosurePrefix: "Unabhängige Übersicht · Anzeige / Affiliate-Link · Nur 18+.",
      disclosureLink: "Hinweise zur Werbung",
      imageAlt: "Stimmungsvolles Porträt für RealSexClub Casual Dating in Deutschland",
      welcomeStatement:
        "Willkommen bei RealSexClub — wo echte Chemie auf direkte Anziehung trifft. Für Erwachsene in Deutschland, die offene Persönlichkeiten, prickelnde Chats und unverbindliche Kontakte ohne langen Smalltalk bevorzugen.",
      quickFactsLabel: "Kurzüberblick zu RealSexClub Deutschland",
      quickFacts: [
        { label: "Land", value: "Deutschland" },
        { label: "Sprache", value: "Deutsch" },
        { label: "Anmeldung", value: "Kostenlos" },
        { label: "Alter", value: "Ab 18 Jahren" },
        { label: "Metropolen", value: "Berlin, München, Hamburg, Köln" },
        { label: "Geräte", value: "Mobil & Desktop" },
      ],
      stepsEyebrow: "Ablauf",
      stepsHeading: "So startest du bei RealSexClub in Deutschland",
      stepsIntro:
        "Direkter Zugang ohne Umwege — rufe RealSexClub direkt beim Anbieter auf und verschaffe dir selbst einen Eindruck.",
      steps: [
        {
          number: "01",
          title: "RealSexClub direkt öffnen",
          description:
            "Über den Button gelangst du unmittelbar auf die Anbieterseite — ohne Formulareingaben auf dieser Übersichtsseite.",
        },
        {
          number: "02",
          title: "Diskretes Profil anlegen",
          description:
            "Wähle einen neutralen Nicknamen, bestätige dein Alter (18+) und gib deine bevorzugte deutsche Region an.",
        },
        {
          number: "03",
          title: "Kontakte entdecken & chatten",
          description:
            "Stöbere durch Profile, starte direkte Gespräche und prüfe optionale Zusatzfunktionen direkt beim Betreiber.",
        },
      ],
      midCta: "RealSexClub Deutschland besuchen",
      regionsEyebrow: "Casual Dating Deutschland",
      regionsHeading: "RealSexClub nach deutschen Regionen & Städten",
      regionsIntro:
        "Von Berlin und Hamburg bis Köln, Frankfurt und München — entdecke Casual Dating für Erwachsene ab 18 Jahren in ganz Deutschland.",
      regionExplorePrefix: "Entdecken:",
      regions: [
        {
          region: "Berlin & Nordost",
          cities: "Berlin · Potsdam · Leipzig · Dresden",
          summary:
            "Direkte Chats und spontane Kontakte für Erwachsene ab 18 Jahren in der Hauptstadtregion und im Osten.",
        },
        {
          region: "Norddeutschland",
          cities: "Hamburg · Bremen · Hannover · Kiel",
          summary:
            "Unverbindliches Kennenlernen und direkter Flirt-Chat im Norden direkt über Smartphone oder Desktop.",
        },
        {
          region: "NRW & Rhein-Main",
          cities: "Köln · Düsseldorf · Dortmund · Frankfurt",
          summary:
            "Aktive Metropolregionen für unkomplizierte Gespräche und lockere Kontakte ab 18 Jahren.",
        },
        {
          region: "Süddeutschland",
          cities: "München · Stuttgart · Nürnberg · Augsburg",
          summary:
            "Starte kostenlos in Bayern und Baden-Württemberg ohne langwierige Persönlichkeitstests.",
        },
      ],
      editorialEyebrow: "Redaktionelle Einordnung · Deutschland",
      editorialHeading: "Über RealSexClub in Deutschland",
      editorialParagraphs: [
        "RealSexClub positioniert sich für Erwachsene ab 18 Jahren in Deutschland, die direkte Chats, offene Flirts und unverbindliches Casual Dating suchen. Die Plattform ist mobil wie am Desktop direkt im Browser erreichbar und deckt große Städte wie Berlin, München, Hamburg, Köln und Frankfurt ebenso ab wie kleinere Orte.",
        "TheDateCompass ist nicht der Betreiber von RealSexClub und speichert keine Kontodaten. Prüfe vor der Nutzung bezahlter Funktionen stets die aktuellen Preise, Vertragslaufzeiten sowie Hinweise zu moderierten Profilen und Datenschutz direkt auf der Website von RealSexClub.",
      ],
      prosTitle: "Was für RealSexClub spricht",
      pros: [
        "Kostenlose Erstanmeldung für Erwachsene ab 18 Jahren in Deutschland.",
        "Klare Ausrichtung auf direkte Anziehung und unverbindliche Chats.",
        "Ohne App-Installation direkt im Handy- und Desktop-Browser nutzbar.",
        "Deutschlandweite Abdeckung aller großen Metropolregionen.",
      ],
      considerationsTitle: "Wichtige Hinweise vorab",
      considerations: [
        "Bestimmte Nachrichten- oder Premiumfunktionen können beim Betreiber kostenpflichtig sein.",
        "AGB, Kündigungsfristen und Datenschutzbestimmungen direkt bei RealSexClub prüfen.",
        "Neutralen Benutzernamen wählen und im Chat keine Zahlungsdaten teilen.",
        "Anzeige: Weiterleitungen sind Affiliate-Links ohne Zusatzkosten für dich.",
      ],
      faqEyebrow: "Häufige Fragen · Deutschland",
      faqHeading: "Fragen & Antworten zu RealSexClub Deutschland",
      faqs: [
        {
          question: "Was ist RealSexClub in Deutschland?",
          answer:
            "RealSexClub ist eine Online-Plattform für Erwachsene ab 18 Jahren mit Schwerpunkt auf direktem Chat und unverbindlichem Casual Dating. TheDateCompass betreibt die Plattform nicht.",
        },
        {
          question: "Ist die Anmeldung bei RealSexClub kostenlos?",
          answer:
            "Die Registrierung ist kostenlos. Für erweiterte Chat- oder Premiumfunktionen können beim Betreiber Kosten anfallen — aktuelle Preise stehen direkt auf RealSexClub.",
        },
        {
          question: "In welchen deutschen Städten kann man RealSexClub nutzen?",
          answer:
            "Erwachsene ab 18 Jahren in ganz Deutschland können RealSexClub nutzen, darunter Berlin, München, Hamburg, Köln, Frankfurt, Stuttgart und Düsseldorf.",
        },
        {
          question: "Für wen ist RealSexClub gedacht?",
          answer:
            "Für Erwachsene ab 18 Jahren, die lockere Kontakte, direkte Flirts und unkomplizierte Chats bevorzugen.",
        },
        {
          question: "Läuft RealSexClub auf dem Handy?",
          answer:
            "Ja, die Plattform funktioniert direkt im mobilen Browser auf iOS und Android sowie am PC.",
        },
        {
          question: "Erfasst diese Seite meine Registrierungsdaten?",
          answer:
            "Nein. Diese Seite enthält keinerlei Formulare. Alle Buttons führen direkt weiter zu RealSexClub.",
        },
        {
          question: "Wie finanziert sich diese Übersicht?",
          answer:
            "Die ausgehenden Buttons sind Affiliate-Links. Bei einem Besuch oder einer Anmeldung über unseren Link kann TheDateCompass eine Provision erhalten.",
        },
      ],
      finalHeading: "Bereit für RealSexClub in Deutschland?",
      finalBody:
        "Öffne RealSexClub direkt beim Anbieter, erstelle kostenlos dein Profil und prüfe alle aktuellen Funktionen selbst.",
      finalCta: "Jetzt zu RealSexClub",
      stickyCta: "RealSexClub Deutschland besuchen (18+)",
      otherMarketsLabel: "RealSexClub in weiteren europäischen Ländern",
    },
  },

  // 5. FINLAND ($5.32 Desktop / $4.62 Mobile)
  {
    id: "finland",
    path: "/fi/realsexclub",
    hreflang: "fi-FI",
    ogLocale: "fi_FI",
    geoRegion: "FI",
    geoPlacename: "Finland",
    countryCode: "FI",
    countryToken: "fi",
    goSlug: "realsexclub-fi",
    title: "RealSexClub Suomi: Aikuisten Deitti & Chat 18+ | TheDateCompass",
    description:
      "Tutustu RealSexClub-palveluun Suomessa yli 18-vuotiaille. Ilmainen rekisteröityminen suoraan chattiin ja deittailuun Helsingissä, Tampereella ja Turussa.",
    keywords: [
      "RealSexClub",
      "RealSexClub Suomi",
      "aikuisten deitti Suomi",
      "seksitreffit Suomi",
      "rento deittailu Suomi",
      "deittisivustot Suomi",
      "deitti Helsinki",
      "deitti Tampere",
      "deitti Turku",
      "deitti Oulu",
      "aikuisten chat 18+",
    ],
    areaServedCountry: "Finland",
    areaServedCities: ["Helsinki", "Espoo", "Tampere", "Turku", "Oulu", "Vantaa"],
    aboutTopics: [
      "RealSexClub Suomi",
      "Aikuisten deitti Suomi",
      "Rento deittailu Suomi 18+",
      "Suora chat Suomi",
    ],
    ui: {
      countryBadge: "Suomi · 18+",
      homeLabel: "Etusivu",
      offersLabel: "Tarjoukset",
      breadcrumbLabel: "RealSexClub Suomi",
      headerCta: "Kirjaudu / Siirry",
      cardHeading: "LIITY NYT",
      cardSubtitle: "Yli 18-vuotiaille aikuisille Suomessa, jotka arvostavat suoraa kemiaa.",
      cardIntents: [
        "Suora aikuisten chat 18+",
        "Profiileja koko Suomessa",
        "Ilmainen perusrekisteröityminen",
        "Toimii puhelimella ja tietokoneella",
      ],
      heroCta: "REKISTERÖIDY ILMAISEKSI",
      heroNote: "Ilmainen aloitus · Ei lomaketta tällä sivulla · Vain 18+",
      disclosurePrefix: "Itsenäinen esittely · Kumppanilinkki · Vain yli 18-vuotiaille.",
      disclosureLink: "Mainostiedot",
      imageAlt: "Tunnelmallinen muotokuva RealSexClub aikuisten deittailuun Suomessa",
      welcomeStatement:
        "Tervetuloa RealSexClubiin — paikkaan, jossa aito kemia kohtaa mutkattoman vetovoiman. Yli 18-vuotiaille aikuisille Suomessa, jotka nauttivat rohkeista persoonista ja suorasta chatista ilman turhaa pikkupuhetta.",
      quickFactsLabel: "Pikafaktat: RealSexClub Suomi",
      quickFacts: [
        { label: "Maa", value: "Suomi" },
        { label: "Kieli", value: "Suomi" },
        { label: "Rekisteröityminen", value: "Ilmainen" },
        { label: "Ikäraja", value: "18+ vuotta" },
        { label: "Kaupungit", value: "Helsinki, Tampere, Turku" },
        { label: "Laitteet", value: "Mobiili & PC" },
      ],
      stepsEyebrow: "Näin se toimii",
      stepsHeading: "Aloita RealSexClubin käyttö Suomessa",
      stepsIntro:
        "Helppo ja nopea tapa tutustua palveluun suoraan palveluntarjoajan sivustolla ilman välikäsiä.",
      steps: [
        {
          number: "01",
          title: "Siirry suoraan RealSexClubiin",
          description:
            "Klikkaa painiketta avataksesi virallisen palvelun puhelimen tai tietokoneen selaimessa.",
        },
        {
          number: "02",
          title: "Luo huomaamaton profiili",
          description:
            "Valitse nimimerkki, vahvista 18+ ikäraja ja määritä oma alueesi Suomessa.",
        },
        {
          number: "03",
          title: "Selaa ja aloita keskustelu",
          description:
            "Tutustu profiileihin, lähetä viestejä ja tarkista mahdolliset maksulliset lisäominaisuudet suoraan palvelusta.",
        },
      ],
      midCta: "Siirry RealSexClub Suomeen",
      regionsEyebrow: "Aikuisten deitti Suomessa",
      regionsHeading: "RealSexClub Suomen kaupungeissa ja alueilla",
      regionsIntro:
        "Katso, missä yli 18-vuotiaat suomalaiset hakevat rentoa chattia ja suoria kontakteja pääkaupunkiseudulta Pohjois-Suomeen.",
      regionExplorePrefix: "Tutustu:",
      regions: [
        {
          region: "Pääkaupunkiseutu",
          cities: "Helsinki · Espoo · Vantaa",
          summary:
            "Tutustu yli 18-vuotiaisiin aikuisiin Helsingissä ja pääkaupunkiseudulla suoran chatin ja flirttailun merkeissä.",
        },
        {
          region: "Pirkanmaa & Keski-Suomi",
          cities: "Tampere · Jyväskylä · Lahti",
          summary:
            "Selaa paikallisia profiileja Tampereella ja lähialueilla nopeasti suoraan mobiiliselaimesta.",
        },
        {
          region: "Varsinais-Suomi & Länsi",
          cities: "Turku · Pori · Vaasa",
          summary:
            "Löydä rentoa seuraa ja suoria keskusteluja länsirannikolla ilman pitkiä kyselylomakkeita.",
        },
        {
          region: "Pohjois- & Itä-Suomi",
          cities: "Oulu · Kuopio · Joensuu",
          summary:
            "Luo ilmainen profiili ja tutki kontakteja Oulussa, Kuopiossa ja muualla Suomessa.",
        },
      ],
      editorialEyebrow: "Toimituksellinen esittely · Suomi",
      editorialHeading: "Tietoa RealSexClubista Suomessa",
      editorialParagraphs: [
        "RealSexClub on suunnattu yli 18-vuotiaille aikuisille Suomessa, jotka etsivät mutkatonta aikuisten chattia, flirttailua ja rentoa deittailua. Palvelu toimii suoraan selaimessa sekä puhelimella että tietokoneella aina Helsingistä ja Espoosta Tampereelle, Turkuun ja Ouluun.",
        "TheDateCompass ei ylläpidä RealSexClubia eikä kerää käyttäjätietoja tällä sivulla. Ennen mahdollisten maksullisten viestipakettien tai jäsenyyksien valintaa suosittelemme aina tarkistamaan ajantasaiset ehdot, hinnat ja tietosuojakäytännöt suoraan palveluntarjoajan sivustolta.",
      ],
      prosTitle: "Keskeiset edut",
      pros: [
        "Ilmainen alkuperäinen rekisteröityminen yli 18-vuotiaille Suomessa.",
        "Suoraviivainen painotus kemiaan, chattiin ja rentoihin kontakteihin.",
        "Käytettävissä selaimessa mobiilissa ja tietokoneella ilman erillistä sovellusta.",
        "Kattavuus Suomen suurimmissa kaupungeissa ja alueilla.",
      ],
      considerationsTitle: "Mitä tarkistaa ennen jatkamista",
      considerations: [
        "Laajemmat viesti- tai premium-ominaisuudet voivat olla maksullisia palveluntarjoajalla.",
        "Lue käyttöehdot, peruutuskäytännöt ja tietosuojaseloste suoraan RealSexClubissa.",
        "Käytä huomaamatonta nimimerkkiä äläkä jaa maksutietoja chatissa.",
        "Sivun painikkeet ovat kumppanilinkkejä; asiakastuki kuuluu palveluntarjoajalle.",
      ],
      faqEyebrow: "Usein kysytyt kysymykset · Suomi",
      faqHeading: "Kysymyksiä RealSexClub Suomesta",
      faqs: [
        {
          question: "Mikä on RealSexClub Suomessa?",
          answer:
            "RealSexClub on yli 18-vuotiaille tarkoitettu aikuisten deitti- ja chat-alusta, joka keskittyy suoriin ja rentoihin kontakteihin. TheDateCompass on riippumaton esittelysivu eikä operoi palvelua.",
        },
        {
          question: "Onko RealSexClubiin rekisteröityminen ilmaista?",
          answer:
            "Perustilin luominen on ilmaista. Valinnaiset premium- tai viestiominaisuudet voivat olla maksullisia — tarkista aina ajantasaiset hinnat suoraan RealSexClubin sivustolta.",
        },
        {
          question: "Missä Suomen kaupungeissa RealSexClub toimii?",
          answer:
            "Yli 18-vuotiaat aikuiset koko Suomessa voivat käyttää palvelua, mukaan lukien Helsinki, Espoo, Tampere, Turku, Oulu ja Vantaa.",
        },
        {
          question: "Kenelle RealSexClub sopii parhaiten?",
          answer:
            "Aikuisille (18+), jotka etsivät suoraa aikuisten chattia, flirttailua ja rentoa tutustumista ilman raskaita persoonallisuustestejä.",
        },
        {
          question: "Toimiiko RealSexClub puhelimella?",
          answer:
            "Kyllä, palvelua voi käyttää suoraan iOS-, Android- ja tietokoneselaimilla.",
        },
        {
          question: "Kerääkö tämä sivu rekisteröitymistietojani?",
          answer:
            "Ei. Tällä sivulla ei ole lomakkeita. Painikkeet ohjaavat suoraan RealSexClubiin.",
        },
        {
          question: "Ovatko tämän sivun linkit kumppanilinkkejä?",
          answer:
            "Kyllä. TheDateCompass voi saada palkkion, jos siirryt palveluun linkkimme kautta, ilman lisäkuluja sinulle.",
        },
      ],
      finalHeading: "Valmis kokeilemaan RealSexClubia Suomessa?",
      finalBody:
        "Siirry suoraan RealSexClubiin luodaksesi ilmaisen profiilin, tarkistaaksesi ajantasaiset ehdot ja tutustuaksesi yli 18-vuotiaisiin käyttäjiin.",
      finalCta: "Siirry RealSexClubiin nyt",
      stickyCta: "Avaa RealSexClub Suomi (18+)",
      otherMarketsLabel: "RealSexClub muissa Euroopan maissa",
    },
  },

  // 6. SWEDEN ($4.24 Desktop / $3.85 Mobile)
  {
    id: "sweden",
    path: "/se/realsexclub",
    hreflang: "sv-SE",
    ogLocale: "sv_SE",
    geoRegion: "SE",
    geoPlacename: "Sweden",
    countryCode: "SE",
    countryToken: "se",
    goSlug: "realsexclub-se",
    title: "RealSexClub Sverige: Vuxendejting & Chat 18+ | TheDateCompass",
    description:
      "Upptäck RealSexClub i Sverige för vuxna över 18 år. Gratis registrering för direkt chatt och dejting i Stockholm, Göteborg, Malmö och Uppsala.",
    keywords: [
      "RealSexClub",
      "RealSexClub Sverige",
      "vuxendejting Sverige",
      "sexdejting Sverige",
      "casual dejting Sverige",
      "dejtingsidor Sverige",
      "dejting Stockholm",
      "dejting Göteborg",
      "dejting Malmö",
      "dejting Uppsala",
      "vuxenchatt 18+",
    ],
    areaServedCountry: "Sweden",
    areaServedCities: ["Stockholm", "Göteborg", "Malmö", "Uppsala", "Västerås", "Linköping"],
    aboutTopics: [
      "RealSexClub Sverige",
      "Vuxendejting Sverige",
      "Casual dejting Sverige 18+",
      "Direkt chatt Sverige",
    ],
    ui: {
      countryBadge: "Sverige · 18+",
      homeLabel: "Hem",
      offersLabel: "Erbjudanden",
      breadcrumbLabel: "RealSexClub Sverige",
      headerCta: "Logga in / Besök",
      cardHeading: "GÅ MED NU",
      cardSubtitle: "För vuxna över 18 år i Sverige som föredrar äkta kemi och rak kommunikation.",
      cardIntents: [
        "Direkt vuxenchatt 18+",
        "Profiler i hela Sverige",
        "Gratis grundregistrering",
        "Mobil, surfplatta & dator",
      ],
      heroCta: "REGISTRERA DIG GRATIS",
      heroNote: "Gratis start · Inga formulär här · Endast 18+",
      disclosurePrefix: "Oberoende översikt · Annonslänk · Endast för vuxna 18+.",
      disclosureLink: "Annonsinformation",
      imageAlt: "Stämningsfullt porträtt för RealSexClub vuxendejting i Sverige",
      welcomeStatement:
        "Välkommen till RealSexClub — där äkta kemi möter rak attraktion. För vuxna i Sverige som uppskattar djärva personligheter, spontan flirt och spännande chatt utan utdraget kallprat.",
      quickFactsLabel: "Snabbfakta om RealSexClub Sverige",
      quickFacts: [
        { label: "Land", value: "Sverige" },
        { label: "Språk", value: "Svenska" },
        { label: "Registrering", value: "Gratis" },
        { label: "Åldersgräns", value: "18+ år" },
        { label: "Städer", value: "Stockholm, Göteborg, Malmö" },
        { label: "Enheter", value: "Mobil & Dator" },
      ],
      stepsEyebrow: "Så fungerar det",
      stepsHeading: "Kom igång med RealSexClub i Sverige",
      stepsIntro:
        "Enkel väg in för vuxna över 18 år — gå direkt till tjänsten och utforska i din egen takt.",
      steps: [
        {
          number: "01",
          title: "Öppna RealSexClub direkt",
          description:
            "Klicka på knappen för att komma vidare direkt till RealSexClub i mobil- eller datorwebbläsaren.",
        },
        {
          number: "02",
          title: "Skapa en diskret profil",
          description:
            "Välj användarnamn, bekräfta att du är över 18 år och ange vilken svensk stad eller region du vill utforska.",
        },
        {
          number: "03",
          title: "Utforska och börja chatta",
          description:
            "Bläddra bland profiler, skicka meddelanden och granska eventuella betalalternativ direkt hos leverantören.",
        },
      ],
      midCta: "Besök RealSexClub Sverige",
      regionsEyebrow: "Vuxendejting i Sverige",
      regionsHeading: "RealSexClub i svenska städer och regioner",
      regionsIntro:
        "Se var vuxna över 18 år i Sverige söker avslappnad chatt och direkt dejting — från Stockholm och Uppsala till Göteborg och Malmö.",
      regionExplorePrefix: "Utforska",
      regions: [
        {
          region: "Stockholm & Mälardalen",
          cities: "Stockholm · Uppsala · Västerås · Solna",
          summary:
            "Kom i kontakt med vuxna 18+ i Stockholmsområdet och Mälardalen för direkt flirt och vuxenchatt.",
        },
        {
          region: "Västsverige",
          cities: "Göteborg · Borås · Halmstad",
          summary:
            "Utforska lokala profiler i Göteborg och på västkusten direkt från mobilen utan tunga appar.",
        },
        {
          region: "Skåne & Södra Sverige",
          cities: "Malmö · Lund · Helsingborg",
          summary:
            "Hitta spontana samtal och avslappnad dejting i södra Sverige utan långa frågeformulär.",
        },
        {
          region: "Övriga Sverige",
          cities: "Linköping · Örebro · Norrköping · Umeå",
          summary:
            "Starta gratis och utforska tillgängliga kontakter över hela landet i din egen takt.",
        },
      ],
      editorialEyebrow: "Redaktionell översikt · Sverige",
      editorialHeading: "Om RealSexClub i Sverige",
      editorialParagraphs: [
        "RealSexClub vänder sig till vuxna över 18 år i Sverige som vill ha rak vuxenchatt, flirt och avslappnad dejting utan långvariga matchningstester. Plattformen fungerar i webbläsaren på både mobil och dator för användare i Stockholm, Göteborg, Malmö, Uppsala och resten av landet.",
        "TheDateCompass driver inte RealSexClub och lagrar inga användarkonton. Granska alltid aktuella användarvillkor, priser för eventuella betalda chattfunktioner samt integritetspolicy direkt på RealSexClubs egen webbplats.",
      ],
      prosTitle: "Det här lyfts fram",
      pros: [
        "Kostnadsfri första registrering för vuxna över 18 år i Sverige.",
        "Tydligt fokus på direkt kemi, flirt och avslappnade kontakter.",
        "Fungerar direkt i mobilens och datorns webbläsare utan krav på app.",
        "Rikstäckande räckvidd från storstäder till mindre orter.",
      ],
      considerationsTitle: "Bra att kontrollera före köp",
      considerations: [
        "Utökade meddelandefunktioner eller medlemskap kan vara avgiftsbelagda hos leverantören.",
        "Läs alltid villkor, bindningstider och integritetspolicy direkt på RealSexClub.",
        "Välj ett diskret smeknamn och dela aldrig kort- eller bankuppgifter i chatt.",
        "Knapparna är annonslänkar; support och kontohantering sköts av operatören.",
      ],
      faqEyebrow: "Vanliga frågor · Sverige",
      faqHeading: "Frågor och svar om RealSexClub Sverige",
      faqs: [
        {
          question: "Vad är RealSexClub i Sverige?",
          answer:
            "RealSexClub är en vuxendejting- och chattplattform för personer över 18 år som söker raka, avslappnade kontakter. TheDateCompass är en oberoende guide och driver inte tjänsten.",
        },
        {
          question: "Är det gratis att registrera sig på RealSexClub?",
          answer:
            "Ja, att skapa ett grundkonto är gratis. Valfria premiumfunktioner kan kosta pengar hos leverantören — kontrollera alltid aktuella priser på RealSexClub.",
        },
        {
          question: "Vilka svenska städer täcks?",
          answer:
            "Vuxna över 18 år i hela Sverige kan besöka RealSexClub, bland annat Stockholm, Göteborg, Malmö, Uppsala, Västerås och Linköping.",
        },
        {
          question: "Vem passar RealSexClub bäst för?",
          answer:
            "Vuxna 18+ som söker avslappnad vuxendejting, flirt och direkt chatt snarare än traditionell matchmaking.",
        },
        {
          question: "Fungerar RealSexClub på mobilen?",
          answer:
            "Ja, tjänsten öppnas direkt i webbläsaren på iOS, Android och dator.",
        },
        {
          question: "Samlar den här sidan in mina uppgifter?",
          answer:
            "Nej. Den här sidan har inga formulär. Alla knappar skickar dig direkt vidare till RealSexClub.",
        },
        {
          question: "Innehåller sidan annonslänkar?",
          answer:
            "Ja. TheDateCompass kan få ersättning om du besöker eller registrerar dig via vår länk, utan extra kostnad för dig.",
        },
      ],
      finalHeading: "Redo att utforska RealSexClub i Sverige?",
      finalBody:
        "Fortsätt direkt till RealSexClub för att skapa en gratis profil, granska aktuella villkor och se vuxna kontakter nära dig.",
      finalCta: "Gå till RealSexClub nu",
      stickyCta: "Besök RealSexClub Sverige (18+)",
      otherMarketsLabel: "RealSexClub i andra europeiska länder",
    },
  },

  // 7. NETHERLANDS ($3.92 Desktop / $3.85 Mobile)
  {
    id: "netherlands",
    path: "/nl/realsexclub",
    hreflang: "nl-NL",
    ogLocale: "nl_NL",
    geoRegion: "NL",
    geoPlacename: "Netherlands",
    countryCode: "NL",
    countryToken: "nl",
    goSlug: "realsexclub-nl",
    title: "RealSexClub Nederland: Casual Dating & Chat 18+ | TheDateCompass",
    description:
      "Ontdek RealSexClub in Nederland voor volwassenen van 18+. Gratis aanmelden voor directe chat en casual dating in Amsterdam, Rotterdam en Utrecht.",
    keywords: [
      "RealSexClub",
      "RealSexClub Nederland",
      "casual dating Nederland",
      "sex dating Nederland",
      "adult dating Nederland",
      "datingsites Nederland",
      "dating Amsterdam",
      "dating Rotterdam",
      "dating Utrecht",
      "dating Eindhoven",
      "flirt chat 18+",
    ],
    areaServedCountry: "Netherlands",
    areaServedCities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen"],
    aboutTopics: [
      "RealSexClub Nederland",
      "Casual dating Nederland",
      "Adult dating Nederland 18+",
      "Directe chat Nederland",
    ],
    ui: {
      countryBadge: "Nederland · 18+",
      homeLabel: "Home",
      offersLabel: "Aanbod",
      breadcrumbLabel: "RealSexClub Nederland",
      headerCta: "Inloggen / Bezoek",
      cardHeading: "MELD JE NU AAN",
      cardSubtitle: "Voor volwassenen van 18+ in Nederland die directe chemie zoeken zonder omwegen.",
      cardIntents: [
        "Directe 18+ adult chat",
        "Profielen in heel Nederland",
        "Gratis eerste registratie",
        "Mobiel, tablet & desktop",
      ],
      heroCta: "GRATIS AANMELDEN",
      heroNote: "Gratis starten · Geen formulier op deze pagina · Alleen 18+",
      disclosurePrefix: "Onafhankelijk overzicht · Affiliate-link · Alleen 18+.",
      disclosureLink: "Affiliate-informatie",
      imageAlt: "Sfeervol portret voor RealSexClub casual dating in Nederland",
      welcomeStatement:
        "Welkom bij RealSexClub — waar echte chemie en directe aantrekkingskracht samenkomen. Voor volwassenen in Nederland die houden van duidelijke persoonlijkheden, spannende chats en vrijblijvend contact zonder eindeloze smalltalk.",
      quickFactsLabel: "Kort overzicht RealSexClub Nederland",
      quickFacts: [
        { label: "Land", value: "Nederland" },
        { label: "Taal", value: "Nederlands" },
        { label: "Aanmelden", value: "Gratis" },
        { label: "Leeftijd", value: "18+ jaar" },
        { label: "Steden", value: "Amsterdam, Rotterdam, Utrecht" },
        { label: "Apparaten", value: "Mobiel & Desktop" },
      ],
      stepsEyebrow: "Hoe het werkt",
      stepsHeading: "Aan de slag met RealSexClub in Nederland",
      stepsIntro:
        "Snel en direct starten voor volwassenen van 18+ — ga rechtstreeks naar de aanbieder en bekijk de mogelijkheden zelf.",
      steps: [
        {
          number: "01",
          title: "Open RealSexClub direct",
          description:
            "Klik op de knop om direct naar het platform te gaan op je telefoon of desktop, zonder formulier op deze pagina.",
        },
        {
          number: "02",
          title: "Maak een discreet profiel",
          description:
            "Kies een gebruikersnaam, bevestig dat je 18+ bent en stel je voorkeuren voor regio's in Nederland in.",
        },
        {
          number: "03",
          title: "Ontdek profielen & chat",
          description:
            "Bekijk lokale profielen, stuur berichten en controleer eventuele betaalde opties direct bij de aanbieder.",
        },
      ],
      midCta: "Bezoek RealSexClub Nederland",
      regionsEyebrow: "Casual Dating Nederland",
      regionsHeading: "RealSexClub in Nederlandse steden & regio's",
      regionsIntro:
        "Ontdek waar volwassenen van 18+ RealSexClub gebruiken voor directe chats en vrijblijvende contacten van de Randstad tot het noorden en zuiden.",
      regionExplorePrefix: "Ontdek",
      regions: [
        {
          region: "Randstad Noord",
          cities: "Amsterdam · Haarlem · Utrecht · Almere",
          summary:
            "Maak direct contact met volwassenen van 18+ in Amsterdam en Utrecht voor flirt, chat en casual dating.",
        },
        {
          region: "Randstad Zuid",
          cities: "Rotterdam · Den Haag · Delft · Leiden",
          summary:
            "Verken actieve profielen in Zuid-Holland zonder lange persoonlijkheidstests, rechtstreeks vanaf je mobiel.",
        },
        {
          region: "Zuid-Nederland",
          cities: "Eindhoven · Tilburg · Breda · Maastricht",
          summary:
            "Ontmoet open-minded volwassenen in Brabant en Limburg voor ontspannen en directe gesprekken.",
        },
        {
          region: "Noord- & Oost-Nederland",
          cities: "Groningen · Arnhem · Nijmegen · Enschede",
          summary:
            "Meld je gratis aan en ontdek lokale contacten door heel Nederland op je eigen tempo.",
        },
      ],
      editorialEyebrow: "Redactioneel overzicht · Nederland",
      editorialHeading: "Over RealSexClub in Nederland",
      editorialParagraphs: [
        "RealSexClub richt zich op volwassenen van 18 jaar en ouder in Nederland die op zoek zijn naar directe adult chat, flirten en casual dating. Het platform werkt direct via de mobiele en desktopbrowser, met landelijke dekking in onder meer Amsterdam, Rotterdam, Den Haag, Utrecht, Eindhoven en Groningen.",
        "TheDateCompass is geen eigenaar van RealSexClub en verzamelt geen accountgegevens. Controleer voor het gebruik van eventuele betaalde chatfuncties of credits altijd de actuele voorwaarden, tarieven en het privacybeleid op de website van RealSexClub zelf.",
      ],
      prosTitle: "Belangrijkste pluspunten",
      pros: [
        "Gratis eerste registratie voor volwassenen van 18+ in Nederland.",
        "Duidelijke focus op directe aantrekkingskracht en vrijblijvende chats.",
        "Geen app-download nodig — werkt soepel op mobiel en desktop.",
        "Actief inzetbaar in grote Nederlandse steden en regionale gemeenten.",
      ],
      considerationsTitle: "Goed om vooraf te checken",
      considerations: [
        "Uitgebreide chat- of premiumopties kunnen bij de aanbieder kosten met zich meebrengen.",
        "Lees de voorwaarden, verlenging en privacyregels altijd direct bij RealSexClub.",
        "Kies een discrete gebruikersnaam en deel nooit betaalgegevens in een chat.",
        "Uitgaande knoppen zijn affiliate-links; accountbeheer en support verlopen via de aanbieder.",
      ],
      faqEyebrow: "Veelgestelde vragen · Nederland",
      faqHeading: "Vragen & antwoorden over RealSexClub Nederland",
      faqs: [
        {
          question: "Wat is RealSexClub in Nederland?",
          answer:
            "RealSexClub is een 18+ online dating- en chatplatform voor volwassenen die op zoek zijn naar directe, vrijblijvende contacten. TheDateCompass is een onafhankelijke gids en beheert de site niet.",
        },
        {
          question: "Is aanmelden bij RealSexClub gratis?",
          answer:
            "Een basisprofiel aanmaken is gratis. Optionele premium- of berichtfuncties kunnen betaald zijn — bekijk altijd de actuele tarieven rechtstreeks op RealSexClub.",
        },
        {
          question: "In welke Nederlandse steden werkt RealSexClub?",
          answer:
            "Volwassenen van 18+ in heel Nederland kunnen RealSexClub bezoeken, waaronder Amsterdam, Rotterdam, Den Haag, Utrecht, Eindhoven en Groningen.",
        },
        {
          question: "Voor wie is RealSexClub het meest geschikt?",
          answer:
            "Voor volwassenen van 18+ die ontspannen casual dating, directe flirt en spannende chats verkiezen boven traditionele relatiesites.",
        },
        {
          question: "Werkt RealSexClub goed op mobiel?",
          answer:
            "Ja, je opent RealSexClub direct in de browser op iOS, Android, tablet of desktop.",
        },
        {
          question: "Verzamelt deze pagina mijn registratiegegevens?",
          answer:
            "Nee. Deze pagina bevat geen formulieren. Elke knop stuurt je direct door naar RealSexClub.",
        },
        {
          question: "Zijn de links op deze pagina affiliate-links?",
          answer:
            "Ja. TheDateCompass kan een commissie ontvangen wanneer je via onze link doorklikt of je aanmeldt, zonder extra kosten voor jou.",
        },
      ],
      finalHeading: "Klaar om RealSexClub in Nederland te ontdekken?",
      finalBody:
        "Ga rechtstreeks verder naar RealSexClub om gratis een profiel aan te maken, de voorwaarden te bekijken en contacten van 18+ bij jou in de buurt te verkennen.",
      finalCta: "Ga nu naar RealSexClub",
      stickyCta: "Bezoek RealSexClub Nederland (18+)",
      otherMarketsLabel: "RealSexClub in andere Europese landen",
    },
  },

  // 8. AUSTRIA ($3.08 Desktop / $4.62 Mobile — tied #4 on Mobile!)
  {
    id: "austria",
    path: "/at/realsexclub",
    hreflang: "de-AT",
    ogLocale: "de_AT",
    geoRegion: "AT",
    geoPlacename: "Austria",
    countryCode: "AT",
    countryToken: "at",
    goSlug: "realsexclub-at",
    title: "RealSexClub Österreich: Casual Dating 18+ | TheDateCompass",
    description:
      "Entdecke RealSexClub in Österreich für Erwachsene ab 18 Jahren. Kostenlose Anmeldung für direkten Chat und Dating in Wien, Graz, Linz und Salzburg.",
    keywords: [
      "RealSexClub",
      "RealSexClub Österreich",
      "Casual Dating Österreich",
      "Sex Dating Österreich",
      "Erwachsenen Dating Österreich",
      "Erotik Chat Österreich",
      "Dating Wien",
      "Dating Graz",
      "Dating Linz",
      "Dating Salzburg",
      "Dating Innsbruck",
    ],
    areaServedCountry: "Austria",
    areaServedCities: ["Wien", "Graz", "Linz", "Salzburg", "Innsbruck", "Klagenfurt"],
    aboutTopics: [
      "RealSexClub Österreich",
      "Casual Dating Österreich",
      "Erwachsenen Dating Österreich 18+",
      "Direkter Chat Österreich",
    ],
    ui: {
      countryBadge: "Österreich · 18+",
      homeLabel: "Start",
      offersLabel: "Angebote",
      breadcrumbLabel: "RealSexClub Österreich",
      headerCta: "Login / Besuchen",
      cardHeading: "JETZT ANMELDEN",
      cardSubtitle: "Für Erwachsene ab 18 Jahren in Österreich — mobil optimiert für direkte Chemie.",
      cardIntents: [
        "Direkter Erwachsenen-Chat 18+",
        "Profile in ganz Österreich",
        "Kostenlose Registrierung",
        "Perfekt für Smartphone & PC",
      ],
      heroCta: "KOSTENLOS REGISTRIEREN",
      heroNote: "Kostenloser Einstieg · Kein Formular hier · Nur 18+",
      disclosurePrefix: "Unabhängige Übersicht · Anzeige / Affiliate-Link · Nur 18+.",
      disclosureLink: "Hinweise zur Werbung",
      imageAlt: "Stimmungsvolles Porträt für RealSexClub Casual Dating in Österreich",
      welcomeStatement:
        "Willkommen bei RealSexClub — wo echte Chemie auf direkte Anziehung trifft. Für Erwachsene in Österreich, die offene Persönlichkeiten, spontane Chats und unverbindliche Kontakte ohne langen Smalltalk schätzen.",
      quickFactsLabel: "Kurzüberblick zu RealSexClub Österreich",
      quickFacts: [
        { label: "Land", value: "Österreich" },
        { label: "Sprache", value: "Deutsch (AT)" },
        { label: "Anmeldung", value: "Kostenlos" },
        { label: "Alter", value: "Ab 18 Jahren" },
        { label: "Städte", value: "Wien, Graz, Linz, Salzburg" },
        { label: "Geräte", value: "Mobil & Desktop" },
      ],
      stepsEyebrow: "Ablauf",
      stepsHeading: "So startest du bei RealSexClub in Österreich",
      stepsIntro:
        "Schneller Einstieg am Handy oder Desktop — wechsle direkt zur Anbieterseite und entdecke alle Funktionen selbst.",
      steps: [
        {
          number: "01",
          title: "RealSexClub direkt aufrufen",
          description:
            "Mit einem Klick öffnest du RealSexClub sofort im Browser — ganz ohne Formular auf dieser Infoseite.",
        },
        {
          number: "02",
          title: "Diskretes Profil anlegen",
          description:
            "Wähle einen neutralen Benutzernamen, bestätige dein Alter (18+) und wähle deine Region in Österreich.",
        },
        {
          number: "03",
          title: "Stöbern und chatten",
          description:
            "Entdecke Profile in Wien, Graz, Linz oder Salzburg und prüfe optionale Zusatzfunktionen direkt beim Anbieter.",
        },
      ],
      midCta: "RealSexClub Österreich besuchen",
      regionsEyebrow: "Casual Dating Österreich",
      regionsHeading: "RealSexClub in österreichischen Städten & Bundesländern",
      regionsIntro:
        "Von Wien und Niederösterreich bis Graz, Linz, Salzburg und Innsbruck — unverbindliche Chats ab 18 Jahren in ganz Österreich.",
      regionExplorePrefix: "Entdecken:",
      regions: [
        {
          region: "Wien & Ostösterreich",
          cities: "Wien · St. Pölten · Eisenstadt · Wiener Neustadt",
          summary:
            "Direkte Erwachsenen-Chats und spontane Flirts im Großraum Wien und Ostösterreich.",
        },
        {
          region: "Steiermark & Kärnten",
          cities: "Graz · Klagenfurt · Villach · Leoben",
          summary:
            "Unkompliziertes Kennenlernen im Süden Österreichs direkt über das Smartphone oder den PC.",
        },
        {
          region: "Oberösterreich & Salzburg",
          cities: "Linz · Salzburg · Wels · Steyr",
          summary:
            "Starte kostenlos im Zentralraum und in Salzburg ohne zeitraubende Matching-Tests.",
        },
        {
          region: "Westösterreich",
          cities: "Innsbruck · Bregenz · Dornbirn · Feldkirch",
          summary:
            "Diskrete Gespräche und lockere Kontakte ab 18 Jahren in Tirol und Vorarlberg.",
        },
      ],
      editorialEyebrow: "Redaktionelle Einordnung · Österreich",
      editorialHeading: "Über RealSexClub in Österreich",
      editorialParagraphs: [
        "RealSexClub spricht Erwachsene ab 18 Jahren in Österreich an, die direkten Chat, offene Flirts und unverbindliches Casual Dating suchen. Durch die mobilfreundliche Browser-Oberfläche lässt sich die Plattform bequem unterwegs oder zu Hause in Wien, Graz, Linz, Salzburg und Innsbruck nutzen.",
        "TheDateCompass betreibt RealSexClub nicht und speichert keine Nutzerkonten. Lies vor etwaigen kostenpflichtigen Chat- oder Premiumoptionen immer die aktuellen Geschäftsbedingungen, Preise und Datenschutzhinweise direkt auf RealSexClub.",
      ],
      prosTitle: "Vorteile auf einen Blick",
      pros: [
        "Kostenlose Erstanmeldung für Erwachsene ab 18 Jahren in Österreich.",
        "Optimiert für direkte, unverbindliche Chats ohne langes Ausfüllen.",
        "Ohne App-Download direkt im mobilen Browser (iOS/Android) und am PC nutzbar.",
        "Österreichweite Reichweite in allen Bundesländern.",
      ],
      considerationsTitle: "Vorab beim Anbieter prüfen",
      considerations: [
        "Erweiterte Nachrichten- oder Premiumfunktionen können kostenpflichtig sein.",
        "AGB, Laufzeiten und Datenschutzerklärung stets direkt bei RealSexClub nachlesen.",
        "Diskreten Benutzernamen wählen und im Chat niemals Bankdaten weitergeben.",
        "Anzeige: Ausgehende Buttons sind Affiliate-Links ohne Mehrkosten für dich.",
      ],
      faqEyebrow: "Häufige Fragen · Österreich",
      faqHeading: "Fragen & Antworten zu RealSexClub Österreich",
      faqs: [
        {
          question: "Was ist RealSexClub in Österreich?",
          answer:
            "RealSexClub ist eine Online-Dating- und Chat-Plattform für Erwachsene ab 18 Jahren mit Fokus auf unverbindliche, direkte Kontakte. TheDateCompass ist eine unabhängige Übersichtsseite.",
        },
        {
          question: "Ist die Registrierung bei RealSexClub kostenlos?",
          answer:
            "Die Erstanmeldung ist kostenlos. Optionale Premium- oder Chatfunktionen können beim Anbieter kostenpflichtig sein — aktuelle Tarife findest du direkt auf RealSexClub.",
        },
        {
          question: "Wo in Österreich kann man RealSexClub nutzen?",
          answer:
            "Erwachsene ab 18 Jahren in ganz Österreich können RealSexClub aufrufen, darunter Wien, Graz, Linz, Salzburg, Innsbruck und Klagenfurt.",
        },
        {
          question: "Für wen eignet sich RealSexClub in Österreich?",
          answer:
            "Für Erwachsene ab 18 Jahren, die direkte Chats, Flirts und unverbindliches Casual Dating suchen.",
        },
        {
          question: "Funktioniert RealSexClub auf dem Smartphone?",
          answer:
            "Ja, die Plattform ist direkt über mobile Browser auf iOS und Android sowie am Desktop erreichbar.",
        },
        {
          question: "Werden auf dieser Seite Anmeldedaten gesammelt?",
          answer:
            "Nein. Diese Seite enthält kein Formular. Jeder Klick auf einen Button leitet dich direkt zu RealSexClub weiter.",
        },
        {
          question: "Sind die Buttons Affiliate-Links?",
          answer:
            "Ja. Wenn du RealSexClub über unsere Links besuchst, kann TheDateCompass eine Provision erhalten — ohne Zusatzkosten für dich.",
        },
      ],
      finalHeading: "Bereit für RealSexClub in Österreich?",
      finalBody:
        "Wechsle jetzt direkt zu RealSexClub, lege kostenlos ein Profil an und prüfe aktuelle Funktionen für Erwachsene ab 18 Jahren.",
      finalCta: "Jetzt zu RealSexClub",
      stickyCta: "RealSexClub Österreich besuchen (18+)",
      otherMarketsLabel: "RealSexClub in weiteren europäischen Ländern",
    },
  },
];

const byId = new Map(realSexClubCountryPages.map((p) => [p.id, p]));

export function getRealSexClubCountryPage(id: string): RealSexClubCountryPage {
  const page = byId.get(id);
  if (!page) {
    throw new Error(`Unknown RealSexClub country page: ${id}`);
  }
  return page;
}

/** Per-country RealSexClub go-slug destination map for resolveGoDestination.ts. */
export const realSexClubCountryDestinations: Record<string, string> =
  Object.fromEntries(
    realSexClubCountryPages.map((p) => [p.goSlug, REAL_SEX_CLUB_TRACKING_URL]),
  );

/** Mutual hreflang map connecting all 8 native RealSexClub pages + English hub. */
const REALSEXCLUB_HREFLANG_MAP: Record<string, string> = {
  ...Object.fromEntries(
    realSexClubCountryPages.map((p) => [
      p.hreflang,
      `${REALSEXCLUB_SITE_URL}${p.path}`,
    ]),
  ),
  en: `${REALSEXCLUB_SITE_URL}${REALSEXCLUB_GENERAL_PATH}`,
  "x-default": `${REALSEXCLUB_SITE_URL}${REALSEXCLUB_GENERAL_PATH}`,
};

export function realSexClubCountryMetadata(
  page: RealSexClubCountryPage,
): Metadata {
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- lazy load; pageSeo imports this file
  const { getBrandSeo } = require("@/lib/pageSeo") as typeof import("@/lib/pageSeo");
  const seo = getBrandSeo(page.path);
  const metaTitle = seo?.title ?? page.title;
  const metaDescription = seo?.description ?? page.description;

  const canonicalUrl = `${REALSEXCLUB_SITE_URL}${page.path}`;

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDescription,
    keywords: page.keywords,
    category: "Online Dating",
    alternates: {
      canonical: canonicalUrl,
      languages: REALSEXCLUB_HREFLANG_MAP,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "TheDateCompass",
      locale: page.ogLocale,
      type: "website",
      images: [
        {
          url: realSexClubCountryVisuals.ogImage,
          width: 1200,
          height: 630,
          alt: page.ui.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [realSexClubCountryVisuals.ogImage],
    },
    other: {
      "geo.region": page.geoRegion,
      "geo.placename": page.geoPlacename,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
