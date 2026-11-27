import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_KEYS, ILLUSTRATIONS } from './consts';

const receitas = defineCollection({
	loader: glob({ base: './src/content/receitas', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			category: z.enum(CATEGORY_KEYS),
			// Foto opcional: coloque o arquivo ao lado do .md e escreva image: ./minha-foto.jpg
			image: image().optional(),
			imageAlt: z.string().optional(),
			// Preencha quando a foto vier de um banco de imagens: aparece "Foto ilustrativa" com o crédito.
			imageCredit: z.object({ name: z.string(), url: z.string().url() }).optional(),
			// Desenho mostrado quando não há foto. Se faltar, usa o da categoria.
			illustration: z.enum(ILLUSTRATIONS).optional(),
			featured: z.boolean().default(false),
			time: z.number().describe('Tempo total em minutos'),
			servings: z.string(),
			kcal: z.number().describe('Calorias aproximadas por porção'),
			sugar: z.string().describe('Ex.: "Sem açúcar refinado"'),
			ingredients: z.array(z.string()),
			steps: z.array(z.string()),
			tip: z.string().optional(),
		}),
});

export const collections = { receitas };
