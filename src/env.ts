import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_APP_NAME: {
		public: true
	},
	PUBLIC_APP_DESCRIPTION: {
		public: true
	},
	ITEMS_PER_PAGE: {
		schema: (value) => {
			return Number(value);
		}
	},
	DATABASE_URL: { description: 'The database connection string.' }
});
