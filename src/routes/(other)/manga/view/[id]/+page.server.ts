import { getMangaPage, getTitleMangaPage } from '#lib/server/manga_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const title = await getTitleMangaPage(params.id);
	return {
		title: title,
		streamed: {
			komikPromise: getMangaPage(params.id)
		}
	};
};
