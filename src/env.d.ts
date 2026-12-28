// Secret / dashboard-managed bindings (never hardcoded in wrangler.jsonc)
interface Env {
	ALLOWED_ORIGINS: string;
	VISITS_SALT: string;
}
