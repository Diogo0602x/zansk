// Textos institucionais herdados do site anterior. Itens sem fonte verificável
// (avaliações de clientes fictícios, notas e números) foram retirados.

export const services = [
  {
    title: "UX/UI Design",
    description:
      "Interfaces que equilibram estética e funcionalidade, criando experiências intuitivas.",
    highlights: ["Pesquisa de usuário", "Wireframes", "Protótipos interativos"],
  },
  {
    title: "Desenvolvimento Web",
    description: "Aplicações web modernas, rápidas e escaláveis.",
    highlights: ["React/Next.js", "Performance", "SEO"],
  },
  {
    title: "Aplicativos Mobile",
    description: "Apps nativos ou híbridos com experiência fluida em iOS e Android.",
    highlights: ["React Native", "Design nativo", "Offline-first"],
  },
  {
    title: "Backend & Arquitetura",
    description: "APIs robustas e arquitetura escalável para suportar o seu crescimento.",
    highlights: ["Microsserviços", "Cloud", "Segurança"],
  },
  {
    title: "Testes e Qualidade",
    description: "Garantia de qualidade com automação e testes contínuos.",
    highlights: ["Testes E2E", "CI/CD", "Code review"],
  },
  {
    title: "Consultoria em Tecnologia",
    description: "Orientação estratégica para decisões técnicas e roadmap de produto.",
    highlights: ["Arquitetura", "Stack", "Escalabilidade"],
  },
] as const;

export const processSteps = [
  {
    title: "Diagnóstico",
    description: "Entendemos o contexto, o objetivo e o público do projeto.",
  },
  { title: "Planejamento", description: "Definimos escopo, cronograma e tecnologias." },
  { title: "UX/UI", description: "Criamos wireframes, protótipos e design system." },
  { title: "Desenvolvimento", description: "Codificamos com qualidade, testes e boas práticas." },
  { title: "Testes", description: "Validamos funcionalidade, desempenho e segurança." },
  { title: "Deploy", description: "Colocamos em produção e acompanhamos." },
  { title: "Evolução", description: "Melhoramos continuamente a partir do uso real." },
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
