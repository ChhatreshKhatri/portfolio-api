export function buildBaseHeaders(req: Request, allowedOriginsRaw?: string): Record<string, string> {
	const allowedOrigins = allowedOriginsRaw?.split(',').map((o) => o.trim()).filter(Boolean) ?? [];
	const requestOrigin = req.headers.get('Origin') ?? '';
	const isAllowedOrigin = allowedOrigins.includes('*') || (requestOrigin && allowedOrigins.includes(requestOrigin));

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};

	if (isAllowedOrigin) {
		headers['Access-Control-Allow-Origin'] = allowedOrigins.includes('*') ? '*' : requestOrigin;
		headers['Vary'] = 'Origin';
	}

	return headers;
}

export function handlePreflight(baseHeaders: Record<string, string>): Response {
	return new Response(null, {
		status: 204,
		headers: {
			...baseHeaders,
			'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
			'Access-Control-Allow-Headers': 'Content-Type, Accept',
			'Access-Control-Max-Age': '86400',
		},
	});
}
