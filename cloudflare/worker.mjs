import portfolio from "../index.html";
import { notifyNewLead, retryLeadAlerts } from "./lead-alerts.mjs";
import { backupLead, insertLead, leadFields, leadId, retryBackups } from "./lead-data.mjs";

const requiredFields = ["name", "email", "phone", "service", "message"];
const budgets = new Set(["", "Under $500", "$500 to $1,499", "$1,500 to $2,999", "$3,000+", "Not sure yet"]);
const services = new Set([
  "Long-form video editing", "Short-form video editing", "Thumbnails", "Ads",
  "Growth Plan", "Authority Plan", "Starter Plan",
]);
const maxBytes = 24_000;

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
      typeof data.id !== "string" || !leadId.test(data.id) ||
      requiredFields.some((key) => typeof data[key] !== "string") ||
      leadFields.some((key) => data[key] != null && typeof data[key] !== "string")) {
    return null;
  }
  const lead = { id: data.id.toLowerCase(), status: "New", status_version: 0 };
  for (const key of leadFields) lead[key] = (data[key] ?? "").trim();
  if (!lead.name || lead.name.length > 120 || lead.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ||
      lead.phone.length > 40 || (lead.phone && !/^\+?[\d\s().-]{6,}$/.test(lead.phone)) ||
      !services.has(lead.service) || !lead.message || lead.message.length > 4000) {
    return null;
  }
  if (lead.company.length > 160) return { error: "Enter a company name under 160 characters." };
  if (!budgets.has(lead.budget)) return { error: "Select a budget range from the list." };
  if (lead.deadline) {
    const date = new Date(lead.deadline);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lead.deadline) ||
        Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== lead.deadline) {
      return { error: "Enter a valid deadline or leave it blank." };
    }
  }
  if (lead.reference_links) {
    const links = lead.reference_links.split(/\s+/).filter(Boolean);
    try {
      if (links.length > 5 || lead.reference_links.length > 2500) throw new Error();
      lead.reference_links = links.map((link) => {
        const url = new URL(link);
        if (!/^https?:\/\//i.test(link) || !["http:", "https:"].includes(url.protocol) ||
            url.username || url.password) throw new Error();
        return url.href;
      }).join("\n");
      if (lead.reference_links.length > 4000) throw new Error();
    } catch {
      return { error: "Enter up to five reference links starting with https:// or http://." };
    }
  }
  return lead;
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
  if (!lead || lead.error) return api(400, { error: lead?.error ?? "Check the form fields and try again." });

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
    const saved = await insertLead(env.LEADS, lead).run();
    if (!saved.meta.changes) {
      const existing = await env.LEADS.prepare("SELECT * FROM leads WHERE id = ?").bind(lead.id).first();
      if (!existing || leadFields.some((key) => lead[key] !== existing[key])) {
        return api(409, { error: "This submission ID has already been used." });
      }
      if (existing.backed_up_at) return api(200, { received: true });
      Object.assign(lead, existing);
    }

    ctx.waitUntil(backupLead(env, lead).catch(() => logFailure("lead_backup_deferred")));
    ctx.waitUntil(notifyNewLead(env, lead.id).catch(() => logFailure("lead_email_deferred")));
    return api(200, { received: true });
  } catch {
    logFailure("lead_write_failed");
    return api(503, { error: "Sending is temporarily unavailable. Please try again or email me directly." });
  }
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
    const tasks = [
      ["lead_backup_retry_failed", retryBackups(env)],
      ["lead_email_retry_failed", retryLeadAlerts(env)],
    ];
    const results = await Promise.allSettled(tasks.map(([, task]) => task));
    results.forEach((result, index) => { if (result.status === "rejected") logFailure(tasks[index][0]); });
    if (results.some((result) => result.status === "rejected")) throw new Error("Lead background work failed");
  },
};
