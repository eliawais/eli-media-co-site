import backupScript from "./backup-client.js";
import { leadFields } from "./lead-data.mjs";

const maxRecords = 1000;
const recordColumns = ["id", "created_at", ...leadFields, "status", "status_version"];
const recoveryForm = '<section><h2>Open a backup</h2>' +
  '<p>Unlock a copy to download a readable JSON file containing client details.</p>' +
  '<label for="backup-file">Encrypted backup file</label><input id="backup-file" type="file" accept=".json,application/json">' +
  '<label for="recover-pass">Backup passphrase</label><input id="recover-pass" type="password" autocomplete="off" maxlength="256">' +
  '<button type="button" id="recover-backup">Decrypt backup</button><p id="recover-status" role="status"></p></section>';
const backupStyle = ".backup-grid{display:grid;gap:1.15rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,23rem),1fr))}" +
  ".backup-grid section{padding:1.25rem;border-radius:1rem;border:1px solid #554638;background:#211d19;display:grid;align-content:start;gap:.65rem}" +
  ".backup-grid input{width:100%;border-radius:.4rem;border:1px solid #625449;background:#151310;color:inherit;padding:.6rem;font:inherit}" +
  ".backup-grid button{justify-self:start;margin-top:.15rem}.backup-grid a{justify-self:start}";

export function backupScreen() {
  const exportForm = '<section><h2>Create an encrypted backup</h2>' +
    '<p>Choose a unique passphrase and keep it separate from the downloaded file.</p>' +
    '<label for="export-pass">New backup passphrase</label><input id="export-pass" type="password" minlength="16" maxlength="256" autocomplete="new-password">' +
    '<label for="confirm-pass">Confirm passphrase</label><input id="confirm-pass" type="password" maxlength="256" autocomplete="new-password">' +
    '<button type="button" id="export-backup">Download encrypted backup</button><p id="export-status" role="status"></p>' +
    '<a href="/backups/recovery.html">Download the offline recovery tool</a></section>';
  return '<header><h1>Backups</h1><a href="/">Back to lead inbox</a></header><style>' + backupStyle +
    '</style><div class="backup-grid">' + exportForm + recoveryForm + '</div><script src="/backups/backup.js" defer></script>';
}

export function backupClientResponse(headers) {
  return new Response(backupScript, { headers: { ...headers, "Content-Type": "text/javascript; charset=utf-8" } });
}

export async function exportRows(request, env, headers) {
  if (request.headers.get("X-Eli-Backup") !== "1" || request.headers.get("Sec-Fetch-Site") === "cross-site") {
    return Response.json({ error: "Open Backups in the private inbox." }, { status: 403, headers });
  }
  const { results } = await env.LEADS.prepare(
    "SELECT " + recordColumns.join(", ") + " FROM leads ORDER BY created_at, id LIMIT ?",
  ).bind(maxRecords + 1).all();
  if (results.length > maxRecords) {
    return Response.json({ error: "Export exceeds the inbox download limit." }, { status: 413, headers });
  }
  return Response.json({
    format: "eli-media-leads-export", version: 1, created_at: new Date().toISOString(), leads: results,
  }, { headers });
}

export async function offlineRecovery(headers) {
  const source = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(backupScript));
  const hash = btoa(String.fromCharCode(...new Uint8Array(source)));
  const css = "html{color-scheme:dark}body{color:#f4eee7;background:#151310;font:16px/1.5 system-ui,sans-serif;margin:2rem auto;width:min(100% - 2rem,36rem)}a{color:#ffc18c}" +
    "button{border:0;border-radius:.4rem;background:#ffb264;color:#24150b;padding:.65rem;font:inherit;font-weight:650;cursor:pointer}" +
    backupStyle;
  const page = '<!doctype html><html lang="en"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-' + hash +
    '\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">' +
    '<title>Eli Media Co. Backup Recovery</title><style>' + css + '</style><main><h1>Backup recovery</h1>' +
    '<div class="backup-grid">' + recoveryForm + '</div></main><script>' + backupScript + '</script></html>';
  return new Response(page, { headers: {
    ...headers, "Content-Type": "text/html; charset=utf-8",
    "Content-Disposition": 'attachment; filename="eli-media-backup-recovery.html"',
  } });
}
