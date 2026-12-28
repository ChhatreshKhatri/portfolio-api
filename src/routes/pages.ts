import dataJson from '../data/data.json';
import homeJson from '../data/home.json';
import aboutJson from '../data/about.json';
import projectsJson from '../data/projects.json';

const STATIC_ROUTES: Record<string, unknown> = {
	'/': dataJson.default ?? { message: 'Portfolio API' },
	'/home': homeJson,
	'/about': aboutJson,
	'/projects': projectsJson,
};

export function handlePageRoute(
	req: Request,
	pathname: string,
	baseHeaders: Record<string, string>
): Response {
	if (req.method !== 'GET' && req.method !== 'HEAD') {
		return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
			status: 405,
			headers: { ...baseHeaders, 'Cache-Control': 'no-cache', Allow: 'GET, HEAD, OPTIONS' },
		});
	}

	const payload = STATIC_ROUTES[pathname];
	const status = payload !== undefined ? 200 : 404;
	const body = payload !== undefined ? payload : { error: 'Not Found' };
	const cacheControl =
		status === 200 ? 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400' : 'no-cache';

	return new Response(req.method === 'HEAD' ? null : JSON.stringify(body), {
		status,
		headers: { ...baseHeaders, 'Cache-Control': cacheControl },
	});
}
