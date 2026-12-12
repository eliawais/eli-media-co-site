import portfolio from "../index.html";
import portfolioScript from "../assets/portfolio.js";
import { BodyTooLarge, readLimitedText } from "./request-body.mjs";
import { notifyNewLead, retryLeadAlerts } from "./lead-alerts.mjs";
import { backupLead, insertLead, leadFields, leadId, retryBackups } from "./lead-data.mjs";

const requiredFields = ["name", "email", "phone", "service", "message"];
const budgets = new Set(["", "Under $500", "$500 to $1,499", "$1,500 to $2,999", "$3,000+", "Not sure yet"]);
const services = new Set([
  "Long-form video editing", "Short-form video editing", "Thumbnails", "Ads",
  "Growth Plan", "Authority Plan", "Starter Plan",
]);
const site = new URL("https://eliawais.website/");
const origins = new Set([site.origin, "https://www.eliawais.website", "https://eli-media-co.pages.dev"]);
const maxBytes = 32_000;
const scriptVersion = "0a4e9cef3b69f149";
const siteHeaders = {
  "Content-Security-Policy": "default-src 'none'; script-src 'self' https://challenges.cloudflare.com 'sha256-+MV/y/TERApesHqFGdK1xrNt4bPV7m6QgEfVG8a7Ir4=' 'sha256-LPsQWZZQ5yyw8TyqZtMG5jcdg5Zdlh89+2YJLXN7UDg=' 'sha256-Y6F9ZFfCujRBqQXGdXov1FMhpk396Q/6CTQmR8Ty4dw='; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https:; media-src 'self' blob: https:; frame-src https://challenges.cloudflare.com https://player.mux.com https://drive.google.com https://player.vimeo.com https://www.youtube.com https://*.cloudflarestream.com; connect-src 'self' https://vimeo.com https://challenges.cloudflare.com; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function api(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers },
  });
}

async function verifyContact(token, env, hostname) {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token }),
    signal: AbortSignal.timeout(6500),
    redirect: "error",
  });
  if (!response.ok) throw new Error("Security check unavailable");
  const result = await response.json();
  return result.success === true && result.hostname === hostname && result.action === "contact";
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
  if (!origins.has(new URL(request.url).origin) || request.headers.get("Origin") !== new URL(request.url).origin) {
    return api(403, { error: "Submit the form from the portfolio." });
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return api(415, { error: "Unsupported form format." });
  }

  let data;
  try {
    data = JSON.parse(await readLimitedText(request, maxBytes));
  } catch (error) {
    return error instanceof BodyTooLarge
      ? api(413, { error: "Please shorten your message." })
      : api(400, { error: "Invalid form data." });
  }
  if (data?.contact_ref) return api(400, { error: "Unable to submit this form." });
  const lead = normalize(data);
  if (!lead || lead.error) return api(400, { error: lead?.error ?? "Check the form fields and try again." });
  const token = data.turnstile_token;
  if (token != null && (typeof token !== "string" || !token || token.length > 2048)) {
    return api(400, { error: "The security check was invalid. Please try again." });
  }

  try {
    const key = request.headers.get("CF-Connecting-IP") || "unknown";
    const allowed = await env.CONTACT_LIMIT.limit({ key });
    if (!allowed.success) {
      return api(429, { error: "Too many attempts. Please try again in a minute." },
        { "Retry-After": "60" });
    }

    if (token) {
      if (!env.TURNSTILE_SECRET) throw new Error("Security check unavailable");
      if (!await verifyContact(token, env, new URL(request.url).hostname)) {
        return api(403, { error: "The security check expired or was unsuccessful. Please try again." });
      }
    } else if (!(await env.CONTACT_QUICK_LIMIT.limit({ key })).success) {
      return api(429, { code: "verification_required", error: "A security check is needed before sending." });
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

// Only the public portfolio IDs can be requested, in two fixed sizes.
const covers = new Set([...portfolioScript.matchAll(/\bdrive:\s*"([\w-]+)"/g)].map(m => m[1]));
async function coverResponse(url, method, ctx) {
  const m = url.pathname.match(/^\/covers\/([\w-]+)\/(480|800)$/);
  if (!m || !covers.has(m[1])) return new Response(null, { status: 404 });
  const key = new Request(new URL(url.pathname, url.origin));
  const cache = caches.default;
  let res = await cache.match(key);
  if (!res) {
    try {
      const img = await fetch("https://lh3.googleusercontent.com/d/" + m[1] + "=w" + m[2], {signal: AbortSignal.timeout(2500)});
      const type = (img.headers.get("Content-Type") || "").split(";")[0];
      if (!img.ok || !/^image\/(jpeg|png|webp|avif)$/i.test(type)) throw new Error("Unavailable cover");
      res = new Response(img.body, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400, s-maxage=604800", "X-Content-Type-Options": "nosniff" } });
      ctx.waitUntil(cache.put(key, res.clone()).catch(() => {}));
    } catch { return new Response(null, {status: 502, headers: {"Cache-Control":"no-store"}}); }
  }
  return method === "HEAD" ? new Response(null, {headers: res.headers}) : res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return submitLead(request, env, ctx);
    const readable = request.method === "GET" || request.method === "HEAD";
    if (!origins.has(url.origin) && readable) {
      const destination = new URL(site);
      destination.pathname = url.pathname;
      destination.search = url.search;
      return Response.redirect(destination, 308);
    }
    if (url.pathname === "/index.html" && readable) return Response.redirect(new URL("/" + url.search, url.origin), 308);
    if (readable && url.pathname.startsWith("/covers/")) return coverResponse(url, request.method, ctx);
    if (url.pathname !== "/" && url.pathname !== "/assets/portfolio.js") {
      return new Response("Page not found", { status: 404, headers: siteHeaders });
    }
    if (!readable) {
      return new Response("Method not allowed", { status: 405, headers: { ...siteHeaders, Allow: "GET, HEAD" } });
    }

    const isScript = url.pathname === "/assets/portfolio.js";
    const immutable = isScript && url.searchParams.get("v") === scriptVersion;
    return new Response(request.method === "HEAD" ? null : isScript ? portfolioScript : portfolio, {
      headers: {
        ...siteHeaders,
        "Content-Type": isScript ? "text/javascript; charset=utf-8" : "text/html; charset=utf-8",
        "Cache-Control": immutable ? "public, max-age=31536000, immutable" : isScript ? "no-cache" : "public, max-age=300",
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
