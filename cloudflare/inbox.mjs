import { backupScreen, backupClientResponse, exportRows, offlineRecovery } from "./backup.mjs";
import { backupLead, leadId, statuses } from "./lead-data.mjs";
import { BodyTooLarge, readLimitedText } from "./request-body.mjs";

const inbox = "https://eli-media-inbox.muhammadawaisj30.workers.dev";
const pageSize = 20;
const title = "Eli Media Co. Lead Inbox";
const securityHeaders = {
  "Cache-Control": "private, no-store",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-Robots-Tag": "noindex, nofollow",
};

function escape(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (char) => entities[char]);
}

function address(status, page) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));
  return "/" + (params.size ? "?" + params : "");
}

function dateLabel(value) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium", timeStyle: value.length > 10 ? "short" : undefined, timeZone: "Asia/Karachi",
  }).format(date);
}

function referenceLinks(value) {
  if (!value) return "";
  return value.split("\n").map((link) => {
    try {
      const url = new URL(link);
      if (!["http:", "https:"].includes(url.protocol)) return "";
      return '<li><a target="_blank" rel="noopener noreferrer" href="' +
        escape(url.href) + '">' + escape(url.href) + "</a></li>";
    } catch {
      return "";
    }
  }).join("");
}

function card(lead) {
  const details = [
    ["Email", '<a href="mailto:' + escape(encodeURIComponent(lead.email).replace(/%40/g, "@")) +
      '">' + escape(lead.email) + "</a>"],
    ["Phone", escape(lead.phone)],
    ["Budget", escape(lead.budget)],
    ["Deadline", escape(dateLabel(lead.deadline))],
  ].filter(([, value]) => value).map(([label, value]) =>
    "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>",
  ).join("");
  const refs = referenceLinks(lead.reference_links);
  const options = statuses.map((status) =>
    "<option" + (status === lead.status ? " selected" : "") + ">" + status + "</option>",
  ).join("");
  return '<article><div class="card-head"><div><h2>' + escape(lead.name) + '</h2><p class="meta">' +
    escape([lead.company, lead.service].filter(Boolean).join(" · ")) + '</p></div><time datetime="' +
    escape(lead.created_at) + '">' + escape(dateLabel(lead.created_at)) + ' PKT</time></div><dl>' + details +
    '</dl><p class="message">' + escape(lead.message) + "</p>" +
    (refs ? '<div class="refs"><h3>References</h3><ul>' + refs + "</ul></div>" : "") +
    '<form method="post" action="/leads/' + escape(lead.id) + '/status">' +
    '<input type="hidden" name="version" value="' + lead.status_version + '">' +
    '<label>Status <select name="status">' + options + '</select></label><button>Save status</button>' +
    '</form></article>';
}

