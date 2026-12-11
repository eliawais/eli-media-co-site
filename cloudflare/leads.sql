CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT NOT NULL,
  backed_up_at TEXT
);
CREATE INDEX IF NOT EXISTS leads_pending_backup ON leads (created_at, id)
  WHERE backed_up_at IS NULL;
