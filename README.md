# Eli Media Co. portfolio

The public site is [eli-media-co.pages.dev](https://eli-media-co.pages.dev/). The former Workers and GitHub Pages addresses redirect to it.

## Source and deployment

- `index.html` holds the portfolio, CSS, and browser JavaScript.
- `cloudflare/pages/_worker.js` forwards requests from the Pages project to the Worker through the `PORTFOLIO` service binding.
- `cloudflare/worker.mjs` serves the portfolio and handles `POST /api/contact`.
- `cloudflare/leads.sql` and `cloudflare/leads-backup.sql` initialize the two D1 databases.
- GitHub stores the source. A commit does not publish to Cloudflare by itself.

The deployed Worker is `eli-media-co`. Its module upload uses `cloudflare/worker.mjs` as the main module and the root `index.html` as a `text/plain` module. The binding names are `LEADS` (eli-media-leads), `LEADS_BACKUP` (eli-media-leads-backup), and `CONTACT_LIMIT` (8 requests per 60 seconds per key and Cloudflare location). The scheduled trigger `*/15 * * * *` retries any backup writes that are pending. The Pages project uses a direct upload with an empty asset manifest and `cloudflare/pages/_worker.js` as `_worker.js`. It only needs redeployment when its routing code or Pages settings change. Deploy changes to `index.html` and `cloudflare/worker.mjs` to the Worker.

## Contact inquiries

Open Cloudflare's D1 dashboard, choose `eli-media-leads`, then open Studio and the `leads` table. Each inquiry has a submission ID, timestamp, contact fields, requested service, and message. The form acknowledges the saved primary row. A separate D1 database holds the backup, and `backed_up_at` in the primary marks a successful copy. D1 Time Travel provides point-in-time recovery within the account's retention window. There is no public inquiry listing or automatic email notification.

## Portfolio media

The `LONG`, `SHORTS` and `ADS` arrays in `index.html` control what appears under Selected work. Set `stream` to a Cloudflare Stream customer URL ending in the video UID or set `mp4` to a direct HTTPS file. An optional `poster` overrides the default cover. A `drive` entry uses a public Google Drive file ID. Use only authorized client footage, results, and testimonials. Cover requests start as cards approach the viewport. The player starts when a visitor selects a video.
