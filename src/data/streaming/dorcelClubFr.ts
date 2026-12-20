import {
  STREAMING_LAST_UPDATED_FR,
  type StreamingReviewContent,
} from "@/data/streaming/platforms";

/**
 * French-language Dorcel Club review for FR/BE/CH. As in the English
 * reviews, no prices are published: rates and offers change, so the page
 * explains the billing model and points to the provider site.
 */
export const dorcelClubReviewFr: StreamingReviewContent = {
  platformId: "dorcelclub",
  path: "/streaming/dorcel-club-avis",
  locale: "fr",
  ogLocale: "fr_FR",
  title:
    "Dorcel Club Avis 2027 : Prix, Abonnement, Fiabilité et Alternatives (FR/BE/CH)",
  metaDescription:
    "Dorcel Club avis 2027 : prix, formules d'abonnement, facturation, résiliation et fiabilité. Avantages, inconvénients et alternatives en FR, BE et CH.",
  breadcrumbLabel: "Dorcel Club Avis",
  lastUpdated: STREAMING_LAST_UPDATED_FR,
  fallbackCountry: "france",
  heroCta: "Voir Dorcel Club",
  verdict: {
    headline:
      "Le service de streaming d'un studio français historique, en français.",
    summary:
      "Dorcel Club est le service de streaming par abonnement d'un studio français installé de longue date. L'interface est en français, l'abonnement donne accès au catalogue du studio et le service fonctionne sur mobile et sur ordinateur. Les tarifs évoluent : vérifiez-les sur le site du fournisseur.",
    bestFor:
      "Le public francophone majeur en France, en Belgique et en Suisse qui cherche une plateforme en français avec des productions européennes.",
    notIdealFor:
      "Les personnes qui veulent le catalogue le plus vaste possible, toutes chaînes confondues, ou un service gratuit.",
    detail: [
      "Dorcel Club fonctionne comme un service de vidéo à la demande classique. Vous payez un abonnement reconductible et vous accédez au catalogue en ligne, sans achat à l'unité pour les contenus inclus. La différence avec les plateformes multi-chaînes tient à l'origine du catalogue : il s'agit des productions d'un seul studio, avec une ligne éditoriale homogène et une interface pensée pour le public francophone.",
      "TheDateCompass n'exploite pas Dorcel Club et peut percevoir une commission si vous vous abonnez via nos liens. La note ci-dessus est un avis éditorial, pas une mesure. Cet avis se limite à des points que vous pouvez vérifier vous-même sur le site du fournisseur.",
    ],
  },
  specs: [
    { label: "Type de plateforme", value: "Service de vidéo à la demande par abonnement" },
    {
      label: "Disponibilité",
      value: "Monde entier ; surtout France, Belgique, Suisse et Allemagne",
    },
    { label: "Langue", value: "Interface disponible en français" },
    { label: "Abonnement", value: "Payant ; une formule donne accès au catalogue du studio" },
    {
      label: "Durées proposées",
      value: "Formule mensuelle ou durée plus longue payée d'avance, selon l'offre affichée",
    },
    {
      label: "Prix",
      value: "Affiché lors du paiement ; une offre de lancement se renouvelle au tarif normal",
    },
    { label: "Catalogue", value: "Films et séries produits par le studio" },
    { label: "Appareils", value: "Mobile et ordinateur, dans un navigateur" },
    { label: "Âge minimum", value: "18 ans" },
    {
      label: "Facturation et assistance",
      value: "Assurées par Dorcel Club et son prestataire de paiement, pas par TheDateCompass",
    },
  ],
  signupIntro:
    "Dorcel Club propose un abonnement unique, décliné en plusieurs durées. Le choix important est celui de la durée d'engagement : elle fixe à la fois le prix et la date de renouvellement.",
  signupSteps: [
    {
      title: "Consultez les formules",
      text: "Le site du fournisseur affiche les formules proposées dans votre pays, avec le prix de chaque durée et les éventuelles offres de lancement.",
    },
    {
      title: "Choisissez une durée",
      text: "La formule mensuelle coûte plus cher au mois mais reste la plus simple à arrêter. Une durée plus longue se paie d'avance et réduit en général le coût mensuel.",
    },
    {
      title: "Lisez les conditions de renouvellement",
      text: "La page de paiement indique le prix du jour, la date de renouvellement et le tarif appliqué ensuite. Une période d'essai ou une offre de lancement se transforme normalement en abonnement au tarif normal si vous ne résiliez pas avant.",
    },
    {
      title: "Créez votre compte et payez",
      text: "Indiquez une adresse e-mail et un moyen de paiement, puis confirmez que vous avez 18 ans ou plus. L'accès est ouvert dès que le paiement est accepté.",
    },
    {
      title: "Gérez ou résiliez",
      text: "Désactivez le renouvellement dans les paramètres de votre compte, ou via la page d'assistance à la facturation indiquée sur votre reçu, avant la prochaine échéance.",
    },
  ],
  billingNotes: [
    "L'abonnement se renouvelle automatiquement pour la même durée tant que vous ne résiliez pas. Notez la date d'échéance au moment de la souscription.",
    "Le libellé qui figure sur votre relevé bancaire peut être différent du nom de la plateforme. La page d'aide du fournisseur consacrée à la facturation précise le libellé utilisé.",
    "La résiliation empêche le prochain prélèvement ; elle ne donne en principe pas droit au remboursement de la période en cours. Lisez les conditions de remboursement avant de choisir une longue durée.",
    "La devise et les moyens de paiement proposés dépendent de votre pays et sont indiqués lors du paiement.",
    "Utilisez une adresse e-mail que vous contrôlez et un mot de passe unique, et ne saisissez vos coordonnées bancaires que sur la page de paiement du fournisseur.",
  ],
  pros: [
    "Interface en français",
    "Catalogue cohérent, produit par un studio français établi",
    "Une seule formule pour tout le catalogue du studio",
    "Fonctionne sur mobile et sur ordinateur",
    "Prix et conditions de renouvellement affichés avant le paiement",
  ],
  cons: [
    "Pas d'offre gratuite : l'accès passe par un abonnement payant",
    "Renouvellement automatique tant que vous ne résiliez pas",
    "Les offres de lancement se renouvellent en général à un tarif plus élevé",
    "Catalogue limité aux productions d'un seul studio",
    "Certains contenus peuvent être vendus séparément de l'abonnement",
  ],
  alternativesIntro:
    "Dorcel Club face aux trois autres plateformes de notre guide du streaming. AdultTime et PlayboyTV sont accessibles dans le monde entier, en anglais ; BellesaPlus n'est pas proposé en France, en Belgique ni en Suisse.",
  faqs: [
    {
      question: "Dorcel Club est-il fiable ?",
      answer:
        "Dorcel Club est le service d'abonnement d'un studio français établi de longue date, avec des conditions générales, une politique de confidentialité et une assistance à la facturation publiques. Les vérifications utiles restent les vôtres : lisez les conditions de renouvellement avant de payer et contrôlez le prix sur la page de paiement. TheDateCompass n'exploite pas Dorcel Club.",
    },
    {
      question: "Quel est le prix de l'abonnement Dorcel Club ?",
      answer:
        "Le prix dépend de la durée choisie et des offres en cours au moment de la souscription. Nous ne publions pas de montants, car ils changent : consultez les tarifs à jour sur le site du fournisseur. Les durées longues reviennent en général moins cher au mois, mais se paient d'avance.",
    },
    {
      question: "Comment résilier un abonnement Dorcel Club ?",
      answer:
        "Désactivez le renouvellement dans les paramètres de votre compte ou via la page d'assistance à la facturation indiquée sur votre reçu, avant la prochaine échéance. L'accès reste en principe ouvert jusqu'à la fin de la période payée. Les pages d'aide du fournisseur détaillent la marche à suivre et les règles de remboursement.",
    },
    {
      question: "La facturation de Dorcel Club est-elle discrète ?",
      answer:
        "Le paiement s'effectue sur la page sécurisée du fournisseur. Les plateformes de ce type utilisent souvent un libellé neutre sur les relevés bancaires, mais ce point varie : vérifiez le libellé indiqué dans l'aide à la facturation avant de vous abonner.",
    },
    {
      question: "Dorcel Club est-il disponible en Belgique et en Suisse ?",
      answer:
        "Oui. Dorcel Club accepte des abonnés dans le monde entier et s'adresse en priorité au public de France, de Belgique, de Suisse et d'Allemagne. La devise et les moyens de paiement proposés dans votre pays sont affichés lors du paiement.",
    },
  ],
  bottomCta: {
    heading: "Envie d'essayer Dorcel Club ?",
    text: "Comparez les formules proposées dans votre pays et vérifiez les tarifs à jour sur le site du fournisseur. Réservé aux 18 ans et plus.",
    button: "Voir Dorcel Club",
  },
};
