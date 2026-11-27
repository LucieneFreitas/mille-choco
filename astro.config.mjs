// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Publicado no GitHub Pages em https://lucienefreitas.github.io/mille-choco/
// Se um dia usar domínio próprio, troque `site` pelo domínio e apague `base`.
export default defineConfig({
	site: 'https://lucienefreitas.github.io',
	base: '/mille-choco',
	integrations: [sitemap()],
});
