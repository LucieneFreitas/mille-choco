// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Troque pelo endereço real do blog quando tiver o domínio.
export default defineConfig({
	site: 'https://millechoco.com.br',
	integrations: [sitemap()],
});
