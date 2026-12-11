// Sends portfolio notifications to the designated owner.
const INBOX_URL = "https://eli-media-inbox.muhammadawaisj30.workers.dev/";
const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Run once from the editor to authorize MailApp and create the signing secret.
function initializeAlerts() {
  MailApp.getRemainingDailyQuota();
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty("GMAIL_ALERT_SECRET")) {
    const secret = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
    properties.setProperty("GMAIL_ALERT_SECRET", secret);
  }
}
function json_(sent) {
  return ContentService.createTextOutput(JSON.stringify({ sent: sent })).setMimeType(ContentService.MimeType.JSON);
}
function equal_(expected, given) {
  if (expected.length !== given.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}
function doPost(event) {
  const input = event && event.postData && event.postData.contents;
  if (typeof input !== "string" || input.length > 512) return json_(false);
  try {
    const notice = JSON.parse(input);
    if (!notice || typeof notice.id !== "string" || !UUID_V4.test(notice.id) ||
        !Number.isSafeInteger(notice.time) || Math.abs(Math.floor(Date.now() / 1000) - notice.time) > 300 ||
        typeof notice.signature !== "string" || !/^[a-f0-9]{64}$/.test(notice.signature)) return json_(false);

    const properties = PropertiesService.getScriptProperties();
    const secret = properties.getProperty("GMAIL_ALERT_SECRET");
    const to = properties.getProperty("ALERT_TO");
    if (!secret || secret.length < 32 || !to) return json_(false);
    const bytes = Utilities.computeHmacSha256Signature(notice.id + "." + notice.time, secret,
      Utilities.Charset.UTF_8);
    const hex = bytes.map((value) => (value & 255).toString(16).padStart(2, "0")).join("");
    if (!equal_(hex, notice.signature)) return json_(false);

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(7000)) return json_(false);
    try {
      const key = "sent_" + notice.id;
      if (properties.getProperty(key)) return json_(true);
      const time = Date.now();
      const expires = time - 3 * 24 * 60 * 60 * 1000;
      const entries = properties.getProperties();
      for (const name of Object.keys(entries)) {
        if (name.startsWith("sent_") && Number(entries[name]) < expires) properties.deleteProperty(name);
      }
      MailApp.sendEmail({
        to: to,
        subject: "New Eli Media Co. inquiry",
        body: "A new project brief has arrived.\n\nOpen your private lead inbox:\n" + INBOX_URL,
        name: "Eli Media Co. lead alerts",
      });
      properties.setProperty(key, String(time));
      return json_(true);
    } finally {
      lock.releaseLock();
    }
  } catch {
    return json_(false);
  }
}
