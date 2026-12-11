const encoder = new TextEncoder();

function senderUrl(env) {
  if (!env.GMAIL_ALERT_SECRET || env.GMAIL_ALERT_SECRET.length < 32 || !env.GMAIL_ALERT_URL) return null;
  const url = URL.parse(env.GMAIL_ALERT_URL);
  if (url?.origin !== "https://script.google.com" || !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) ||
      url.username || url.password || url.search || url.hash) return null;
  return url;
}

async function signedNotice(id, secret) {
  const time = Math.floor(Date.now() / 1000);
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" },
    false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, encoder.encode(id + "." + time));
  const signature = Array.from(new Uint8Array(bytes), (v) => v.toString(16).padStart(2, "0")).join("");
  return { id, time, signature };
}

async function sendAlert(env, url, id) {
  const now = new Date();
  const lease = new Date(now.getTime() + 10 * 60 * 1000).toISOString();
  const claimed = await env.LEADS.prepare(
    "UPDATE lead_email_alerts SET available_at = ? WHERE lead_id = ? AND sent_at IS NULL " +
    "AND available_at <= ? RETURNING lead_id",
  ).bind(lease, id, now.toISOString()).first();
  if (!claimed) return;

  const signal = AbortSignal.timeout(18_000);
  let response = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(await signedNotice(id, env.GMAIL_ALERT_SECRET)), redirect: "manual", signal,
  });
  if (response.status === 302 || response.status === 303) {
    const redirect = URL.parse(response.headers.get("Location") ?? "");
    if (redirect?.origin !== "https://script.googleusercontent.com") throw new Error("Unexpected email redirect");
    response = await fetch(redirect, { redirect: "error", signal });
  }
  if (!response.ok || (await response.json()).sent !== true) throw new Error("Email was not acknowledged");
  await env.LEADS.prepare("UPDATE lead_email_alerts SET sent_at = ? WHERE lead_id = ? AND available_at = ?")
    .bind(new Date().toISOString(), id, lease).run();
}

export async function notifyNewLead(env, id) {
  const url = senderUrl(env);
  if (url) await sendAlert(env, url, id);
}

export async function retryLeadAlerts(env) {
  const url = senderUrl(env);
  if (!url) return;
  const { results } = await env.LEADS.prepare(
    "SELECT lead_id FROM lead_email_alerts WHERE sent_at IS NULL AND available_at <= ? ORDER BY available_at LIMIT 5",
  ).bind(new Date().toISOString()).all();
  const batch = await Promise.allSettled(results.map(({ lead_id }) => sendAlert(env, url, lead_id)));
  if (batch.some((result) => result.status === "rejected")) throw new Error("Some email alerts still need retry");
}
