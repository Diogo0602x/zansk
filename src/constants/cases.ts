// Fonte de cada informação: repositórios dos cases e capturas feitas em 05 e 07/12/2026.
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
  /** Mesma gravação enquadrada em pé (4:5), para telas estreitas. */
  readonly portrait?: { readonly src: string; readonly video: string };
  readonly label: string;
  /** Nome do botão que retoma o vídeo. */
  readonly playLabel?: string;
  /** Tela sobreposta e painéis em camadas no palco; só a maquete usa. */
  readonly layered?: boolean;
}

/** Uma tela do percurso mostrado na pilha de vidro da home. */
export interface TourStep extends Shot {
  readonly label: string;
  readonly text: string;
  readonly phone?: boolean;
  readonly video?: string;
  /** Mesmo vídeo em arquivo menor, para telas estreitas. */
  readonly small?: string;
}

export interface CaseStudy {
  readonly slug: CaseSlug;
  readonly name: string;
  readonly client: string;
  readonly kind: string;
  /** Logo do cliente, com fundo transparente. */
  readonly logo: string;
  readonly tone: CaseTone;
  readonly summary: string;
  readonly spotlight: { readonly title: string; readonly text: string };
  readonly features: readonly { readonly title: string; readonly text: string }[];
  readonly stack: readonly string[];
  readonly url: string;
  /** `false` enquanto o domínio mostrar outra versão. */
  readonly newVersionOnline: boolean;
  readonly main: Screen;
  /** Captura parada que representa o case nas listas. */
  readonly cover: Shot;
  /** Imagem 1200×630 de compartilhamento da página do case. */
  readonly og: string;
  /** Datas das capturas mostradas na página. */
  readonly captured: string;
  readonly home: Shot & { readonly label: string };
  readonly mobile: Shot;
  readonly gallery: readonly (Shot & { readonly caption: string })[];
  readonly before?: Shot;
  readonly tour: readonly TourStep[];
}

const desktop = (src: string, alt: string): Shot => ({ src, alt, width: 1425, height: 900 });
const phone = (src: string, alt: string): Shot => ({ src, alt, width: 376, height: 844 });

const screen = (src: string, label: string, text: string, alt: string): TourStep => ({
  src,
  label,
  text,
  alt,
  width: 1425,
  height: 900,
});
const handset = (src: string, text: string, alt: string): TourStep => ({
  ...phone(src, alt),
  label: "No celular",
  text,
  phone: true,
});

const villa = "/cases/villa-paraiso";
const emmanuel = "/cases/emmanuel";
const cinzento = "/cases/padre-cassio";

