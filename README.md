# Eli Media Co. portfolio

[Eli Awais, video editor](https://eliawais.website/), presents selected client work and editing examples at Eli Media Co.

* [Short-form editing for Reels, TikTok and YouTube Shorts](https://eliawais.website/short-form-video-editor)
* [AI UGC video ads](https://eliawais.website/ai-ugc-ads)
* [AI video editing](https://eliawais.website/ai-video-editing)

The Pages origin is [eli-media-co.pages.dev](https://eli-media-co.pages.dev/). The custom domain serves the public portfolio through Cloudflare.

## Source and deployment

`cloudflare/seo.mjs` runs separately as `eli-portfolio-seo`. It updates the homepage HTML and serves the three service pages, robots.txt and both sitemap formats. Keep the sample videos in sync with `assets/portfolio.js` and check the homepage links after changing the service cards.

- `index.html` holds the portfolio and CSS. `assets/portfolio.js` contains the cached browser JavaScript.
- `cloudflare/pages/_worker.js` forwards requests from the Pages project to the Worker through the `PORTFOLIO` service binding.
- `cloudflare/worker.mjs` serves the portfolio and handles `POST /api/contact`.
- `cloudflare/inbox.mjs` serves the private lead inbox through its separate Worker. `cloudflare/backup.mjs` and `cloudflare/backup-client.js` handle encrypted exports and offline recovery.
- `cloudflare/leads.sql` and `cloudflare/leads-backup.sql` initialize the two D1 databases. Apply `cloudflare/migrations/001-intake.sql` to both and `cloudflare/migrations/002-email.sql` to the primary.
- GitHub stores the source. A commit does not publish to Cloudflare by itself.

The deployed Worker is `eli-media-co`. Its module upload uses `cloudflare/worker.mjs` as the main module and the root `index.html` as a `text/plain` module. The binding names are `LEADS` (eli-media-leads), `LEADS_BACKUP` (eli-media-leads-backup), and `CONTACT_LIMIT` (8 requests per 60 seconds per key and Cloudflare location). The scheduled trigger `*/15 * * * *` retries any backup writes that are pending. The Pages project uses a direct upload with an empty asset manifest and `cloudflare/pages/_worker.js` as `_worker.js`. It only needs redeployment when its routing code or Pages settings change. Upload `cloudflare/worker.mjs`, `cloudflare/lead-data.mjs`, `cloudflare/lead-alerts.mjs`, `cloudflare/request-body.mjs`, `index.html`, and `assets/portfolio.js` to the portfolio Worker. Upload the HTML and browser JS as `text/plain` module parts. Upload `cloudflare/inbox.mjs`, `cloudflare/lead-data.mjs`, `cloudflare/request-body.mjs`, `cloudflare/backup.mjs`, and `cloudflare/backup-client.js` to `eli-media-inbox` (upload `backup-client.js` as `text/plain`) with `LEADS`, `LEADS_BACKUP`, and `OWNER_EMAIL` bindings.

Keep `TURNSTILE_SECRET` as a Worker secret. `index.html` contains the public Turnstile site key. The public form uses two per-IP rate limits. Repeated submissions need a Turnstile token that the Worker verifies before it writes to D1. If inline scripts in `index.html` change, update their SHA-256 hashes in the Worker's Content Security Policy. If `assets/portfolio.js` changes, update its version query in `index.html` and the matching `scriptVersion` in `cloudflare/worker.mjs` to the first 16 characters of its SHA-256 hex digest.

## Contact inquiries

Open the [private lead inbox](https://eli-media-inbox.muhammadawaisj30.workers.dev/) and request a one-time code using the owner's email. Use the status filters and save an inquiry as New, Replied, Quoted, or Closed. The public form collects optional company, USD budget range, deadline, and reference links in addition to the contact information and brief.

The primary D1 database stores inquiries. The second D1 database backs up submissions and later status changes. The 15-minute scheduled trigger retries pending copies. D1 Time Travel provides an additional recovery window. Owners can also view raw leads in the primary database's D1 Studio.

## Encrypted lead backups

Open **Backups** from the private inbox to download an encrypted snapshot. Choose a unique passphrase and save it somewhere separate from the backup. The browser encrypts the snapshot before download using AES-GCM and PBKDF2-SHA256. Download the offline recovery tool alongside the backup. It decrypts the file locally and can run independently of the site. Recovered JSON contains readable client details.

Snapshots include up to 1,000 inquiries. For a larger export, use D1 Studio. Review closed inquiries after 12 months as a starting point for an owner-approved retention policy and include both databases and outside copies when deciding what to remove.

## Configure Gmail notifications

The primary database queues one alert for every new lead. The Worker sends the alert in the background and retries delivery through its scheduled trigger. Gmail alerts contain a link to the private inbox and keep the client brief and contact data in Cloudflare.

1. Create a standalone Google Apps Script project in the Gmail account that should send the alerts. Copy `cloudflare/gmail/Gmail-alerts.gs` into `Code.gs`. Set the manifest to `cloudflare/gmail/appsscript.json` to declare the send-only scope explicitly.
2. Run `initializeAlerts` from the editor and approve MailApp access. In Project Settings → Script Properties, add `ALERT_TO` with the destination Gmail address. Copy the generated `GMAIL_ALERT_SECRET` into a secret of the same name in the `eli-media-co` Worker.
3. Deploy the script as a Web app, with **Execute as me** and **Who has access: Anyone** so the Worker can reach it. The script authenticates the signed request before using MailApp. Set the resulting `/exec` URL as `GMAIL_ALERT_URL` in the portfolio Worker's Variables and Secrets.
4. Submit a test inquiry, confirm it arrives in the owner's inbox, and remove the test inquiry from both databases.

## Portfolio media

The `LONG`, `SHORTS` and `ADS` arrays in `assets/portfolio.js` control what appears under Selected work. Use `featured: true` to include a video on the Featured tab and `mux` for a public Mux playback ID. Set `stream` to a Cloudflare Stream customer URL ending in the video UID or set `mp4` to a direct HTTPS file. An optional `poster` overrides the default cover. A `drive` entry uses a public Google Drive file ID. Use only authorized client footage, results, and testimonials. Cover requests start as cards approach the viewport. The player starts when a visitor selects a video.
