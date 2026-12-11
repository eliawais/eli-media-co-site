# Eli Media Co. — portfolio website

Portfolio site for **Eli Awais / Eli Media Co.**, a video editor and motion designer (short-form, UGC ads, YouTube long-form, motion graphics).

This README is a handoff for whoever deploys and maintains the site, whether a person or an AI assistant.

---

## 1. What this is

- A **static, single-page website**. Everything is in **`index.html`**: HTML, CSS (in `<style>`) and JavaScript (in `<script>`).
- **No build step, no framework, no npm, no server.** Upload `index.html` and it works.
- External resources, loaded by URL:
  - Google Fonts: Plus Jakarta Sans, DM Serif Display, Public Sans, JetBrains Mono
  - Lenis smooth scroll (`cdn.jsdelivr.net/npm/lenis@1.1.18`)
  - Video covers and players, served from **Google Drive** (`drive.google.com/thumbnail` and `/file/d/<id>/preview`)
- **Backend:** none, except the contact form (see section 4).

```
portfolio-site/
├── index.html   ← the whole site
└── README.md    ← this file
```

---

## 2. Deploy

Pick one host. All of them are free for this site.

### Option A: Netlify (recommended, because the contact form works with no extra service)
1. Create a GitHub repo, for example `eli-media-co-site`, and push these files to the repo root.
2. In Netlify, go to **Add new site → Import from Git** and pick the repo.
   - Build command: **(leave empty)**
   - Publish directory: **`.`** (repo root)
3. Deploy. The site goes live at `<name>.netlify.app`.
4. Turn on the contact form. Netlify finds it automatically because of `data-netlify="true"` on the form.
   - In `index.html`, set `var FORM_ENDPOINT="/";` (section 3), commit, and push.
   - In the Netlify dashboard, go to **Forms → contact → Form notifications** and add an email notification to `muhammadawaisj30@gmail.com`.
5. Custom domain, later: **Domain management → Add a domain**, then follow the DNS steps.

### Option B: Cloudflare Pages or Vercel
- Connect the GitHub repo. Framework preset **None**, build command empty, output directory **`/`** (root).
- The form needs an external service. Create a free **Formspree** form and put its URL in `FORM_ENDPOINT`, for example `https://formspree.io/f/xxxxxxx`.

### Option C: GitHub Pages
- Repo **Settings → Pages → Deploy from branch → `main` / root**.
- For the form, use Formspree, the same as option B.

---

## 3. Settings (edit these, nothing else needed)

Open `index.html` and search for **`/* ===== EDIT HERE =====`**. All settings are plain JavaScript variables right below it, plus a few further down in the same script.

| Variable | Current value | What it does |
|---|---|---|
| `EMAIL` | `muhammadawaisj30@gmail.com` | Email shown in Contact, used by the copy button and the mailto fallback |
| `FORM_ENDPOINT` | `""` | `""` = form opens the visitor's email app with the message filled in. `"/"` on Netlify = Netlify Forms. A Formspree URL = Formspree. |
| `PHOTO` | `""` | File name of Eli's photo placed next to `index.html` (for example `"eli.jpg"`). Empty shows an "EA" monogram. |
| `LONG` | 9 videos | Long-form tab. Each entry: `{drive:"<Google Drive file id>", title:"…", meta:"…"}` |
| `SHORTS` | 6 videos | Shorts tab (vertical videos) |
| `ADS` | 12 videos | Ads & UGC tab (vertical videos) |
| `TESTIMONIALS` | `[]` | Client reviews. **While empty, the Testimonials section and its menu link are hidden.** Entry: `{name, role, quote, rating:"5.0", photo:""}` |
| `WA_NUMBER` | `""` | WhatsApp number, digits only with country code (for example `923001234567`). Empty hides the floating WhatsApp button. |
| `WA_TEXT` | prefilled | First WhatsApp message |
| `INSTAGRAM` | `""` | Full Instagram profile URL. Empty hides the Instagram icon. |
| `SOCIALS` | LinkedIn + Instagram | Social icons in Contact and footer. Entries with an empty URL are skipped. |

**Google Drive videos:** each file must be shared as **"Anyone with the link → Viewer"**, or its cover and player stay blank. The ID is the part after `/file/d/` in a share link.

**Pricing, FAQ, services, process and about text** are plain HTML in the body. Search for `id="pricing"`, `id="faq"` and so on.

---

## 4. Contact form

- Fields: name, email, phone (optional), "What do you need?" (custom dropdown), message, plus a hidden honeypot (`contact_ref`) against spam.
- On submit, the script validates the fields, then:
  - with `FORM_ENDPOINT` empty, opens a `mailto:` link to `EMAIL` with everything filled in;
  - with `FORM_ENDPOINT` set, POSTs URL-encoded data to that URL, including `form-name=contact` for Netlify. It retries quietly if the network drops.
- A success animation ("Message received") shows either way.

---

## 5. Rules for whoever edits this

- **Testimonials must be real reviews of Eli's work.** Do not invent, paraphrase or reuse reviews from any other site. With no real reviews yet, leave the list empty and the section stays hidden.
- Keep the stats in the "Numbers from real projects" section accurate. They come from Eli's resume (11M+ views, 150+ videos, 68% AVD on founder shorts, 3.2M views on a skincare launch).
- Only show client videos Eli has permission to show.
- No secrets go in this file. It's public. Form services and analytics use public IDs only.

---

## 6. Launch checklist

- [ ] Pushed to GitHub and deployed (Netlify recommended)
- [ ] `FORM_ENDPOINT` set and a test message received by email
- [ ] All Drive videos shared publicly; every cover loads on the live site
- [ ] `INSTAGRAM` filled in (optional: `WA_NUMBER`)
- [ ] Photo added (`PHOTO`), when available
- [ ] Real testimonials added, when available
- [ ] Custom domain connected, when bought
- [ ] Checked on a phone and in light mode (sun/moon button in the menu)
- [ ] Live URL added to the resume, LinkedIn and Upwork
