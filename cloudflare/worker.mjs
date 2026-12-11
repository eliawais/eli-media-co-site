import portfolio from "../index.html";

const fields = ["name", "email", "phone", "service", "message"];
const services = new Set([
  "Long-form video editing", "Short-form video editing", "Thumbnails", "Ads",
  "Growth Plan", "Authority Plan", "Starter Plan",
]);
const maxBytes = 24_000;
const idFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const insertLead = "INSERT INTO leads (id, created_at, name, email, phone, service, message) " +
  "VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING";

function api(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers },
  });
}

async function readBody(request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxBytes) {
    throw new Error("size");
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        throw new Error("size");
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

function normalize(data) {
  if (!data || typeof data !== "object" || Array.isArray(data) ||
      typeof data.id !== "string" || !idFormat.test(data.id) ||
      fields.some((key) => typeof data[key] !== "string")) {
    return null;
  }
  const lead = { id: data.id.toLowerCase() };
  for (const key of fields) lead[key] = data[key].trim();
  if (!lead.name || lead.name.length > 120 || lead.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ||
      lead.phone.length > 40 || (lead.phone && !/^\+?[\d\s().-]{6,}$/.test(lead.phone)) ||
      !services.has(lead.service) || !lead.message || lead.message.length > 4000) {
    return null;
  }
  return lead;
}

function boundInsert(db, lead) {
  return db.prepare(insertLead).bind(lead.id, lead.created_at, ...fields.map((key) => lead[key]));
}

async function backupLead(env, lead) {
  await boundInsert(env.LEADS_BACKUP, lead).run();
  await env.LEADS.prepare("UPDATE leads SET backed_up_at = ? WHERE id = ? AND backed_up_at IS NULL")
    .bind(new Date().toISOString(), lead.id).run();
}

function logFailure(event) {
  console.error(JSON.stringify({ event }));
}

async function submitLead(request, env, ctx) {
  if (request.method !== "POST") {
    return api(405, { error: "Method not allowed." }, { Allow: "POST" });
  }
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return api(403, { error: "Submit the form from the portfolio." });
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return api(415, { error: "Unsupported form format." });
  }

  let data;
  try {
    data = await readBody(request);
  } catch (error) {
    return error.message === "size"
      ? api(413, { error: "Please shorten your message." })
      : api(400, { error: "Invalid form data." });
  }
  if (data?.contact_ref) return api(400, { error: "Unable to submit this form." });
  const lead = normalize(data);
  if (!lead) return api(400, { error: "Check the form fields and try again." });

  try {
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) {
      const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
      if (!success) {
        return api(429, { error: "Too many attempts. Please try again in a minute." },
          { "Retry-After": "60" });
      }
    }

    lead.created_at = new Date().toISOString();
    const saved = await boundInsert(env.LEADS, lead).run();
    if (!saved.meta.changes) {
      const existing = await env.LEADS.prepare("SELECT * FROM leads WHERE id = ?").bind(lead.id).first();
      if (!existing || fields.some((key) => lead[key] !== existing[key])) {
        return api(409, { error: "This submission ID has already been used." });
      }
      if (existing.backed_up_at) return api(200, { received: true });
      lead.created_at = existing.created_at;
    }

    ctx.waitUntil(backupLead(env, lead).catch(() => logFailure("lead_backup_deferred")));
    return api(200, { received: true });
  } catch {
    logFailure("lead_write_failed");
    return api(503, { error: "Sending is temporarily unavailable. Please try again or email me directly." });
  }
}

async function retryBackups(env) {
  const { results } = await env.LEADS.prepare(
    "SELECT * FROM leads WHERE backed_up_at IS NULL ORDER BY created_at, id LIMIT 50",
  ).all();
  if (!results.length) return;

  // D1 batches are atomic. Mark the originals only after the second database commits.
  await env.LEADS_BACKUP.batch(results.map((lead) => boundInsert(env.LEADS_BACKUP, lead)));
  const now = new Date().toISOString();
  await env.LEADS.batch(results.map((lead) => env.LEADS
    .prepare("UPDATE leads SET backed_up_at = ? WHERE id = ? AND backed_up_at IS NULL")
    .bind(now, lead.id)));
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return submitLead(request, env, ctx);
    if (url.hostname === "eli-media-co.muhammadawaisj30.workers.dev" &&
        (request.method === "GET" || request.method === "HEAD")) {
      const destination = new URL("https://eli-media-co.pages.dev");
      destination.pathname = url.pathname;
      destination.search = url.search;
      return Response.redirect(destination, 308);
    }
    if (url.pathname === "/index.html") return Response.redirect(new URL("/" + url.search, url), 308);
    if (url.pathname !== "/") return new Response("Page not found", { status: 404 });
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    return new Response(request.method === "GET" ? portfolio : null, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
      },
    });
  },
  async scheduled(_event, env) {
    try {
      await retryBackups(env);
    } catch (error) {
      logFailure("lead_backup_retry_failed");
      throw error;
    }
  },
};
