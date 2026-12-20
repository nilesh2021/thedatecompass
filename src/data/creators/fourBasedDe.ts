import { CREATORS_LAST_UPDATED_DE } from "@/data/creators/platforms";
import type { CreatorReviewContent } from "@/data/creators/types";

/**
 * German-language 4Based review for DE/AT/CH. As in the English reviews, no
 * prices are published: creators set their own rates and they change.
 */
export const fourBasedReviewDe: CreatorReviewContent = {
  platformId: "4based",
  path: "/creators/4based-erfahrungen",
  locale: "de",
  ogLocale: "de_DE",
  title: "4Based Erfahrungen 2027: Kosten, Seriös & Alternativen (DE/AT/CH)",
  metaDescription:
    "4Based Erfahrungen 2027: So funktionieren Anmeldung, Kosten und Abrechnung. Plus Vor- und Nachteile, Seriositäts-Check und Alternativen für DE/AT/CH.",
  breadcrumbLabel: "4Based Erfahrungen",
  lastUpdated: CREATORS_LAST_UPDATED_DE,
  fallbackCountry: "germany",
  heroCta: "Zu 4Based",
  verdict: {
    headline:
      "Creator-Plattform für DE, AT und CH: kostenlose Anmeldung, Abos pro Creator.",
    summary:
      "4Based ist eine deutschsprachige Creator-Plattform mit Abos, freischaltbaren Inhalten und Direktnachrichten. Die Anmeldung ist kostenlos. Die Preise legen die Creator selbst fest; aktuelle Beträge stehen nur auf der Anbieterseite.",
    bestFor:
      "Fans in Deutschland, Österreich und der Schweiz, die eine Plattform mit deutscher Oberfläche und deutschsprachigen Creatorn suchen.",
    notIdealFor:
      "Fans, die vor allem internationale Creator verfolgen oder Live-Sitzungen in Echtzeit suchen.",
    detail: [
      "4Based funktioniert wie andere Fan-Abo-Plattformen: Creator veröffentlichen Beiträge hinter einem Monatsabo, und Fans entscheiden, wen sie unterstützen. Der Unterschied liegt in der Ausrichtung. Oberfläche, Hilfe und ein großer Teil der Creator sind deutschsprachig, was die Orientierung bei Abrechnung und Kündigung erleichtert.",
      "TheDateCompass betreibt 4Based nicht und kann eine Provision erhalten, wenn Sie sich über unsere Links anmelden. Die Wertung oben ist eine redaktionelle Einschätzung und kein Messwert. Dieser Test beschränkt sich auf Punkte, die Sie auf der Anbieterseite selbst nachprüfen können.",
    ],
  },
  specs: [
    { label: "Plattformtyp", value: "Creator-Plattform mit Fan-Abos" },
    { label: "Verfügbarkeit", value: "Deutschland, Österreich und Schweiz" },
    { label: "Konto", value: "Kostenlose Registrierung" },
    {
      label: "Kostenpflichtig",
      value: "Abos pro Creator, freischaltbare Inhalte, Nachrichten und Trinkgelder",
    },
    {
      label: "Preise",
      value: "Vom Creator festgelegt und vor dem Kauf angezeigt",
    },
    { label: "Sprache", value: "Deutsch" },
    {
      label: "Zahlung",
      value: "Zahlungsarten laut Checkout des Anbieters",
    },
    { label: "Zugriff", value: "Im Browser auf Desktop und Smartphone" },
    { label: "Mindestalter", value: "18 Jahre" },
    {
      label: "Abrechnung & Support",
      value: "Durch 4Based, nicht durch TheDateCompass",
    },
  ],
  signupIntro:
    "Die Registrierung dauert wenige Minuten und erfordert keine Zahlungsdaten. Kosten entstehen erst, wenn Sie ein Abo abschließen oder Inhalte freischalten.",
  signupSteps: [
    {
      title: "Kostenloses Konto anlegen",
      text: "Registrieren Sie sich mit einer E-Mail-Adresse und bestätigen Sie, dass Sie mindestens 18 Jahre alt sind. Für das Konto selbst fallen keine Kosten an.",
    },
    {
      title: "Creator finden",
      text: "Stöbern Sie in den Profilen. Jedes Profil zeigt, ob Sie kostenlos folgen können oder ein Abo benötigen.",
    },
    {
      title: "Abo abschließen",
      text: "Den Abopreis legt der Creator fest. Bezahlt wird über den Checkout von 4Based. Prüfen Sie Preis, Laufzeit und Verlängerung, bevor Sie bestätigen.",
    },
    {
      title: "Extras nach Wunsch",
      text: "Freischaltbare Inhalte, Nachrichten und Trinkgelder werden getrennt vom Abo berechnet und nur, wenn Sie sie auswählen.",
    },
    {
      title: "Verwalten oder kündigen",
      text: "Abos verlängern sich in der Regel, bis Sie kündigen. Beenden Sie die Verlängerung rechtzeitig vor dem nächsten Abrechnungstermin in den Kontoeinstellungen.",
    },
  ],
  billingNotes: [
    "Jedes Abo läuft einzeln. Drei Creator bedeuten drei wiederkehrende Abbuchungen. Prüfen Sie Ihre aktiven Abos regelmäßig.",
    "Wie Abbuchungen auf dem Kontoauszug erscheinen und welche Zahlungsarten es gibt, steht in der Hilfe des Anbieters.",
    "Kündigungsfristen und Erstattungen regelt der Anbieter. Bewahren Sie Zahlungsbestätigungen auf.",
    "Nutzen Sie eine E-Mail-Adresse, die Sie kontrollieren, und ein eigenes Passwort. Geben Sie Zahlungsdaten nur im Checkout des Anbieters ein, nie in einer Nachricht.",
  ],
  pros: [
    "Deutsche Oberfläche und deutschsprachiger Support",
    "Kostenlose Registrierung ohne Zahlungsdaten",
    "Viele deutschsprachige Creator",
    "Der Preis steht im Profil, bevor Sie ein Abo abschließen",
    "Abos, Nachrichten und freischaltbare Inhalte in einem Konto",
  ],
  cons: [
    "Kosten summieren sich bei mehreren Abos schnell",
    "Abos verlängern sich automatisch, wenn Sie nicht kündigen",
    "Extras werden zusätzlich zum Abo berechnet",
    "Weniger internationale Creator als bei weltweit ausgerichteten Plattformen",
    "Außerhalb von DE, AT und CH nur eingeschränkt relevant",
  ],
  alternativesIntro:
    "So schneidet 4Based im Vergleich mit den vier anderen Plattformen aus unserem Ratgeber ab. Entscheiden Sie zuerst nach Format: Beiträge, Nachrichten oder Live-Sitzungen.",
  faqs: [
    {
      question: "Ist 4Based seriös?",
      answer:
        "4Based ist eine im deutschsprachigen Raum bekannte Creator-Plattform. Prüfen Sie wie bei jedem Abodienst Impressum, AGB und Datenschutzerklärung auf der Anbieterseite und lesen Sie die Bedingungen zur Verlängerung, bevor Sie zahlen. TheDateCompass betreibt 4Based nicht und kann für einzelne Creator keine Zusagen machen.",
    },
    {
      question: "Was kostet 4Based?",
      answer:
        "Die Registrierung ist kostenlos. Einen einheitlichen Preis gibt es nicht: Jeder Creator legt den Abopreis selbst fest, und er wird im Profil angezeigt. Freischaltbare Inhalte, Nachrichten und Trinkgelder kosten extra. Wir nennen keine Beträge, weil sie sich ändern; aktuelle Preise stehen auf der Anbieterseite.",
    },
    {
      question: "Wie kündige ich ein Abo bei 4Based?",
      answer:
        "Abos verlängern sich, bis Sie die Verlängerung in den Kontoeinstellungen beenden. Der Zugang bleibt in der Regel bis zum Ende des bezahlten Zeitraums bestehen. Die genauen Schritte und Fristen stehen in der Hilfe des Anbieters.",
    },
    {
      question: "Ist 4Based in Österreich und der Schweiz verfügbar?",
      answer:
        "Ja. In unserem Vergleich ist 4Based für Deutschland, Österreich und die Schweiz gelistet. Welche Zahlungsarten in Ihrem Land angeboten werden, sehen Sie im Checkout des Anbieters.",
    },
    {
      question: "Welche Alternativen zu 4Based gibt es?",
      answer:
        "Fanvue ist weltweit verfügbar und bietet eine integrierte Creator-Suche. SextPanther setzt auf 1:1-Nachrichten gegen Guthaben, Flirtbate auf Live-Sitzungen, und MYM.fans hat seinen Schwerpunkt in Frankreich und Europa. Die Tabelle oben zeigt alle fünf im Vergleich.",
    },
  ],
  bottomCta: {
    heading: "4Based selbst ansehen",
    text: "Legen Sie ein kostenloses Konto an und prüfen Sie aktuelle Preise und Bedingungen auf der Anbieterseite. Nur ab 18 Jahren.",
    button: "Zu 4Based",
  },
};
