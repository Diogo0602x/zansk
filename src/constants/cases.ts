// Fonte de cada informação: repositórios dos cases e capturas feitas em 05/12/2026.
// Antes de editar, releia ai-context/03-cases-e-conteudo.md.

export type CaseSlug = "villa-paraiso" | "emmanuel-nascimento" | "o-cinzento";

export type CaseTone = "cerrado" | "toga" | "pergaminho";

export interface Shot {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface Screen extends Shot {
  /** Vídeo curto, sem som, gravado da própria interface. `src` vira o quadro parado. */
  readonly video?: string;
  readonly label: string;
  /** Enquadramento no palco, quando o topo da captura não mostra o principal. */
  readonly focus?: string;
}

export interface CaseStudy {
  readonly slug: CaseSlug;
  readonly name: string;
  readonly client: string;
  readonly kind: string;
  readonly tone: CaseTone;
  readonly summary: string;
  readonly spotlight: { readonly title: string; readonly text: string };
  readonly features: readonly { readonly title: string; readonly text: string }[];
  readonly stack: readonly string[];
  readonly url: string;
  /** `false` enquanto o domínio mostrar outra versão. */
  readonly newVersionOnline: boolean;
  readonly main: Screen;
  readonly home: Shot & { readonly label: string };
  readonly mobile: Shot;
  readonly gallery: readonly (Shot & { readonly caption: string })[];
  readonly before?: Shot;
}

const desktop = (src: string, alt: string): Shot => ({ src, alt, width: 1424, height: 900 });
const phone = (src: string, alt: string): Shot => ({ src, alt, width: 390, height: 844 });

const villa = "/cases/villa-paraiso";
const emmanuel = "/cases/emmanuel";
const cinzento = "/cases/padre-cassio";

export const cases: readonly CaseStudy[] = [
  {
    slug: "villa-paraiso",
    name: "Villa Paraíso",
    client: "Chácaras rurais em Alexânia (GO)",
    kind: "Site imersivo com maquete 3D",
    tone: "cerrado",
    summary:
      "Um site para conhecer o lugar antes da visita: paisagens reais em tela cheia e uma maquete 3D das 138 glebas sobre o relevo do terreno.",
    spotlight: {
      title: "138 glebas em uma maquete 3D",
      text: "Girar o terreno, escolher o setor e comparar chácaras direto no site.",
    },
    features: [
      {
        title: "Maquete 3D do terreno",
        text: "As 138 glebas em nove setores, com seleção, comparação de até 3 chácaras e passeio guiado.",
      },
      {
        title: "Abertura com paisagens reais",
        text: "Fotos do lugar em tela cheia, com miniaturas para trocar de cena.",
      },
      {
        title: "Caminho até a visita",
        text: "Corredor da BR-060, documentos para consulta e conversa pelo WhatsApp.",
      },
      {
        title: "Claro e escuro",
        text: "Dois temas, busca no site e ajuda reabrível no mapa.",
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "three.js"],
    url: "https://www.villaparaiso.com.br/",
    newVersionOnline: false,
    main: {
      src: `${villa}/maquete-poster-2612.webp`,
      video: `${villa}/maquete-giro-2612.mp4`,
      width: 1280,
      height: 562,
      alt: "Maquete 3D da Villa Paraíso, com os setores coloridos, a BR-060 e os pontos de referência",
      label: "Maquete 3D",
    },
    home: {
      ...desktop(
        `${villa}/home-desktop-2612.webp`,
        "Tela inicial da Villa Paraíso: paisagem do Cerrado com o título “Seu lugar entre o Cerrado e o horizonte”"
      ),
      label: "Tela inicial",
    },
    mobile: phone(
      `${villa}/home-celular-2612.webp`,
      "Tela inicial da Villa Paraíso no celular, com miniaturas de paisagens"
    ),
    gallery: [
      {
        src: `${villa}/maquete-2612.webp`,
        width: 1424,
        height: 626,
        alt: "Vista aberta da maquete 3D com o entorno da fazenda",
        caption: "A maquete com os nove setores e o entorno pela BR-060.",
      },
      {
        ...desktop(`${villa}/home-desktop-2612.webp`, "Abertura do novo site da Villa Paraíso"),
        caption: "Abertura em tela cheia, com a maquete a um toque.",
      },
    ],
    before: {
      src: `${villa}/antes-home-2612.webp`,
      width: 1902,
      height: 908,
      alt: "Versão anterior do site da Villa Paraíso",
    },
  },
  {
    slug: "emmanuel-nascimento",
    name: "Emmanuel Nascimento",
    client: "Advocacia · OAB/DF 61.336",
    kind: "Site institucional para advocacia",
    tone: "toga",
    summary:
      "Presença digital sóbria para o Dr. Emmanuel Nascimento: leitura confortável, áreas de atuação organizadas e temas claro e escuro.",
    spotlight: {
      title: "Sobriedade em dois temas",
      text: "O mesmo cuidado de leitura no claro e no escuro, do computador ao celular.",
    },
    features: [
      {
        title: "Temas claro e escuro",
        text: "Um visual executivo que se mantém legível nos dois.",
      },
      {
        title: "Uma página por área",
        text: "Cada área de atuação com texto próprio e contato direto.",
      },
      {
        title: "Blog com sumário",
        text: "Artigos em formato de revista, com índice dentro do texto.",
      },
      {
        title: "Movimento discreto",
        text: "Revelação e profundidade leves, respeitando quem pede menos movimento.",
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
    url: "https://www.emmanuelnascimentoadv.com.br/",
    newVersionOnline: true,
    main: {
      ...desktop(
        `${emmanuel}/home-claro-2612.webp`,
        "Tela inicial do site de Emmanuel Nascimento no tema claro"
      ),
      label: "Tema claro",
    },
    home: {
      ...desktop(
        `${emmanuel}/home-escuro-2612.webp`,
        "Tela inicial do site de Emmanuel Nascimento no tema escuro"
      ),
      label: "Tema escuro",
    },
    mobile: phone(`${emmanuel}/home-celular-2612.webp`, "Site de Emmanuel Nascimento no celular"),
    gallery: [
      {
        ...desktop(`${emmanuel}/home-claro-2612.webp`, "Tela inicial no tema claro"),
        caption: "Tela inicial, tema claro.",
      },
      {
        ...desktop(`${emmanuel}/home-escuro-2612.webp`, "Tela inicial no tema escuro"),
        caption: "Tela inicial, tema escuro.",
      },
      {
        ...desktop(`${emmanuel}/direito-medico-2612.webp`, "Página de Direito Médico"),
        caption: "Página de uma área de atuação.",
      },
    ],
  },
  {
    slug: "o-cinzento",
    name: "O Cinzento",
    client: "Pe. Cássio Dalpiaz",
    kind: "Site acadêmico e pastoral",
    tone: "pergaminho",
    summary:
      "Fé, literatura e imaginação em um só lugar: leituras do dia, cursos com materiais e uma estante em 3D, tudo publicado pelo próprio autor.",
    spotlight: {
      title: "Uma estante em 3D",
      text: "Cada obra gira para mostrar capa e verso, ao lado dos links de compra.",
    },
    features: [
      {
        title: "Estante e cursos em 3D",
        text: "Livros que giram e uma galeria de cursos com cronograma e materiais.",
      },
      {
        title: "Mesa de leitura",
        text: "Homilia, crônica e evangelho do dia, com tamanho de letra e modo foco.",
      },
      {
        title: "Painel do autor",
        text: "Homilias, crônicas, livros, cursos e links publicados sem depender de programador.",
      },
      {
        title: "Busca no acervo",
        text: "Um campo para encontrar o que já foi publicado.",
      },
    ],
    stack: [
      "Vite",
      "React 19",
      "React Router 7",
      "TypeScript",
      "Tailwind CSS 3",
      "Firebase",
      "GSAP",
      "Framer Motion",
      "three.js",
    ],
    url: "https://www.ocinzento.com.br/",
    newVersionOnline: true,
    main: {
      ...desktop(
        `${cinzento}/estante-3d-2612.webp`,
        "Estante 3D do site O Cinzento com a capa do livro Deus no Comando"
      ),
      label: "Estante 3D",
      focus: "50% 85%",
    },
    home: {
      ...desktop(
        `${cinzento}/home-2612.webp`,
        "Tela inicial do site do Pe. Cássio Dalpiaz, com uma biblioteca ao fundo"
      ),
      label: "Tela inicial",
    },
    mobile: phone(`${cinzento}/home-celular-2612.webp`, "Site O Cinzento no celular"),
    gallery: [
      {
        ...desktop(`${cinzento}/home-2612.webp`, "Tela inicial do site O Cinzento"),
        caption: "Abertura, com a homilia e o evangelho do dia à mão.",
      },
      {
        ...desktop(`${cinzento}/estante-3d-2612.webp`, "Estante 3D de livros"),
        caption: "Estante em 3D: capa e verso de cada obra.",
      },
      {
        ...desktop(`${cinzento}/cursos-3d-2612.webp`, "Galeria 3D de cursos"),
        caption: "Cursos em 3D, com encontros e materiais.",
      },
    ],
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug);
}

export const toneClasses: Record<CaseTone, { readonly surface: string; readonly accent: string }> =
  {
    cerrado: { surface: "bg-cerrado", accent: "text-cerrado-accent" },
    toga: { surface: "bg-toga", accent: "text-toga-accent" },
    pergaminho: { surface: "bg-pergaminho", accent: "text-pergaminho-accent" },
  };
