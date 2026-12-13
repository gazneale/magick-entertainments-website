# Magick Entertainments Website (`magickentertainments.co.uk`)

Zero-build, fast-loading static website for **Magick Entertainments** (`/`) and **Tom Magick — Magician & Escape Artist** (`/tom-magick/`), hosted on **Cloudflare Workers + Static Assets** with native **Cloudflare Email Service** enquiry handling, designed for easy editing by hand or with AI assistants.

---

## 1. File Map

| Path | What It Does |
|---|---|
| `index.html` | Main **Magick Entertainments** page (PA & lighting, equipment hire stock list, kids' parties, party extras, weddings/corporate, illusion hire, reviews, FAQs, enquiry form) |
| `tom-magick/index.html` | Dark theatrical **Tom Magick** showcase (MAGICK UNLEASHED, escapology, close-up magic, gallery, show booking form) |
| `thanks/index.html` | Confirmation page shown after submitting either enquiry form |
| `404.html` | Branded page-not-found fallback |
| `css/base.css` | Shared red/black/white colour variables, typography, layout, forms, lightbox, mobile quick-contact bar, and `.reveal-band` scroll-reveal CSS |
| `css/main.css` | Magick Entertainments (`/`) page-specific styles |
| `css/tom-magick.css` | Tom Magick (`/tom-magick/`) dark theatrical overrides |
| `js/main.js` | Mobile menu toggle, "Enquire about this" dropdown pre-selection, and photo lightbox |
| `images/shared/` | Official logo (`magick-logo.png`, `magick-logo-header.png`), favicon, and social share preview (`og-share.jpg`) |
| `images/main/` | Real local JPEG photos for the main Magick Entertainments page |
| `images/tom-magick/` | Real local JPEG photos for the Tom Magick showcase page |
| `worker/index.mjs` | Cloudflare Worker handling `POST /api/enquire` (honeypot check, validation, sends enquiry email via Cloudflare Email Service, redirects to `/thanks/`) |
| `wrangler.jsonc` | Cloudflare Workers + Static Assets + `EMAIL` (`send_email`) binding & observability config |
| `_headers` | Cloudflare Static Assets security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) and asset cache rules |
| `.assetsignore` | Excludes non-public files (`worker/`, `tests/`, `docs/`, `wrangler.jsonc`, `README.md`) from static asset uploads |

---

## 2. Quick Local Preview

No build tools or `npm install` needed to preview the static pages. From this folder, run:

```bash
python3 -m http.server 8080
```

Then open:
- Main site: `http://localhost:8080/`
- Tom Magick page: `http://localhost:8080/tom-magick/`

To run the automated site and Worker tests (requires Node.js):

```bash
node --test tests/*.test.mjs
```

---

## 3. Contact Details & Media Notes

### A. Contact Details
Phone &amp; WhatsApp are wired to **`07511 572422`** (`tel:+447511572422` and `https://wa.me/447511572422`) and email to **`tigglaves@live.co.uk`**. To change them in the future, update **`index.html`**, **`tom-magick/index.html`**, **`thanks/index.html`**, and **`wrangler.jsonc`** (`ENQUIRY_TO_EMAIL` + `send_email[0].destination_address`) together.

### B. Swapping Photos
- Store all photos locally inside `images/main/`, `images/tom-magick/`, or `images/shared/` as compressed **WebP** or **JPEG** (`< 250 KB` for hero/reveal images, `< 120 KB` for cards/gallery).
- **Never hotlink Facebook photo URLs** (`fbcdn.net`)—they expire and break.

### C. Optional YouTube Showreel
In `tom-magick/index.html`, search for `<!-- EDIT: SHOWREEL VIDEO -->`, uncomment the `<iframe>` block, and replace `VIDEO_ID` with Tom's YouTube video ID.

---

## 4. Guide for Tom's AI Assistants

When asking an AI assistant to update this site, point it to this `README.md` and keep these rules:

