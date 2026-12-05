# Dicas de manutenção

O guia de instalação, estrutura e edição de conteúdo está no [README](README.MD).

## Textos e imagens

- Conteúdo fica em `src/constants/`; componentes só mostram os dados.
- Imagem nova ganha nome novo: o cache dura 1 ano.
- `npm run optimize:images` converte PNG e JPG de `public/` para WebP.

## Código

- Server Component por padrão; `"use client"` só no menor componente interativo.
- Cores e fonte vêm de `tailwind.config.ts`; vidro e botões de `src/app/globals.css` (`.glass`, `.btn`).
- Todo movimento precisa de uma versão parada para quem pede movimento reduzido.

## Antes de commitar

- `npm run check` sem erros
- Conferir em 360 px, tablet e computador, usando também só o teclado
