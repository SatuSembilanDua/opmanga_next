import { getPageData, getTitlePageData } from '#lib/server/komik_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const title = await getTitlePageData(params.slug, params.id);
	return {
		title: title,
		slug: params.slug,
		streamed: {
			komikPromise: getPageData(params.slug, params.id)
		}
	};
};
