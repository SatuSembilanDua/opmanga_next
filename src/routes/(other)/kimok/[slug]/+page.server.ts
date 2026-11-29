import { getKomikSearchPagin, getTitleKomikBySlug } from '#lib/server/komik_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url }) => {
	const query = url.searchParams.get('query') || '';
	const currentPage = Number(url.searchParams.get('page')) || 1;
	const title = await getTitleKomikBySlug(params.slug);
	return {
		title: title,
		streamed: {
			komikPromise: getKomikSearchPagin(params.slug, query, currentPage)
		}
	};
};