function html(body, status = 200, headers = {}) {
  const css = "*,*:before,*:after{box-sizing:border-box}html{color-scheme:dark}body{font:16px/1.5 system-ui,sans-serif;background:#151310;color:#f4eee7;margin:0}main{width:min(100% - 2rem,60rem);margin:3rem auto}header,.card-head,nav,form,footer{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}h1,h2,h3,p,dd{margin:0}h1{font-size:clamp(2rem,7vw,3.25rem);line-height:1.05}h2{font-size:1.22rem}h3{font-size:1rem}article,.empty{border:1px solid #484038;background:#211d19;border-radius:1rem;padding:1.3rem;margin:0 0 1rem}.meta,time,dt{color:#c3b8aa;font-size:.9rem}header,nav,footer,.notice{margin-bottom:1.2rem}nav{justify-content:flex-start;gap:.4rem}nav a,button,select{border-radius:.45rem;border:1px solid #5e4c3e;padding:.45rem .7rem;background:#282019;color:#fff;font:inherit}nav a[aria-current],button{background:#ffb264;color:#24150b;border-color:#ffb264;font-weight:650}a{color:#ffc18c}button{cursor:pointer}form{justify-content:flex-start;margin-top:1.1rem}form label{display:flex;align-items:center;gap:.5rem}dl{display:flex;flex-wrap:wrap;gap:.9rem 1.5rem;margin:1rem 0}dd,.refs a,.message{overflow-wrap:anywhere}.message{white-space:pre-wrap}.refs{margin-top:1rem}.refs ul{padding-left:1.2rem;margin:.2rem 0}.notice{color:#ffd3ae}a:focus-visible,button:focus-visible,select:focus-visible{outline:2px solid #fff;outline-offset:3px}";
  return new Response("<!DOCTYPE html><html lang=\"en\"><meta charset=\"utf-8\">" +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title +
    "</title><style>" + css + "</style><body><main>" + body + "</main></body></html>", {
    status, headers: { ...securityHeaders, ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

function redirect(location) {
  return new Response(null, { status: 303, headers: { ...securityHeaders, Location: location } });
}

async function listLeads(url, env) {
  const status = statuses.includes(url.searchParams.get("status")) ? url.searchParams.get("status") : "";
  const rawPage = Number(url.searchParams.get("page") || 1);
  const page = Number.isInteger(rawPage) && rawPage > 0 && rawPage < 10_000 ? rawPage : 1;
  const base = "SELECT * FROM leads " + (status ? "WHERE status = ? " : "") +
    "ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?";
  const { results } = await env.LEADS.prepare(base)
    .bind(...(status ? [status] : []), pageSize + 1, (page - 1) * pageSize).all();
  const nav = ["", ...statuses].map((s) =>
    '<a href="' + escape(address(s, 1)) + '"' + (s === status ? ' aria-current="page"' : "") +
    ">" + (s || "All") + "</a>",
  ).join("");
  const flash = { saved: "Status saved.", conflict: "The status changed in another tab. Review the latest status and try again." };
  const result = url.searchParams.get("result");
  const note = Object.hasOwn(flash, result) ? flash[result] : "";
  const footer = (page > 1 ? '<a href="' + escape(address(status, page - 1)) + '">Previous page</a>' : "") +
    (results.length > pageSize ? '<a href="' + escape(address(status, page + 1)) + '">Next page</a>' : "");
  return html('<header><h1>Lead inbox</h1><div><a href="/backups">Backups</a> · <a href="/cdn-cgi/access/logout">Sign out</a></div></header>' +
    '<nav aria-label="Filter by status">' + nav + "</nav>" +
    (note ? '<p class="notice" role="status">' + note + "</p>" : "") +
    (results.length ? results.slice(0, pageSize).map(card).join("") : '<p class="empty">No inquiries to show.</p>') +
    (footer ? "<footer>" + footer + "</footer>" : ""));
}

async function updateStatus(request, env, ctx, id) {
  if (request.headers.get("Origin") !== inbox) return html("<h1>Request blocked</h1>", 403);
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/x-www-form-urlencoded") {
    return html("<h1>Invalid status request</h1>", 415);
  }
  let params;
  try {
    params = new URLSearchParams(await readLimitedText(request, 1024));
  } catch (error) {
    return html("<h1>Invalid status request</h1>", error instanceof BodyTooLarge ? 413 : 400);
  }
  const status = params.get("status");
  const version = Number(params.get("version"));
  if (!statuses.includes(status) || !/^\d+$/.test(params.get("version") ?? "") ||
      !Number.isSafeInteger(version) || version < 0) {
    return html("<h1>Invalid status</h1>", 400);
  }
  const lead = await env.LEADS.prepare(
    "UPDATE leads SET status = ?, status_version = status_version + 1, backed_up_at = NULL " +
    "WHERE id = ? AND status_version = ? AND status <> ? RETURNING *",
  ).bind(status, id, version, status).first();
  if (!lead) {
    const existing = await env.LEADS.prepare("SELECT status FROM leads WHERE id = ?").bind(id).first();
    if (!existing) return html("<h1>Inquiry unavailable</h1>", 404);
    return redirect(existing.status === status ? "/?result=saved" : "/?result=conflict");
  }
  ctx.waitUntil(backupLead(env, lead).catch(() => console.error("lead_status_backup_deferred")));
  return redirect("/?result=saved");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.origin !== inbox || !ctx.access || !env.OWNER_EMAIL) {
      return html("<h1>Sign-in required</h1>", 403);
    }
    const identity = await ctx.access.getIdentity().catch(() => null);
    if (identity?.email?.toLowerCase() !== env.OWNER_EMAIL.toLowerCase()) {
      return html("<h1>Access denied</h1>", 403);
    }
    try {
      if (url.pathname === "/" && request.method === "GET") return await listLeads(url, env);
      if (request.method === "GET" && url.pathname === "/backups") {
        const policy = securityHeaders["Content-Security-Policy"] + "; script-src 'self'; connect-src 'self'";
        return html(backupScreen(), 200, { "Content-Security-Policy": policy });
      }
      if (request.method === "GET" && url.pathname === "/backups/backup.js") return backupClientResponse(securityHeaders);
      if (request.method === "GET" && url.pathname === "/backups/rows") return await exportRows(request, env, securityHeaders);
      if (request.method === "GET" && url.pathname === "/backups/recovery.html") return await offlineRecovery(securityHeaders);
      const match = url.pathname.match(/^\/leads\/([^/]+)\/status$/);
      if (request.method === "POST" && match && leadId.test(match[1])) return await updateStatus(request, env, ctx, match[1]);
      return html("<h1>Page unavailable</h1>", 404);
    } catch {
      console.error("lead_inbox_request_failed");
      return html("<h1>Inbox temporarily unavailable</h1>", 503);
    }
  },
};
