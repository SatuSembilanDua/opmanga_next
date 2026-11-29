import { browser } from '$app/env';
import { redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

const STORAGE_KEY = 'manga-page-number';

export const load: PageLoad = ({ url, data }) => {
	const urlPage = url.searchParams.get('page');

	if (browser) {
		if (urlPage) {
			sessionStorage.setItem(STORAGE_KEY, urlPage);
		} else {
			const savedPage = sessionStorage.getItem(STORAGE_KEY);
			if (savedPage && savedPage !== '1') {
				redirect(307, `?page=${savedPage}`);
			}
		}
	}

	return data;
};