- **Editable markers:** Look for `<!-- EDIT: CONTACT DETAILS -->`, `<!-- EDIT: SERVICES -->`, `<!-- EDIT: EQUIPMENT HIRE STOCK -->`, `<!-- EDIT: ILLUSION HIRE LIST -->`, `<!-- EDIT: ILLUSION HIRE PRICING -->`, `<!-- EDIT: REVIEWS -->`, `<!-- EDIT: GALLERY -->`, `<!-- EDIT: SHOWS -->`, and `<!-- EDIT: SHOWREEL VIDEO -->`.
- **Shared contact info lives in 4 files:** Whenever updating phone, WhatsApp, or destination email (`tigglaves@live.co.uk`), update `index.html`, `tom-magick/index.html`, `thanks/index.html`, and `wrangler.jsonc` (plus `worker/index.mjs` fallback contact links).
- **Brand colours live in `css/base.css` (`:root`):** Strictly red (`#D41C24` / `#FF5B62`), black (`#09090C` / `#141419`), and white (`#F8F8F6` / `#FFFFFF`).
- **Do not break the scroll-reveal effect:** The `.reveal-band` photo reveal relies on `position: sticky` + `overflow: clip`. Never change `overflow-x: clip` on `body` or `overflow: clip` on `.reveal-aperture` to `overflow: hidden`, and never use `background-attachment: fixed`.
- **Keep Cloudflare enquiry form attributes intact:** Keep `method="POST"`, `action="/api/enquire"`, the hidden `<input name="form-name">`, and the accessible `bot-field` honeypot on both `<form>` elements.
- **Keep service dropdown parity:** Every `data-enquire-service="..."` button must match an exact `<option value="...">` in that page's `<select name="service">`.

---

## 5. Cloudflare Hosting, DNS & Email Setup (`magickentertainments.co.uk`)

Everything runs on **Cloudflare's Free Plan** (Workers Static Assets, DNS, SSL, and Email Routing / verified-destination sending):

1. **Create / Sign in to Tom's Cloudflare Account** at `https://dash.cloudflare.com`.
2. **Move `magickentertainments.co.uk` DNS from Fasthosts to Cloudflare (Free Plan):**
   - In Cloudflare Dashboard → **Add a domain** → enter `magickentertainments.co.uk` → choose the **Free** plan.
   - Cloudflare will give you **two nameservers** (e.g. `xxx.ns.cloudflare.com` and `yyy.ns.cloudflare.com`).
   - In **Fasthosts** → Domain management for `magickentertainments.co.uk` → **Name Servers** → switch to custom nameservers and enter Cloudflare's two nameservers. *(Your domain stays registered and billed at Fasthosts; Cloudflare just handles DNS for free.)*
3. **Enable Cloudflare Email Routing & Verify `tigglaves@live.co.uk` (Required for Enquiry Forms):**
   - In Cloudflare Dashboard → select `magickentertainments.co.uk` → **Email** → **Email Routing** → **Enable Email Routing** (Cloudflare adds the MX/SPF DNS records automatically).
   - Go to **Destination addresses** → add **`tigglaves@live.co.uk`** → click the verification link sent to `tigglaves@live.co.uk`.
   - *(Optional bonus)* Under **Routing rules**, create `info@magickentertainments.co.uk` → forward to `tigglaves@live.co.uk` so Tom gets a working branded domain email for free!
4. **Deploy Automatically from GitHub via Cloudflare Workers Builds:**
   - In Cloudflare Dashboard → **Compute (Workers) → Workers & Pages → Create → Import a repository** → connect GitHub and select `gazneale/magick-entertainments-website`.
   - Leave **Build command** blank; keep **Deploy command** as `npx wrangler deploy` (Cloudflare reads `wrangler.jsonc` automatically).
   - Production branch: `main` (merges to `main` go live automatically; `draft` stays un-deployed unless preview builds are enabled).
5. **Attach `magickentertainments.co.uk` & `www.magickentertainments.co.uk`:**
   - Open the `magick-entertainments-website` Worker → **Settings → Domains & Routes → Add → Custom Domain**.
   - Add `magickentertainments.co.uk` and `www.magickentertainments.co.uk` — Cloudflare creates the DNS records and free HTTPS certificates automatically (no CNAME conflict errors!).
6. **Test Both Forms Live:**
   - Submit a test enquiry on `/` and `/tom-magick/` and confirm redirect to `/thanks/` and email delivery to `tigglaves@live.co.uk`.
