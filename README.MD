# Zansk Tech: site institucional

Site da Zansk Tech, estúdio de produtos digitais. Os três cases reais (Villa Paraíso, Emmanuel Nascimento e O Cinzento) são o centro do site, e o objetivo é levar o visitante a iniciar uma conversa.

## Stack

- Next.js 16.1.6 (App Router) e React 19
- TypeScript e Tailwind CSS 3
- GSAP + ScrollTrigger (só na paralaxe do hero, carregado sob demanda)
- react-icons, clsx, tailwind-merge

## Como rodar

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

### Variáveis de ambiente (opcionais)

Os contatos têm valor padrão em `src/constants/contact.ts`. Para trocar, crie um `.env.local` (fora do Git):

```env
NEXT_PUBLIC_WHATSAPP_NUMBER="5500000000000"
NEXT_PUBLIC_LINKEDIN_URL="https://www.linkedin.com/company/zansk"
NEXT_PUBLIC_EMAIL="contato@exemplo.com"
```

## Verificações

```bash
npm run lint
npm run typecheck
npm run check      # lint, tipos e build
npm run format
```

O `next build` reescreve `next-env.d.ts`: restaure o arquivo antes de commitar.

## Estrutura

```text
public/cases/<case>/       capturas e vídeo reais dos cases
src/app/                   páginas, sitemap, robots e imagem social
src/app/cases/[slug]/      página de cada case
src/components/layout/     cabeçalho com menu, rodapé, barra de ação no celular
src/components/home/       palco do hero (CaseStage)
src/components/cases/      pilha de vidro dos projetos, cenas (lista), vídeo e depoimentos
src/components/contact/    formulário que abre WhatsApp ou e-mail
src/components/motion/     entradas na rolagem e brilho do vidro
src/components/sections/   chamada final (fundo 3D) e jornada do processo
src/components/services/   explorador interativo de serviços
src/components/ui/         botão de WhatsApp, cabeçalho de página, moldura de tela, marca
src/constants/             textos e dados: cases.ts, content.ts, site.ts, contact.ts
src/lib/motion/            carregamento do GSAP e movimento reduzido
ai-context/                base de conhecimento para agentes (fora do Git)
```

## Editando conteúdo

| O que mudar | Onde |
|---|---|
| Cases (textos, telas, tecnologias, endereço) | `src/constants/cases.ts` |
| Serviços, processo, valores, depoimentos | `src/constants/content.ts` |
| Nome, título principal, menu | `src/constants/site.ts` |
| WhatsApp, e-mail, LinkedIn | `src/constants/contact.ts` |

Regras de conteúdo: nada de cliente, depoimento, número ou tela sem fonte. Quando um case for atualizado, capture telas novas, salve em WebP **com nome novo** (imagens têm cache de 1 ano) e ajuste os dados. Ao publicar a nova versão do Villa Paraíso, mude `newVersionOnline` para `true`.

## Licença

Projeto privado. Todos os direitos reservados, Zansk Tech.
