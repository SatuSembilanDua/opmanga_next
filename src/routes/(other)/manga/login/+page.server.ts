import { type Actions, fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const COOKIE_NAME = 'secret_unlocked';

export const load: PageServerLoad = ({ cookies }) => {
	const unlocked = cookies.get('secret_unlocked') === 'yes';
	if (unlocked) {
		redirect(303, '/manga');
	}
	return {
		title: 'Authentication'
	};
};

export const actions: Actions = {
	unlock: async ({ request, cookies }) => {
		const data = await request.formData();
		const password = data.get('password');

		if (password !== '192.168.1.1') {
			return fail(400, { error: 'Wrong password' });
		}

		cookies.set(COOKIE_NAME, 'yes', {
			path: '/manga', // only sent to /secret routes
			httpOnly: true, // JS can't read it
			sameSite: 'strict',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 60 * 60 * 24 // 1 day
		});

		return { success: true };
	}
};
