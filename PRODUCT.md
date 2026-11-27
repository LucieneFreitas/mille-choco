# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Leitoras e leitores brasileiros que gostam de doce e querem comer com menos açúcar. Quatro públicos, sem um só principal:

- **Quem evita açúcar:** pessoas com diabetes, pré-diabetes ou que cortaram o açúcar refinado.
- **Quem faz dieta:** quer emagrecer ou manter o peso sem abrir mão de doce.
- **Amantes de chocolate:** gostam de cozinhar doces e procuram versões mais leves.
- **Mães e famílias:** querem doces mais saudáveis para as crianças.

O que todos fazem aqui: achar uma receita, conferir se ela serve para eles (tempo, porções, calorias, que tipo de adoçante usa) e cozinhar acompanhando a página, muitas vezes no celular, na cozinha.

## Product Purpose

MILLE CHOCO é um blog de receitas de doces e chocolates com menos açúcar, mais cacau e ingredientes de mercado comum. Ele existe para que a pessoa possa comer doce no dia a dia sem culpa. O blog dá certo quando a receita funciona de primeira e a leitora volta para fazer outra.

## Positioning

Doce leve sem promessa milagrosa. Toda receita mostra com honestidade o que leva no lugar do açúcar e uma estimativa de calorias por porção, e o chocolate continua sendo o protagonista (cacau 100%, chocolate 70% ou mais).

## Operating Context

- A leitora encontra a receita pelo Google, Pinterest ou redes sociais, e cozinha com o celular aberto na bancada.
- Na página da receita, ela usa a lista de ingredientes para separar tudo (com caixinhas para marcar) e segue o modo de preparo passo a passo.
- As receitas são escritas em arquivos Markdown em `src/content/receitas/`, com os dados em campos fixos: tempo, rendimento, kcal por porção, tipo de açúcar, ingredientes, passos e dica.

## Capabilities and Constraints

- Site estático em Astro 7, com coleções de conteúdo, RSS e sitemap.
- Categorias atuais: Chocolate, Sem açúcar, Fit, Gelados (em `src/consts.ts`).
- Idioma: português do Brasil.
- Ainda não definidos: domínio definitivo (hoje é um endereço provisório em `astro.config.mjs`), onde o site vai ficar hospedado, newsletter, comentários, monetização.

## Brand Commitments

- Nome: **MILLE CHOCO**, sempre em maiúsculas.
- O blog assina só como marca. Nenhuma pessoa aparece como autora, e o site não deve inventar nome, foto ou história pessoal de uma autora.
- **Tom: leve, sem prometer.** Usar "menos açúcar", "mais leve", "sem açúcar refinado". Nunca dizer que um doce "não engorda", "emagrece", "é liberado para diabéticos" ou qualquer promessa de saúde ou resultado.
- Calorias são sempre apresentadas como estimativa ("cerca de").
- O aviso para quem tem diabetes ou segue dieta (falar com o nutricionista) faz parte do site e deve ficar.
- Ainda não há logo nem identidade visual definida fora do site.

## Evidence on Hand

- Cinco receitas de exemplo em `src/content/receitas/`. As calorias foram estimadas e não foram conferidas por um nutricionista.
- Ainda não há fotos próprias das receitas. Decisão de 27/11/2026: fotos de banco de imagens com licença livre (Pexels, Unsplash) são permitidas **somente** com o aviso "Foto ilustrativa" no card e, na página da receita, o crédito do fotógrafo e a frase de que o doce pode ficar diferente. Nunca apresentar foto de banco como se fosse do doce do blog. Escolher fotos parecidas com a receita (não usar foto de doce com ingrediente que a receita não leva, como granulado ou chantilly, quando houver opção melhor).
- Receitas sem foto adequada usam as ilustrações de `src/components/Ilustracao.astro`.
- Não há depoimentos, números de leitores, imprensa ou parceiros. Nada disso deve ser inventado.

## Product Principles

1. **A receita vem primeiro.** Ingredientes, tempo e passos ficam fáceis de achar e de seguir com a mão suja de chocolate.
2. **Honestidade sobre o açúcar.** Cada receita diz o que usa no lugar do açúcar e quanto tem de caloria, sem esconder nada e sem exagerar.
3. **Ingredientes de mercado comum.** Nada que a leitora precise caçar em loja especializada sem um substituto sugerido.
4. **Chocolate de verdade.** Leve não quer dizer sem graça: o sabor de cacau é o centro.
5. **Serve para a família toda.** Linguagem simples, receitas que dá para fazer com criança ajudando.
