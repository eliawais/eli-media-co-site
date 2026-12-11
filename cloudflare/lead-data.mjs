export const leadFields = [
  "name", "email", "phone", "service", "message", "company", "budget", "deadline", "reference_links",
];
export const statuses = ["New", "Replied", "Quoted", "Closed"];
export const leadId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const columns = ["id", "created_at", ...leadFields, "status", "status_version"];
const insert = "INSERT INTO leads (" + columns.join(", ") + ") VALUES (" +
  columns.map(() => "?").join(", ") + ") ON CONFLICT(id) ";

export function insertLead(db, lead) {
  return db.prepare(insert + "DO NOTHING").bind(...columns.map((key) => lead[key]));
}

function copyToBackup(db, lead) {
  const copiedFields = [...leadFields, "status", "status_version"];
  const change = "DO UPDATE SET " + copiedFields.map((key) => key + " = excluded." + key).join(", ") +
    " WHERE excluded.status_version >= leads.status_version";
  return db.prepare(insert + change).bind(...columns.map((key) => lead[key]));
}

function markCopied(db, lead, time) {
  return db.prepare(
    "UPDATE leads SET backed_up_at = ? WHERE id = ? AND status_version = ? AND backed_up_at IS NULL",
  ).bind(time, lead.id, lead.status_version);
}

export async function backupLead(env, lead) {
  await copyToBackup(env.LEADS_BACKUP, lead).run();
  await markCopied(env.LEADS, lead, new Date().toISOString()).run();
}

export async function retryBackups(env) {
  const { results } = await env.LEADS.prepare(
    "SELECT * FROM leads WHERE backed_up_at IS NULL ORDER BY created_at, id LIMIT 50",
  ).all();
  if (!results.length) return;

  await env.LEADS_BACKUP.batch(results.map((lead) => copyToBackup(env.LEADS_BACKUP, lead)));
  const now = new Date().toISOString();
  await env.LEADS.batch(results.map((lead) => markCopied(env.LEADS, lead, now)));
}
