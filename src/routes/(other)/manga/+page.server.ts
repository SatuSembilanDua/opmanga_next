import { getMangaSearchPagin } from '#lib/server/manga_model.ts';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ cookies, url }) => {
	const unlocked = cookies.get('secret_unlocked') === 'yes';
	if (!unlocked && url.pathname !== '/manga/login') {
		redirect(303, '/manga/login');
	}
	const query = url.searchParams.get('query') || '';
	const currentPage = Number(url.searchParams.get('page')) || 1;
	return {
		title: 'Manga',
		streamed: {
			komikPromise: getMangaSearchPagin(query, currentPage)
		}
	};
};
