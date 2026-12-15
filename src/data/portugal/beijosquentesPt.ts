import { unsplashPhoto } from "@/data/adultOfferImages";
import { BEIJOSQUENTES_AFFILIATE_URL } from "@/data/beijosquentesOffers";

/** Public redirect path for Portugal BeijosQuentes CTAs (`/go/beijosquentes?country=pt`). */
export const BEIJOSQUENTES_PT_AFFILIATE_URL = BEIJOSQUENTES_AFFILIATE_URL;

/** Country code passed to `/go/beijosquentes?country=pt` (`aff_sub3=pt`). */
export const BEIJOSQUENTES_PT_COUNTRY_CODE = "pt";

export const beijosquentesPtOffer = {
  name: "BeijosQuentes",
  slug: "beijosquentes",
  url: BEIJOSQUENTES_PT_AFFILIATE_URL,
  country: "Portugal",
  category: "Encontros casuais & chat",
} as const;

export const beijosquentesPtSeoKeywords: string[] = [
  "BeijosQuentes",
  "BeijosQuentes Portugal",
  "BeijosQuentes opiniões",
  "sites de encontros Portugal",
  "melhores sites de encontros Portugal",
  "encontros casuais Portugal",
  "encontros sem compromisso Portugal",
  "namoro online Portugal",
  "chat de encontros Portugal",
  "chat adulto 18+ Portugal",
  "sites de encontros grátis Portugal",
  "conhecer solteiros em Portugal",
  "encontros adultos Portugal",
  "encontros Lisboa",
  "encontros Porto",
  "encontros Braga",
  "encontros Coimbra",
  "encontros Faro",
  "encontros Algarve",
  "encontros Aveiro",
  "encontros Setúbal",
  "Portugal dating sites",
];

export const beijosquentesPtAreaServedCities: string[] = [
  "Lisboa",
  "Porto",
  "Vila Nova de Gaia",
  "Braga",
  "Coimbra",
  "Faro",
  "Aveiro",
  "Setúbal",
];

export const beijosquentesPtVisuals = {
  /** Clean high-contrast studio portrait framed in hot-magenta matching the reference UI. */
  studioPortrait: unsplashPhoto("photo-1524504388940-b1c1722653e1", {
    w: 900,
    h: 1200,
    q: 84,
  }),
  ogImage: unsplashPhoto("photo-1524504388940-b1c1722653e1", {
    w: 1200,
    h: 630,
    q: 82,
  }),
} as const;

export const beijosquentesPtAgeQuickLinks = [
  { label: "18 – 29 anos", detail: "Jovens adultos em Portugal" },
  { label: "30 – 44 anos", detail: "Conversas diretas e encontros" },
  { label: "45+ anos", detail: "Solteiros maduros em Portugal" },
] as const;

export type BeijosQuentesPtQuickFact = {
  label: string;
  value: string;
};

export const beijosquentesPtQuickFacts: BeijosQuentesPtQuickFact[] = [
  { label: "País", value: "Portugal" },
  { label: "Idioma", value: "Português (PT)" },
  { label: "Registo inicial", value: "Gratuito" },
  { label: "Idade mínima", value: "Maiores de 18 anos" },
  { label: "Cidades principais", value: "Lisboa, Porto, Braga, Coimbra, Faro" },
  { label: "Dispositivos", value: "Telemóvel, Tablet & Desktop" },
];

export const beijosquentesPtEditorialOverview = {
  eyebrow: "Guia & Análise Editorial · Portugal",
  heading: "Sobre o BeijosQuentes em Portugal",
  paragraphs: [
    "Quem pesquisa sites de encontros em Portugal procura, acima de tudo, uma entrada simples para conversar com adultos 18+ sem burocracias. O BeijosQuentes (focado em encontros casuais, flirt e namoro online em Portugal) organiza o acesso diretamente no navegador do telemóvel ou computador, permitindo explorar perfis em Lisboa, Porto, Braga, Coimbra, Aveiro, Setúbal e no Algarve antes de decidir se pretende avançar.",
    "Esta página no TheDateCompass funciona como guia informativo independente e mostra o enquadramento essencial antes de visitares a plataforma do operador. Não operamos o BeijosQuentes, não gerimos contas de utilizadores e não apresentamos números de membros não verificados — todas as condições, opções de subscrição e políticas de privacidade devem ser confirmadas diretamente no site oficial BeijosQuentes.",
  ],
  prosTitle: "Pontos positivos em destaque",
  pros: [
    "Entrada rápida e registo inicial gratuito para maiores de 18 anos em Portugal.",
    "Experiência em português (PT) adaptada a telemóvel, sem precisar de instalar app.",
    "Foco claro em conversas descontraídas, flirt e encontros sem compromisso.",
    "Cobertura em todo o território português, das grandes áreas metropolitanas às cidades regionais.",
  ],
  considerationsTitle: "O que verificar antes de subscrever",
  considerations: [
    "Funcionalidades avançadas de chat ou mensagens podem exigir créditos ou plano pago no operador.",
    "Lê sempre os termos de utilização, renovações e política de privacidade diretamente no BeijosQuentes.",
    "Usa um nome de perfil discreto e evita partilhar informações financeiras ou pessoais em conversas iniciais.",
    "Os botões desta página são ligações de afiliado; o suporte e a gestão de conta pertencem ao operador.",
  ],
} as const;

