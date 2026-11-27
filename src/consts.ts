export const SITE_TITLE = 'MILLE CHOCO';
export const SITE_DESCRIPTION =
	'Receitas de doces e chocolates com menos açúcar, mais cacau e ingredientes de verdade.';

// Desenhos usados no lugar da foto enquanto a receita não tem uma.
export const ILLUSTRATIONS = ['barra', 'bombom', 'cookie', 'picole', 'caneca', 'mousse'] as const;
export type IllustrationKey = (typeof ILLUSTRATIONS)[number];

export const CATEGORIES = {
	chocolate: { label: 'Chocolate', color: 'var(--cacau-claro)', illustration: 'barra' },
	'sem-acucar': { label: 'Sem açúcar', color: 'var(--framboesa)', illustration: 'bombom' },
	fit: { label: 'Fit', color: 'var(--pistache-escuro)', illustration: 'cookie' },
	gelados: { label: 'Gelados', color: 'var(--caramelo)', illustration: 'picole' },
} as const satisfies Record<string, { label: string; color: string; illustration: IllustrationKey }>;

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as [CategoryKey, ...CategoryKey[]];

// Monta links internos respeitando a subpasta do site (ex.: /mille-choco no GitHub Pages).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${BASE}${path}`;
