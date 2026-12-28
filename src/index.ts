import { buildBaseHeaders, handlePreflight } from './lib/cors';
import { handlePageRoute } from './routes/pages';
import { handleVisitsRoute } from './routes/visits';

export default {
	async fetch(req, env): Promise<Response> {
		try {
			const url = new URL(req.url);
			const baseHeaders = buildBaseHeaders(req, env.ALLOWED_ORIGINS);

			if (req.method === 'OPTIONS') {
				return handlePreflight(baseHeaders);
			}

			if (url.pathname === '/visits') {
				return handleVisitsRoute(req, env, url, baseHeaders);
			}

			return handlePageRoute(req, url.pathname, baseHeaders);
		} catch (error) {
			console.error('Error processing request:', error);
			return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			});
		}
	},
} satisfies ExportedHandler<Env>;