export type BeijosQuentesPtStep = {
  number: string;
  title: string;
  description: string;
};

export const beijosquentesPtSteps: BeijosQuentesPtStep[] = [
  {
    number: "1.",
    title: "Registo rápido e gratuito",
    description:
      "Acede ao BeijosQuentes em segundos a partir do telemóvel ou computador e cria o teu perfil inicial sem custos.",
  },
  {
    number: "2.",
    title: "Filtra por idade e cidade",
    description:
      "Escolhe a tua faixa etária favorita e explora perfis ativos em Lisboa, Porto, Braga, Coimbra, Faro e noutras regiões de Portugal.",
  },
  {
    number: "3.",
    title: "Entra em contacto ao teu ritmo",
    description:
      "Envia mensagens privadas, inicia conversas descontraídas e combina encontros apenas quando houver interesse mútuo.",
  },
];

export type BeijosQuentesPtRegion = {
  region: string;
  cities: string;
  summary: string;
};

export const beijosquentesPtRegions: BeijosQuentesPtRegion[] = [
  {
    region: "Grande Lisboa & Setúbal",
    cities: "Lisboa · Sintra · Cascais · Almada · Setúbal",
    summary:
      "Descobre solteiros maiores de 18 anos na área metropolitana de Lisboa interessados em chat descontraído, flirt e encontros casuais.",
  },
  {
    region: "Grande Porto & Norte",
    cities: "Porto · Vila Nova de Gaia · Braga · Guimarães",
    summary:
      "Explora conversas espontâneas e encontros online no Norte de Portugal com filtros simples por proximidade e faixa etária.",
  },
  {
    region: "Centro de Portugal",
    cities: "Coimbra · Aveiro · Leiria · Viseu",
    summary:
      "Conhece adultos 18+ em Coimbra, Aveiro e Leiria diretamente pelo navegador do telemóvel, sem questionários demorados.",
  },
  {
    region: "Algarve & Sul",
    cities: "Faro · Albufeira · Portimão · Évora",
    summary:
      "Acede a perfis locais no Algarve e Alentejo para conversas leves e novos contactos ao longo de todo o ano.",
  },
];

export type BeijosQuentesPtGuidePoint = {
  title: string;
  text: string;
};

export const beijosquentesPtGuidePoints: BeijosQuentesPtGuidePoint[] = [
  {
    title: "Encontros online em Portugal sem complicações",
    text: "Entre os sites de encontros em Portugal, o BeijosQuentes destaca-se pela simplicidade: entrada rápida, foco em conversa direta e acesso imediato em dispositivos móveis.",
  },
  {
    title: "Registo gratuito vs. funcionalidades opcionais",
    text: "A criação de conta inicial é gratuita para conheceres a plataforma. Tal como na maioria dos sites de encontros adultos, funcionalidades extra podem ser pagas — confirma sempre os termos diretamente no site BeijosQuentes.",
  },
  {
    title: "Privacidade e segurança para maiores de 18 anos",
    text: "Utiliza um nome de utilizador discreto, consulta a política de privacidade no site do operador, nunca partilhes dados bancários no chat e escolhe locais públicos para o primeiro encontro.",
  },
];

export type BeijosQuentesPtFaq = {
  question: string;
  answer: string;
};

export const beijosquentesPtFaqs: BeijosQuentesPtFaq[] = [
  {
    question: "O que é o BeijosQuentes em Portugal?",
    answer:
      "O BeijosQuentes é uma plataforma de encontros online para maiores de 18 anos em Portugal, focada em conversas descontraídas, flirt e contactos locais. O TheDateCompass é uma página informativa independente e não gere a plataforma.",
  },
  {
    question: "Em que cidades portuguesas funciona o BeijosQuentes?",
    answer:
      "Adultos maiores de 18 anos em todo o território de Portugal podem aceder ao BeijosQuentes, incluindo Lisboa, Porto, Vila Nova de Gaia, Braga, Coimbra, Faro, Aveiro, Setúbal e zonas vizinhas.",
  },
  {
    question: "O registo no BeijosQuentes é gratuito?",
    answer:
      "Sim, criar uma conta inicial para explorar o site é gratuito. Podem existir opções ou subscrições pagas para funcionalidades avançadas de chat; verifica sempre os preços e condições diretamente no site oficial BeijosQuentes.",
  },
  {
    question: "Que tipo de encontros posso encontrar no BeijosQuentes?",
    answer:
      "A plataforma é procurada por adultos 18+ que desejam conversas divertidas, flirt online e encontros casuais ou românticos sem processos de inscrição extensos.",
  },
  {
    question: "Posso usar o BeijosQuentes no telemóvel?",
    answer:
      "Sim. O BeijosQuentes funciona diretamente no navegador do telemóvel (iOS e Android), tablet ou computador, sem necessidade de descarregar aplicações pesadas.",
  },
  {
    question: "Esta página recolhe os meus dados de registo?",
    answer:
      "Não. Esta página no TheDateCompass não contém formulários de registo nem recolhe dados pessoais. Ao clicar em qualquer botão, és redirecionado diretamente para o BeijosQuentes.",
  },
  {
    question: "Esta ligação é de afiliado?",
    answer:
      "Sim. Os botões desta página usam uma ligação de afiliado para o BeijosQuentes. O TheDateCompass pode receber uma comissão se visitares ou te registares através da ligação, sem qualquer custo adicional para ti.",
  },
];
