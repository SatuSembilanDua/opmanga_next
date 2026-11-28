import { getChapterPage, getChapterTitle } from '#lib/server/chapter_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const title = await getChapterTitle(params.id);
	return {
		title: title,
		streamed: {
			komikPromise: getChapterPage(params.id)
		}
	};
};
