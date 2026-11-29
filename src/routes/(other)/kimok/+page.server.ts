import { getAllKomik } from '#lib/server/komik_model.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		title: 'Kimok',
		streamed: {
			komikPromise: getAllKomik()
		}
	};
};
