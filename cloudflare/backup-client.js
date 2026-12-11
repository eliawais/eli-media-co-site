(() => {
  "use strict";

  const format = "eli-media-leads-backup";
  const iterations = 600000;
  const maxFileBytes = 24 * 1024 * 1024;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const aad = encoder.encode(format + ":1");
  const byId = (id) => document.getElementById(id);

  function encode(bytes) {
    let raw = "";
    for (let i = 0; i < bytes.length; i += 8192) {
      raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(raw);
  }

  function decode(value) {
    return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  }

  async function derive(password, salt, usage) {
    const input = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations },
      input, { name: "AES-GCM", length: 256 }, false, [usage],
    );
  }

  function download(contents, name) {
    const url = URL.createObjectURL(new Blob([contents], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function setup(buttonId, passId, statusId, work) {
    const button = byId(buttonId);
    if (!button) return;
    const pass = byId(passId);
    const status = byId(statusId);
    button.addEventListener("click", async () => {
      if (!pass.value || button.disabled) {
        status.textContent = "Enter your backup passphrase first.";
        pass.focus();
        return;
      }
      button.disabled = true;
      status.textContent = "Working…";
      try {
        status.textContent = await work(pass.value);
        pass.value = "";
      } catch (error) {
        status.textContent = error.message || "Couldn’t complete this action.";
      } finally {
        button.disabled = false;
      }
    });
  }

  setup("export-backup", "export-pass", "export-status", async (password) => {
    if (password.length < 16 || password.length > 256) throw new Error("Use a passphrase of 16 to 256 characters.");
    if (password !== byId("confirm-pass").value) throw new Error("The passphrases don’t match.");
    const result = await fetch("/backups/rows", { cache: "no-store", headers: { "X-Eli-Backup": "1" } });
    if (result.status === 413) throw new Error("This inbox exceeds the download size limit. Use a D1 export.");
    if (!result.ok || !result.headers.get("Content-Type")?.includes("application/json")) {
      throw new Error("Couldn’t load the inbox snapshot. Sign in again and retry.");
    }

    const snapshot = await result.json();
    if (!Array.isArray(snapshot.leads)) throw new Error("The inbox snapshot was incomplete.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await derive(password, salt, "encrypt");
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, additionalData: aad },
      key, encoder.encode(JSON.stringify(snapshot)),
    );
    const envelope = { format, version: 1, salt: encode(salt), iv: encode(iv), ciphertext: encode(new Uint8Array(ciphertext)) };
    download(JSON.stringify(envelope), "eli-media-leads-" + snapshot.created_at.slice(0, 10) + ".encrypted.json");
    byId("confirm-pass").value = "";
    return "Encrypted backup downloaded with " + snapshot.leads.length + " inquiries.";
  });

  setup("recover-backup", "recover-pass", "recover-status", async (password) => {
    if (password.length > 256) throw new Error("Check your backup passphrase.");
    const file = byId("backup-file").files[0];
    if (!file || file.size > maxFileBytes) throw new Error("Select an encrypted backup under 24 MB.");
    let snapshot;
    try {
      const envelope = JSON.parse(await file.text());
      if (envelope.format !== format || envelope.version !== 1 ||
          typeof envelope.salt !== "string" || envelope.salt.length !== 24 ||
          typeof envelope.iv !== "string" || envelope.iv.length !== 16 ||
          typeof envelope.ciphertext !== "string") throw new Error();
      const salt = decode(envelope.salt);
      const iv = decode(envelope.iv);
      if (salt.length !== 16 || iv.length !== 12) throw new Error();
      const key = await derive(password, salt, "decrypt");
      const plaintext = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv, additionalData: aad }, key, decode(envelope.ciphertext),
      );
      snapshot = JSON.parse(decoder.decode(plaintext));
      if (snapshot.format !== "eli-media-leads-export" || snapshot.version !== 1 || !Array.isArray(snapshot.leads)) {
        throw new Error();
      }
    } catch {
      throw new Error("Couldn’t unlock this backup. Check your passphrase and file.");
    }
    download(JSON.stringify(snapshot, null, 2), "eli-media-leads-recovered.json");
    return "Recovered " + snapshot.leads.length + " inquiries in a readable JSON file.";
  });
})();
