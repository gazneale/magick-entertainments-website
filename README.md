# Magick Entertainments Website (`magickentertainments.co.uk`)

Zero-build, fast-loading static website for **Magick Entertainments** (`/`) and **Tom Magick — Magician & Escape Artist** (`/tom-magick/`), designed for free Netlify hosting and easy editing by hand or with AI assistants.

---

## 1. File Map

| Path | What It Does |
|---|---|
| `index.html` | Main **Magick Entertainments** page (PA & lighting, kids' parties, party extras, weddings/corporate, illusion hire, reviews, FAQs, enquiry form) |
| `tom-magick/index.html` | Dark theatrical **Tom Magick** showcase (MAGICK UNLEASHED, escapology, close-up magic, gallery, show booking form) |
| `thanks/index.html` | Confirmation page shown after submitting either enquiry form |
| `404.html` | Branded page-not-found fallback |
| `css/base.css` | Shared red/black/white colour variables, typography, layout, forms, lightbox, mobile quick-contact bar, and `.reveal-band` scroll-reveal CSS |
| `css/main.css` | Magick Entertainments (`/`) page-specific styles |
| `css/tom-magick.css` | Tom Magick (`/tom-magick/`) dark theatrical overrides |
| `js/main.js` | Mobile menu toggle, "Enquire about this" dropdown pre-selection, and photo lightbox |
| `images/shared/` | Logo mark, favicon, and social link preview image (`og-share.svg`) |
| `images/main/` | Photos for the main Magick Entertainments page |
| `images/tom-magick/` | Photos for the Tom Magick showcase page |
| `netlify.toml` | Netlify publish settings (`publish = "."`), security headers, and asset caching |

---

## 2. Quick Local Preview

No build tools or `npm install` needed. From this folder, run:

```bash
python3 -m http.server 8080
```

Then open:
- Main site: `http://localhost:8080/`
- Tom Magick page: `http://localhost:8080/tom-magick/`

To run the automated site checks (requires Node.js):

```bash
node --test tests/*.test.mjs
```

---

## 3. Pre-Launch Checklist (Before Going Live)

### A. Replace Phone & WhatsApp Placeholders
Search and replace these 3 placeholder tokens across **`index.html`**, **`tom-magick/index.html`**, and **`thanks/index.html`**:

- `[PHONE_DISPLAY]` → Human-readable UK number, e.g. `07700 900123`
- `[PHONE_TEL]` → Dialable format with no spaces, e.g. `+447700900123`
- `[WHATSAPP_NUMBER]` → International digits only (no `+`, no spaces, no leading `0`), e.g. `447700900123`

### B. Swap Placeholder SVGs for Real Photos
All placeholder images currently live in `images/` as lightweight `.svg` files showing their subject and recommended dimensions.

1. Export/compress your real photos as **WebP** or **JPEG** (aim for `< 250 KB` per hero/reveal photo and `< 120 KB` per card/gallery photo).
   - Hero & scroll-reveal photos: `1600 × 900` (landscape 16:9)
   - Service cards, illusion hire & gallery photos: `1200 × 800` (landscape 3:2)
   - Social share card (`og-share`): `1200 × 630` (JPEG/PNG recommended for Facebook/WhatsApp link previews)
2. Save them into `images/main/`, `images/tom-magick/`, and `images/shared/`, then update the matching `src="..."` and `data-lightbox-src="..."` filenames in `index.html` and `tom-magick/index.html`.
3. **Never hotlink Facebook photo URLs** (`fbcdn.net`)—they expire and break. Always store photos inside `images/`.

### C. Optional YouTube Showreel
In `tom-magick/index.html`, search for `<!-- EDIT: SHOWREEL VIDEO -->`, uncomment the `<iframe>` block, and replace `VIDEO_ID` with Tom's YouTube video ID.

---

## 4. Guide for Tom's AI Assistants

When asking an AI assistant to update this site, point it to this `README.md` and keep these rules:

- **Editable markers:** Look for `<!-- EDIT: CONTACT DETAILS -->`, `<!-- EDIT: SERVICES -->`, `<!-- EDIT: EQUIPMENT HIRE STOCK -->`, `<!-- EDIT: ILLUSION HIRE LIST -->`, `<!-- EDIT: ILLUSION HIRE PRICING -->`, `<!-- EDIT: REVIEWS -->`, `<!-- EDIT: GALLERY -->`, `<!-- EDIT: SHOWS -->`, and `<!-- EDIT: SHOWREEL VIDEO -->`.
- **Shared contact info lives in 3 files:** Whenever updating phone, WhatsApp, or email (`Info@magickentertainments.co.uk`), update `index.html`, `tom-magick/index.html`, and `thanks/index.html` together.
- **Brand colours live in `css/base.css` (`:root`):** Strictly red (`#C41E24`), black (`#0A0A0A` / `#1A1A1D`), and white (`#FFFFFF` / `#F5F5F5`).
- **Do not break the scroll-reveal effect:** The `.reveal-band` photo reveal relies on `position: sticky` + `overflow: clip`. Never change `overflow-x: clip` on `body` or `overflow: clip` on `.reveal-aperture` to `overflow: hidden`, and never use `background-attachment: fixed`.
- **Keep Netlify Forms attributes intact:** Do not remove `data-netlify="true"`, `netlify-honeypot="bot-field"`, `action="/thanks/"`, or the hidden `<input name="form-name">` on either `<form>`.
- **Keep service dropdown parity:** Every `data-enquire-service="..."` button must match an exact `<option value="...">` in that page's `<select name="service">`.

---

## 5. GitHub, Netlify & `magickentertainments.co.uk` Launch Steps

1. **Push to GitHub & Share:**
   - Create a repository on GitHub, push this folder, and invite Tom as a collaborator (*Settings → Collaborators*).
2. **Deploy Free on Netlify:**
   - Sign in to Netlify → **Add new site → Import an existing project → GitHub** → pick the repo.
   - Leave **Build command** blank and confirm **Publish directory** is `.` (Netlify reads `netlify.toml` automatically).
   - Every push to `main` on GitHub automatically updates the live site.
3. **Turn On Netlify Forms Email Notifications:**
   - In Netlify Dashboard, go to **Forms** (you will see `magick-enquiry` and `tom-magick-enquiry` detected automatically after the first deploy).
   - Open **Form notifications → Add notification → Email notification**.
   - Set **Email to notify** to `Info@magickentertainments.co.uk` for both forms.
   - Send a live test enquiry from both `/` and `/tom-magick/` to verify email delivery and the `/thanks/` confirmation page.
4. **Connect `magickentertainments.co.uk`:**
   - In Netlify Dashboard, go to **Domain management → Add a domain** → enter `magickentertainments.co.uk`.
   - Point your domain registrar's DNS records to Netlify (either using Netlify DNS nameservers or the apex `A` record + `www` `CNAME` Netlify displays).
   - Once DNS propagates, Netlify automatically provisions free HTTPS/SSL.
