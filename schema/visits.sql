-- Portfolio visits, unique visitors, and active-user tracking schema (D1 / SQLite)

CREATE TABLE IF NOT EXISTS SiteCounters (
  site TEXT PRIMARY KEY,
  total INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS SiteVisitors (
  site TEXT NOT NULL,
  visitor_hash TEXT NOT NULL,
  first_seen INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  PRIMARY KEY (site, visitor_hash)
);

CREATE INDEX IF NOT EXISTS idx_site_visitors_last_seen
  ON SiteVisitors(site, last_seen);
