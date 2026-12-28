const DEFAULT_SITE = 'chhatreshkhatri.com';
const ONLINE_WINDOW_SECONDS = 120; // Consider visitor "online" if seen within last 2 minutes

export interface VisitsStats {
	site: string;
	total: number;
	unique: number;
	online: number;
}

function normalizeSite(raw: string | null): string {
	const cleaned = (raw ?? DEFAULT_SITE).trim().toLowerCase();
	return /^[a-z0-9.-]{1,100}$/.test(cleaned) ? cleaned : DEFAULT_SITE;
}

function normalizeVisitorId(raw: string | null): string | null {
	if (!raw) return null;
	const cleaned = raw.trim();
	return /^[a-zA-Z0-9_-]{8,128}$/.test(cleaned) ? cleaned : null;
}

async function computeVisitorHash(req: Request, site: string, salt: string, visitorId: string | null): Promise<string> {
	const identity = visitorId
		? `vid:${visitorId}`
		: `${req.headers.get('CF-Connecting-IP') ?? req.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ?? 'unknown'}|${req.headers.get('User-Agent') ?? 'unknown'}`;
	const data = new TextEncoder().encode(`${site}|${identity}|${salt}`);
	const digest = await crypto.subtle.digest('SHA-256', data);
	return Array.from(new Uint8Array(digest))
		.map((b) => b.toString(16).padStart(2, '0'))
		.join('');
}

async function readStats(db: D1Database, site: string, now: number): Promise<VisitsStats> {
	const cutoff = now - ONLINE_WINDOW_SECONDS;
	const [totalRes, uniqueRes, onlineRes] = await db.batch([
		db.prepare('SELECT total FROM SiteCounters WHERE site = ?').bind(site),
		db.prepare('SELECT COUNT(*) AS count FROM SiteVisitors WHERE site = ?').bind(site),
		db.prepare('SELECT COUNT(*) AS count FROM SiteVisitors WHERE site = ? AND last_seen >= ?').bind(site, cutoff),
	]);

	const totalRow = totalRes.results?.[0] as { total?: number } | undefined;
	const uniqueRow = uniqueRes.results?.[0] as { count?: number } | undefined;
	const onlineRow = onlineRes.results?.[0] as { count?: number } | undefined;

	return {
		site,
		total: Number(totalRow?.total ?? 0),
		unique: Number(uniqueRow?.count ?? 0),
		online: Number(onlineRow?.count ?? 0),
	};
}

export async function handleVisitsRoute(
	req: Request,
	env: Env,
	url: URL,
	baseHeaders: Record<string, string>
): Promise<Response> {
	const headers: Record<string, string> = {
		...baseHeaders,
		'Cache-Control': 'no-store',
	};

	if (!env.VISITS_SALT) {
		return new Response(JSON.stringify({ error: 'Server misconfigured' }), { status: 500, headers });
	}

	const site = normalizeSite(url.searchParams.get('site'));
	const now = Math.floor(Date.now() / 1000);

	if (req.method === 'GET' || req.method === 'HEAD') {
		const stats = await readStats(env.DB, site, now);
		return new Response(req.method === 'HEAD' ? null : JSON.stringify(stats), { status: 200, headers });
	}

	if (req.method === 'POST') {
		const isPing = url.searchParams.get('mode') === 'ping';
		const visitorId = normalizeVisitorId(url.searchParams.get('vid'));
		const visitorHash = await computeVisitorHash(req, site, env.VISITS_SALT, visitorId);

		const stmts: D1PreparedStatement[] = [];
		if (!isPing) {
			stmts.push(
				env.DB.prepare(
					`INSERT INTO SiteCounters (site, total) VALUES (?, 1)
					 ON CONFLICT(site) DO UPDATE SET total = total + 1`
				).bind(site)
			);
		}
		stmts.push(
			env.DB.prepare(
				`INSERT INTO SiteVisitors (site, visitor_hash, first_seen, last_seen)
				 VALUES (?, ?, ?, ?)
				 ON CONFLICT(site, visitor_hash) DO UPDATE SET last_seen = excluded.last_seen`
			).bind(site, visitorHash, now, now)
		);

		await env.DB.batch(stmts);
		const stats = await readStats(env.DB, site, now);
		return new Response(JSON.stringify(stats), { status: 200, headers });
	}

	headers['Allow'] = 'GET, POST, HEAD, OPTIONS';
	return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });
}
