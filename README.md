# MILLE CHOCO

Blog de receitas de doces e chocolates com menos açúcar, feito com [Astro](https://astro.build).

**Site no ar:** https://lucienefreitas.github.io/mille-choco/

## Como publicar uma atualização

Salve as mudanças e envie para o GitHub (`git add -A`, `git commit -m "..."`, `git push`). O GitHub publica o site sozinho em 1 ou 2 minutos. Dá para acompanhar na aba **Actions** do repositório.

## Comandos

| Comando           | O que faz                                       |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Instala as dependências                         |
| `npm run dev`     | Abre o site em http://localhost:4321            |
| `npm run build`   | Gera o site pronto para publicar na pasta dist/ |
| `npm run preview` | Mostra a versão gerada antes de publicar        |

## Como publicar uma receita nova

1. Crie um arquivo em `src/content/receitas/`, por exemplo `trufa-de-cacau.md`.
   O nome do arquivo vira o endereço: `/receitas/trufa-de-cacau/`.
2. Copie o topo de uma receita que já existe e troque os dados:

```md
---
title: Trufa de cacau
description: Frase curta que aparece no card e no Google.
pubDate: 2026-12-01
category: chocolate        # chocolate, sem-acucar, fit ou gelados
featured: false            # true coloca como "Receita da semana"
time: 30                   # minutos
servings: 12 trufas
kcal: 60                   # por porção, aproximado
sugar: Sem açúcar refinado
illustration: bombom       # opcional: barra, bombom, cookie, picole, caneca ou mousse
image: ./trufa.jpg         # opcional, foto na mesma pasta (substitui o desenho)
imageAlt: Trufas de cacau em um prato branco
ingredients:
  - 100 g de chocolate 70%
steps:
  - Primeiro passo.
tip: Dica opcional.
---

Texto livre contando a história da receita.
```

3. Salve. Com `npm run dev` aberto, a página aparece na hora.

## Onde mudar as coisas

- Nome, descrição e categorias: `src/consts.ts`
- Cores e fontes: `src/styles/global.css`
- Endereço do site (para RSS e sitemap): `astro.config.mjs`
