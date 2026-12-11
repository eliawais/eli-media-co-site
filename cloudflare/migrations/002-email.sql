CREATE TABLE IF NOT EXISTS lead_email_alerts (
  lead_id TEXT PRIMARY KEY NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  available_at TEXT NOT NULL,
  sent_at TEXT
);
CREATE INDEX IF NOT EXISTS lead_email_alerts_due ON lead_email_alerts(available_at, lead_id)
  WHERE sent_at IS NULL;
CREATE TRIGGER IF NOT EXISTS lead_email_alert_after_insert
AFTER INSERT ON leads
BEGIN
  INSERT INTO lead_email_alerts (lead_id, available_at) VALUES (NEW.id, NEW.created_at);
END;