export const cases: readonly CaseStudy[] = [
  {
    slug: "villa-paraiso",
    name: "Villa Paraíso",
    client: "Chácaras rurais em Alexânia (GO)",
    kind: "Site imersivo com maquete 3D",
    logo: `${villa}/logo-2612.webp`,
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
        text: "As 138 glebas em nove setores, com seleção, comparação de até 3 chácaras, passeio guiado e a área reservada, com represa e casa da sede.",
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
    newVersionOnline: true,
    main: {
      src: `${villa}/maquete-poster-0712.webp`,
      video: `${villa}/maquete-giro-0712.mp4`,
      portrait: {
        src: `${villa}/maquete-poster-retrato-0712.webp`,
        video: `${villa}/maquete-giro-retrato-0712.mp4`,
      },
      layered: true,
      width: 1920,
      height: 844,
      alt: "Maquete 3D da Villa Paraíso, com os setores coloridos, a BR-060 e os pontos de referência",
      label: "Maquete 3D",
    },
    cover: desktop(`${villa}/home-desktop-0712.webp`, "Abertura do site da Villa Paraíso"),
    og: `${villa}/og-0712.jpg`,
    captured: "07/12/2026",
    home: {
      ...desktop(
        `${villa}/home-desktop-0712.webp`,
        "Tela inicial da Villa Paraíso: paisagem do Cerrado com o título “Seu lugar entre o Cerrado e o horizonte”"
      ),
      label: "Tela inicial",
    },
    mobile: phone(
      `${villa}/home-celular-0712.webp`,
      "Tela inicial da Villa Paraíso no celular, com miniaturas de paisagens"
    ),
    tour: [
      screen(
        `${villa}/home-desktop-0712.webp`,
        "Abertura",
        "Paisagem real em tela cheia, com a maquete a um toque.",
        "Abertura do novo site da Villa Paraíso, com a paisagem do Cerrado"
      ),
      {
        src: `${villa}/maquete-poster-0712.webp`,
        video: `${villa}/maquete-giro-0712.mp4`,
        small: `${villa}/maquete-giro-960-0712.mp4`,
        width: 1920,
        height: 844,
        label: "Maquete 3D",
        text: "As 138 glebas sobre o terreno, para girar e escolher.",
        alt: "Maquete 3D girando, com os setores coloridos e a BR-060",
      },
      handset(
        `${villa}/home-celular-0712.webp`,
        "A abertura pensada para a tela do celular.",
        "Abertura da Villa Paraíso no celular"
      ),
    ],
    gallery: [
      {
        ...desktop(`${villa}/home-desktop-0712.webp`, "Abertura do novo site da Villa Paraíso"),
        caption: "Abertura em tela cheia, com a maquete a um toque.",
      },
      {
        src: `${villa}/maquete-0712.webp`,
        width: 2400,
        height: 1055,
        alt: "Vista aberta da maquete 3D com o entorno da fazenda",
        caption: "A maquete com os nove setores e o entorno pela BR-060.",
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
    slug: "o-cinzento",
    name: "O Cinzento",
    client: "Pe. Cássio Dalpiaz",
    kind: "Site acadêmico e pastoral",
    logo: `${cinzento}/logo-2612.webp`,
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
      src: `${cinzento}/estante-poster-0712.webp`,
      video: `${cinzento}/estante-giro-0712.mp4`,
      portrait: {
        src: `${cinzento}/estante-poster-retrato-0712.webp`,
        video: `${cinzento}/estante-giro-retrato-0712.mp4`,
      },
      width: 1920,
      height: 844,
      alt: "Estante 3D do site O Cinzento: o livro Deus no Comando girando",
      label: "Estante 3D",
    },
    cover: desktop(
      `${cinzento}/estante-3d-2612.webp`,
      "Estante 3D do site O Cinzento com a capa do livro Deus no Comando"
    ),
    og: `${cinzento}/og-0712.jpg`,
    captured: "05 e 07/12/2026",
    home: {
      ...desktop(
        `${cinzento}/home-2612b.webp`,
        "Tela inicial do site do Pe. Cássio Dalpiaz, com uma biblioteca ao fundo"
      ),
      label: "Tela inicial",
    },
    mobile: phone(`${cinzento}/home-celular-2612b.webp`, "Site O Cinzento no celular"),
    tour: [
      screen(
        `${cinzento}/home-2612b.webp`,
        "Abertura",
        "Homilia e evangelho do dia já na entrada.",
        "Abertura do site do Pe. Cássio Dalpiaz, com uma biblioteca ao fundo"
      ),
      {
        src: `${cinzento}/estante-poster-0712.webp`,
        video: `${cinzento}/estante-giro-0712.mp4`,
        small: `${cinzento}/estante-giro-960-0712.mp4`,
        width: 1920,
        height: 844,
        label: "Livros em 360°",
        text: "Cada livro gira para mostrar capa e verso.",
        alt: "Estante 3D com o livro Deus no Comando girando",
      },
      handset(
        `${cinzento}/home-celular-2612b.webp`,
        "A leitura do dia também no celular.",
        "Site O Cinzento no celular"
      ),
    ],
    gallery: [
      {
        ...desktop(`${cinzento}/home-2612b.webp`, "Tela inicial do site O Cinzento"),
        caption: "Abertura, com a homilia e o evangelho do dia à mão.",
      },
      {
        ...desktop(`${cinzento}/estante-3d-2612.webp`, "Estante 3D de livros"),
        caption: "Estante em 3D: capa e verso de cada obra.",
      },
      {
        ...desktop(`${cinzento}/cursos-3d-2612b.webp`, "Galeria 3D de cursos"),
        caption: "Cursos em 3D, com encontros e materiais.",
      },
    ],
  },
  {
    slug: "emmanuel-nascimento",
    name: "Emmanuel Nascimento",
    client: "Advocacia · OAB/DF 61.336",
    kind: "Redesign institucional",
    logo: `${emmanuel}/logo-2612.webp`,
    tone: "toga",
    summary:
      "Redesign completo para o Dr. Emmanuel Nascimento: saiu de um layout em cartões simples para uma presença editorial sóbria, com páginas por área e blog em formato de revista.",
    spotlight: {
      title: "Redesign completo, do antes ao depois",
      text: "Nova hierarquia editorial, áreas de atuação organizadas na abertura e blog em formato de revista.",
    },
    features: [
      {
        title: "Redesign editorial",
        text: "Saiu de cartões simples para um visual executivo sóbrio, com cabeçalho em vidro e leitura confortável.",
      },
      {
        title: "Uma página por área",
        text: "As seis áreas de atuação organizadas na abertura, cada uma com página própria e contato direto.",
      },
      {
        title: "Blog em formato de revista",
        text: "Artigos com busca, filtro por tema, barra de progresso e sumário fixo dentro do texto.",
      },
      {
        title: "Desempenho e movimento discreto",
        text: "Mapa e imagens carregados sob demanda, animações leves e respeito a quem reduz movimento.",
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
    url: "https://www.emmanuelnascimentoadv.com.br/",
    newVersionOnline: true,
    main: {
      src: `${emmanuel}/redesign-poster-0712.webp`,
      video: `${emmanuel}/redesign-0712.mp4`,
      portrait: {
        src: `${emmanuel}/redesign-poster-retrato-0712.webp`,
        video: `${emmanuel}/redesign-retrato-0712.mp4`,
      },
      width: 1920,
      height: 844,
      alt: "Comparação antes e depois da tela inicial do site de Emmanuel Nascimento, da primeira versão para o redesign atual",
      label: "Antes e depois",
      playLabel: "Comparar",
    },
    cover: desktop(
      `${emmanuel}/home-claro-2612b.webp`,
      "Tela inicial do redesign do site de Emmanuel Nascimento"
    ),
    og: `${emmanuel}/og-0712b.jpg`,
    captured: "05 e 07/12/2026",
    home: {
      ...desktop(
        `${emmanuel}/home-claro-2612b.webp`,
        "Nova versão da tela inicial do site de Emmanuel Nascimento"
      ),
      label: "Nova versão",
    },
    mobile: phone(`${emmanuel}/home-celular-2612b.webp`, "Site de Emmanuel Nascimento no celular"),
    tour: [
      {
        src: `${emmanuel}/redesign-poster-0712.webp`,
        video: `${emmanuel}/redesign-0712.mp4`,
        small: `${emmanuel}/redesign-960-0712.mp4`,
        width: 1920,
        height: 844,
        label: "Antes e depois",
        text: "Da primeira versão em cartões simples para o redesign editorial atual.",
        alt: "Comparação antes e depois da tela inicial do site de Emmanuel Nascimento",
      },
      screen(
        `${emmanuel}/areas-2612.webp`,
        "Áreas de atuação",
        "Nova faixa na abertura com as seis áreas, cada uma com sua página.",
        "Faixa das seis áreas de atuação no novo site de Emmanuel Nascimento"
      ),
      handset(
        `${emmanuel}/home-celular-2612b.webp`,
        "A mesma hierarquia editorial e acesso direto no celular.",
        "Site de Emmanuel Nascimento no celular"
      ),
    ],
    gallery: [
      {
        ...desktop(
          `${emmanuel}/home-claro-2612b.webp`,
          "Tela inicial do novo site de Emmanuel Nascimento"
        ),
        caption: "Nova abertura editorial, com retrato emoldurado e cabeçalho em vidro.",
      },
      {
        ...desktop(`${emmanuel}/areas-2612.webp`, "Faixa de áreas de atuação na página inicial"),
        caption: "Índice das seis áreas de atuação direto na abertura.",
      },
      {
        ...desktop(`${emmanuel}/direito-medico-2612b.webp`, "Página dedicada de Direito Médico"),
        caption: "Página própria de uma área de atuação, em padrão editorial.",
      },
    ],
    before: {
      src: `${emmanuel}/antes-home-0712.webp`,
      width: 1425,
      height: 900,
      alt: "Primeira versão do site de Emmanuel Nascimento, antes do redesign editorial",
    },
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
