import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION, url } from '../consts';

export async function GET(context) {
	const recipes = await getCollection('receitas');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>pt-br</language>',
		items: recipes
			.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
			.map((r) => ({
				title: r.data.title,
				description: r.data.description,
				pubDate: r.data.pubDate,
				link: url(`/receitas/${r.id}/`),
			})),
	});
}
