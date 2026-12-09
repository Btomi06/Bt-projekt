import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	DATABASE_AUTH_TOKEN: { description: 'Authentication token for remote libSQL/Turso database.' },
	APP_URL: { description: 'Base URL of the application.' }
});