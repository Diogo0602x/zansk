// Textos institucionais herdados do site anterior. Itens sem fonte verificável
// (avaliações de clientes fictícios, notas e números) foram retirados.

export const services = [
  {
    slug: "sites",
    title: "Desenvolvimento de sites",
    description:
      "Do conteúdo à publicação: um site feito para o seu público e para gerar conversa.",
    highlights: ["UX/UI Design", "Next.js", "SEO"],
  },
  {
    slug: "redesign",
    title: "Refazer um site",
    description:
      "Redesign de um site que já existe, com nova apresentação e informações mais claras.",
    highlights: ["Revisão de conteúdo", "Novo visual", "Celular e computador"],
  },
  {
    slug: "rebranding",
    title: "Rebranding",
    description: "Uma nova fase para a marca, com a identidade aplicada à presença digital.",
    highlights: ["Identidade visual", "Paleta e tipografia", "Aplicação no site"],
  },
  {
    slug: "sistemas",
    title: "Sistemas e aplicativos",
    description: "Sistemas web, painéis e aplicativos sob medida para o seu processo.",
    highlights: ["Painéis administrativos", "APIs e backend", "Apps móveis"],
  },
  {
    slug: "terceirizado",
    title: "Desenvolvedor terceirizado",
    description: "Um desenvolvedor para reforçar o seu time ou conduzir um projeto específico.",
    highlights: ["Reforço de time", "Por projeto", "Code review"],
  },
  {
    slug: "consultoria",
    title: "Consultoria de TI",
    description:
      "Orientação para decidir arquitetura, tecnologia e próximos passos, com atenção à qualidade.",
    highlights: ["Arquitetura", "Testes e qualidade", "Segurança"],
  },
] as const;

export const processPhases = ["Entender", "Construir", "Lançar e evoluir"] as const;

export const processSteps = [
  {
    title: "Diagnóstico",
    phase: 0,
    description: "Entendemos o contexto, o objetivo e o público do projeto.",
  },
  { title: "Planejamento", phase: 0, description: "Definimos escopo, cronograma e tecnologias." },
  { title: "UX/UI", phase: 1, description: "Criamos wireframes, protótipos e design system." },
  {
    title: "Desenvolvimento",
    phase: 1,
    description: "Codificamos com qualidade, testes e boas práticas.",
  },
  { title: "Testes", phase: 1, description: "Validamos funcionalidade, desempenho e segurança." },
  { title: "Deploy", phase: 2, description: "Colocamos em produção e acompanhamos." },
  { title: "Evolução", phase: 2, description: "Melhoramos continuamente a partir do uso real." },
] as const;

export const processBenefits = [
  { title: "Previsibilidade", description: "Você sabe o que esperar em cada etapa do projeto." },
  { title: "Transparência", description: "Comunicação constante sobre o que está sendo feito." },
  { title: "Qualidade", description: "Cada fase tem validações antes de avançar." },
] as const;

export const values = [
  {
    title: "Clareza",
    description: "Comunicação transparente e objetiva em cada etapa do projeto.",
  },
  {
    title: "Qualidade",
    description: "Código bem escrito, design bem pensado, resultado bem entregue.",
  },
  { title: "Resultado", description: "Foco em impacto real e crescimento sustentável do produto." },
] as const;

export const culture = [
  "Desenvolvimento técnico constante",
  "Autonomia e responsabilidade",
  "Feedback transparente e construtivo",
] as const;

export const testimonials = [
  {
    name: "Villa Paraíso",
    role: "Chácaras rurais em Alexânia (GO)",
    image: "/reviews/marca-villa-paraiso.webp",
    imageClass: "bg-cerrado object-contain p-1",
    caseSlug: "villa-paraiso",
    text: "A Zansk fez um trabalho incrível e trouxe uma inovação que não imaginávamos: o Villa Paraíso ficou mais limpo, interativo e imersivo, muito além do que esperávamos.",
  },
  {
    name: "Dr. Emmanuel Nascimento",
    role: "Advogado",
    image: "/reviews/foto-emmanuel.webp",
    imageClass: "object-[center_25%]",
    caseSlug: "emmanuel-nascimento",
    text: "Conduziram o projeto com objetividade e clareza, atentos a cada reunião e a todos os pedidos até chegar exatamente no que eu precisava.",
  },
  {
    name: "Padre Cássio Dalpiaz",
    role: "Professor e Pesquisador",
    image: "/reviews/foto-padre-cassio.webp",
    imageClass: "object-center",
    caseSlug: "o-cinzento",
    text: "Trouxeram com sensibilidade a essência institucional e a temática de Senhor dos Anéis, transformando tudo o que eu imaginava em um site fiel e marcante.",
  },
] as const;
