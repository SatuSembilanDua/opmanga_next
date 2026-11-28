import { getChapterSearchPagin } from '#lib/server/chapter_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const query = url.searchParams.get('query') || '';
	const currentPage = Number(url.searchParams.get('page')) || 1;
	return {
		streamed: {
			komikPromise: getChapterSearchPagin(query, currentPage)
		}
	};
};
