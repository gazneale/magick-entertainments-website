# Magick Entertainments Website — Design Document

**Date:** 2026-12-10
**Domain:** `magickentertainments.co.uk`
**Hosting & Workflow:** GitHub repository → Netlify (free tier, zero-build static deploy)
**Primary Contact Email:** `Info@magickentertainments.co.uk`
**Service Area:** Sheffield, Rotherham & South Yorkshire (plus wider UK by arrangement)

---

## 1. Intent & Why

Magick Entertainments (operating since 2014) currently runs primarily off two separate Facebook pages (`facebook.com/magickentertainments` and `facebook.com/tommagickescapeartist`) with no central website. Those two pages serve contrasting audiences:

1. **Magick Entertainments** — a broad local event-services supplier covering PA/sound & lighting hire/installations, children's parties & discos, party extras (candyfloss, popcorn, glitter tattoos), wedding/corporate packages, and B2B professional illusion hire.
2. **Tom Magick — Magician & Escape Artist** — a darker, theatrical performance brand focused on close-up magic, stage illusions (*MAGICK UNLEASHED*), and physical escapology stunts (box/water escapes, UKEA Mick Hanzlik Award winner).

**Why this design exists:**
- Give potential clients a credible, fast-loading home at `magickentertainments.co.uk` that converts visitors into enquiries via **email form, phone call, or WhatsApp**.
- Resolve the brand tone clash by using a **two-page site**: an approachable, versatile main page (`/`) for Magick Entertainments' full event-hire and party offering, plus a dedicated darker theatrical showcase page (`/tom-magick/`) inside the same site for Tom's magic and escapology.
- Keep ongoing running costs at **£0/month** on Netlify's free tier and make the codebase clean and simple enough to hand over to Tom (via files + a shared GitHub repo) so both Gaz and Tom—and Tom's AI assistants—can edit copy, photos, prices, and listings in the future without fighting a build pipeline.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Frictionless enquiries:** Every visitor on desktop or mobile can reach out within one click via an on-page email enquiry form (routing to `Info@magickentertainments.co.uk`), a tap-to-call button, or a tap-to-WhatsApp button.
- **Clear two-page separation with seamless crossover:** Visitors landing on `/` immediately see the full Magick Entertainments offering plus a strong spotlight into `/tom-magick/`; visitors landing directly on `/tom-magick/` get a dedicated theatrical showcase with an easy link back to `/` for PA, party extras, or illusion hire.
- **Surface existing trust signals:** Prominently display Equity & First Act insurance, full DBS checks, PAT-tested equipment, and real 100%-recommended Facebook customer reviews.
- **Zero-friction AI & GitHub handoff:** Plain, readable HTML/CSS/JS files with clear comment markers and an editing guide so Tom or any AI assistant can safely update phone numbers, photos, prices, or illusions.
- **Strong local SEO & link previews:** Clean semantic markup, local Sheffield/South Yorkshire metadata, and Open Graph tags so links shared on Facebook and WhatsApp look professional.

### Non-Goals
- Online checkout, instant calendar booking, or payment processing (all bookings remain individually quoted with a booking fee).
- A CMS, database, user login dashboard, or custom backend server.
- Hosting a live self-maintained event ticket calendar (link out to Facebook and Skiddle for upcoming public show dates).
- Individual sub-pages for every hire item or illusion (keep Illusion Hire concise in one section on `/`).

### Anti-Goals (Failure Modes to Avoid)
- **Tone whiplash:** Making `/` feel too dark or intimidating for parents booking a 6-year-old's birthday party, OR making `/tom-magick/` feel like a bright kids' party page.
- **"AI-generated" visual & copy clichés:** No purple/cyan neon gradients, no frosted glassmorphism blobs, no excessive rounded SaaS pill badges, no floating decorative emoji icons, and no generic filler copy (*"Elevate your event"*, *"Unleash seamless magic"*). Keep the layout sharp, grounded, theatrical, and straight-talking—like a real UK touring magic & events brand.
- **Slow or janky mobile experience:** No heavy JS animation libraries, no `background-attachment: fixed` (which breaks/zooms on iOS Safari), no unoptimized huge hero assets, and no desktop-only fixed-width strips.
- **Stale site content:** Hard-coding expiring event dates or outdated prices without flagging them clearly (notably, Magick Entertainments announced a price update taking effect 1 January 2027).
- **Brittle dependencies:** Introducing bundlers, npm packages, or frameworks that fail or need upgrading a year from now when Tom asks an AI assistant to swap a photo.
- **Hotlinking Facebook images:** Facebook CDN URLs expire; all imagery must live locally in `images/` inside the repository.

---

## 3. Constraints

- **Hosting:** Netlify free tier connected to Gaz's GitHub repository (Tom added as collaborator), custom domain `magickentertainments.co.uk` with automatic HTTPS.
- **Form backend:** Netlify Forms free tier (up to 100 submissions/month, static HTML detection via `data-netlify="true"`, honeypot spam protection, email notifications forwarded to `Info@magickentertainments.co.uk`).
- **Stack:** Zero-build static HTML5, modern CSS (with custom properties), and minimal vanilla JavaScript. No Node.js build step required to preview or deploy.
- **Assets & details not publicly available on Facebook (must be handled cleanly via placeholders until Tom/Gaz supply them):**
  - **Phone & WhatsApp number:** Not listed publicly on either Facebook page. Build with clearly marked placeholder tokens (`[PHONE_DISPLAY]`, `[PHONE_TEL]`, `[WHATSAPP_NUMBER]`) documented in `README.md` so they can be swapped globally in seconds before DNS cutover.
  - **Photography & Logo:** Real high-res photos (lighting/PA rigs, kids' parties, fun food machines, illusion props, Tom's stage/escape/editorial shots, and the Tom Magick / Magick Entertainments logos) will need to be dropped into `images/`. Until supplied, build with clean styled placeholder frames/SVGs with exact recommended aspect ratios and filenames documented in `README.md`.
  - **Optional Video/Social Links:** Publicly verified links include Facebook (`magickentertainments`, `tommagickescapeartist`), Skiddle (`skiddle.com/brands/magick-entertainments/`), and TikTok (`@tommagick7`). YouTube showreel embed is optional and left cleanly commented/ready to drop in if Tom wants video embedded.

---

## 4. Approaches Considered & Selected

| Approach | Summary | Trade-offs | Status |
|---|---|---|---|
| **Option 1: Zero-Build Plain HTML, Modern CSS & Vanilla JS + Netlify Forms** | `index.html`, `tom-magick/index.html`, shared base CSS + page theme CSS, minimal `main.js`, local `images/`, Netlify Forms. | **Pros:** Zero build tools or dependencies to break; instant browser preview; easiest possible format for Tom's AI assistants; £0/month on Netlify. **Cons:** Shared header/footer/contact details appear in two HTML files (minor duplication for a 2-page site). | **Selected (User Choice)** |
| **Option 2: Astro Static Site + Central Data File + Netlify Forms** | Shared Astro components (`Navbar`, `Footer`, `EnquiryForm`) fed by one `src/data/site.js`, built to static HTML on Netlify. | **Pros:** Single source of truth for contact details and lists; built-in image optimization; scales easily to 10+ pages. **Cons:** Requires Node/npm toolchain and framework maintenance over time for future AI edits. | Rejected |
| **WordPress / Website Builders / SSR Frameworks** | Hosted builders or full-stack JS frameworks. | Monthly fees, platform lock-in, or heavy complexity that works against £0 Netlify hosting and direct AI file editing. | Ruled Out |

---

## 5. Site Architecture & Content Plan

### 5.1 URL & File Structure *(Design Call)*

Using directory-based `index.html` paths gives clean URLs on Netlify (`/tom-magick/`, `/thanks/`) without needing fragile rewrite rules:

```text
/
├── index.html                  # Magick Entertainments main page (/)
├── tom-magick/
│   └── index.html              # Tom Magick showcase page (/tom-magick/)
├── thanks/
│   └── index.html              # Post-enquiry confirmation page (/thanks/)
├── 404.html                    # Branded 404 fallback page
├── css/
│   ├── base.css                # Reset, typography, layout utilities, shared components
│   ├── main.css                # Magick Entertainments theme & section styles
│   └── tom-magick.css          # Tom Magick dark theatrical theme overrides
├── js/
│   └── main.js                 # Mobile menu, FAQ accordion, lightbox, form pre-fill
├── images/
│   ├── shared/                 # Logo, favicon, Open Graph social preview image
│   ├── main/                   # PA/lighting, kids party, fun food, illusion hire photos
│   └── tom-magick/             # Hero portrait, escape box, stage finale, promo shots
├── netlify.toml                # Security headers, cache rules, clean redirects
├── robots.txt                  # Search engine directives
├── sitemap.xml                 # Sitemap for magickentertainments.co.uk
└── README.md                   # Handoff & AI-assistant editing guide + Netlify launch steps
```

---

### 5.2 Page 1: Magick Entertainments (`/`)

**Role:** Primary approachable event-services hub for Sheffield & South Yorkshire, showcasing all hire, party, and event services while spotlighting Tom Magick.

1. **Sticky Navigation Bar**
   - Brand name/logo: **Magick Entertainments**
   - Links: `Services`, `Illusion Hire`, `Gallery`, `Reviews`, `FAQs`, `Enquire`
   - Distinct highlighted nav button: **Tom Magick →** (`/tom-magick/`)
   - Quick desktop CTA button (`Get a Quote` / Call) + responsive mobile menu toggle.

2. **Hero Section**
   - Headline: **Making Every Event Magical** *(from Magick Entertainments' own branding)*
   - Supporting copy: Event entertainment, PA & lighting hire, children's parties, fun food extras, and professional illusion hire across Sheffield, Rotherham & South Yorkshire since 2014.
   - Primary CTA: **Request a Quote** (scrolls smoothly to `#enquire`)
   - Secondary CTAs: **Call Now** + **WhatsApp Us**
   - Compact trust bar directly beneath: `Equity & First Act Insured` · `Full DBS Checked` · `PAT Tested Equipment` · `100% Recommended on Facebook`.

3. **Tom Magick Feature Spotlight Band**
   - Visually distinct dark-accented feature strip contrasting cleanly with the main page, bridging visitors who want headline live magic & escapology.
   - Highlights Tom Magick — Illusionist & Escape Artist, **MAGICK UNLEASHED**, close-up & stage magic, dangerous box/water escapes, and UKEA **Mick Hanzlik Award** winner.
   - Strong CTA button: **Explore Tom Magick →** (`/tom-magick/`).

4. **Core Services (`#services`)**
   Four structured service cards, each with a concise description, bullet highlights, and an **"Enquire about this"** button that scrolls to `#enquire` and pre-selects that service in the form:
   - **PA, Sound & Lighting Hire / Installations** — Venue PA systems & lighting rigs (e.g., Skylight Sheffield), live event sound engineering, digital mixing, and event disco lighting.
   - **Children's Parties & Discos** — Action-packed 2-hour children's parties combining magic tricks, party games, discos, and character appearances (such as Spider-Man).
   - **Party Extras & Fun Food** — Cotton candy / candyfloss machine, popcorn machine, glitter tattoos, and event add-ons.
   - **Weddings, Corporate & Bespoke Packages** — Tailored entertainment and technical setups quoted individually to fit the venue, guest list, and schedule.

5. **Professional Illusion Hire (`#illusion-hire`)**
   - Clearly framed for fellow magicians, theatres, schools, and stage productions.
   - **Available Illusions:** Lazer Levitation · Chair Levitation · Cube Zag Illusion · Crystal Metamorphosis · Spikes Through Arm (Mini Illusion) *(clearly comment-marked in HTML for easy additions/removals)*.
   - **Pricing Display *(Design Call)*:** Default to *"Quote on Enquiry"* across general event services so prices never go stale, while showing clearly marked guide notes for Illusion Hire (*"Guide rates: small illusions from £50, large from £130+, £100 deposit — contact us for current 2027 availability & quotes"*), wrapped in a dedicated `<!-- EDIT: ILLUSION HIRE PRICING -->` block so Tom can adjust or hide numbers in seconds.
   - **Hire Requirements (Transparency & Filtering):** Valid photo ID required (security & insurance), signed **NDA** protecting illusion methods (no filming/sharing/explaining secrets), and signed hire agreement with contents checklist.
   - CTA button: **Enquire About Illusion Hire** (pre-selects `Professional Illusion Hire` in `#enquire`).

6. **Event & Equipment Gallery (`#gallery`)**
   - Responsive photo grid showcasing PA/lighting setups, disco rigs, kids' party fun, fun food extras, and stage production shots, with click-to-enlarge accessible lightbox.

7. **Customer Reviews & Safety Credentials (`#reviews`)**
   - Highlighted real quotes from Magick Entertainments' 6 Facebook recommendations (100% recommend):
     - *Kelly Steemson:* "...kept 36 under 10's amazed for 2 hours doing various tricks and games. Highly recommended."
     - *Jade Louise Sharn Cooper:* Booked Tom as Spider-Man for her son's 6th birthday — "he made my son's birthday... great with my son and my daughter."
     - *Candice Marie Wright:* "Absolutely fantastic. Brilliant entertainment, my children loved all his performances. Really well mannered."
     - *Caroline Glaves:* "Fab kids parties, disco and magic too."
   - Link to Facebook page for full reviews.
   - Dedicated **Peace of Mind / Venue Compliance** strip detailing **Equity** & **First Act Insurance**, **full in-date DBS checks** for all staff, and **up-to-date PAT test certificates** available for venues on request.

8. **Booking Info & FAQs (`#faqs`)**
   - Clean expandable `<details>` / accordion FAQ covering real published policies:
     - *How do I book and secure a date?* — Every event is quoted individually. A non-refundable booking fee secures your date (dates are held for 48 hours once quoted) and is deducted from the total, with the remaining balance due on arrival / event day.
     - *Where do you cover?* — Sheffield, Rotherham & South Yorkshire, with wider UK travel available by arrangement.
     - *Are you insured and DBS checked for schools/venues?* — Yes: insured through Equity and First Act Insurance, all staff hold full in-date DBS checks, and all electrical equipment is PAT tested.
     - *What is required for Illusion or Equipment Hire?* — Valid ID, a signed hire agreement with contents checklist, deposit, and (for illusions) a signed NDA to protect illusion methods.

9. **Enquiry & Contact Section (`#enquire`)**
   - Two-column layout:
     - **Direct Contact Card:** Prominent **Call** button (`tel:`), **WhatsApp** button (`https://wa.me/...` with pre-filled starter message), direct email (`Info@magickentertainments.co.uk`), service area, and links to Facebook & Skiddle.
     - **Email Enquiry Form (Netlify Forms):**
       - Form attributes: `name="magick-enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/thanks/"`
       - Fields: Full Name *(required)*, Email *(required)*, Phone / WhatsApp *(optional)*, Service Needed *(dropdown: PA, Sound & Lighting Hire; Children's Party & Disco; Party Extras; Wedding / Corporate Package; Professional Illusion Hire; Tom Magick — Magic & Escapology; Other)*, Event Date *(optional)*, Event Location / Venue *(optional)*, Details / Message *(required)*.
       - Note beneath submit button: *"Prefer to chat? Call or message us on WhatsApp directly."*

10. **Footer**
    - Magick Entertainments branding, links to `/` sections and `/tom-magick/`, `Info@magickentertainments.co.uk`, Facebook (`magickentertainments` & `tommagickescapeartist`), and Skiddle link.

---

### 5.3 Page 2: Tom Magick — Magician & Escape Artist (`/tom-magick/`)

**Role:** Moody, high-impact theatrical showcase for Tom Magick's live magic, grand illusions, and escapology, nested cleanly inside `magickentertainments.co.uk`.

1. **Sticky Navigation Bar (Dark Theme)**
   - Back link: `← Magick Entertainments` (`/`)
   - Brand mark: **TOM MAGICK**
   - Links: `Shows`, `Escapology`, `Gallery`, `Book Tom`
   - Quick Call / WhatsApp button.

2. **Theatrical Hero Section**
   - Full-width dark editorial/stage hero banner with subtle crimson/gold dramatic lighting accents.
   - Eyebrow: `SHEFFIELD MAGICIAN · ILLUSIONIST · ESCAPE ARTIST`
   - Headline: **TOM MAGICK**
   - Subheadline: Grand stage illusions, daring escapology stunts, and close-up magic—home of **MAGICK UNLEASHED**.
   - Credential badge: `UK Escape Artists (UKEA) · Mick Hanzlik Award Winner`
   - Primary CTA: **Book Tom** (`#book-tom`) · Secondary CTA: **See Photos & Clips** (`#gallery`).

3. **Performance Showcases (`#shows` & `#escapology`)**
   Three theatrical showcase blocks (each linking directly to `#book-tom` with show type pre-selected):
   - **MAGICK UNLEASHED — Grand Illusion Show:** *"Dark. Powerful. Unforgettable."* Full-scale boundary-pushing stage illusion show built for theatres, corporate events, festivals, and headline nights.
   - **Escapology & Stunt Performances:** High-stakes physical escapes including clear-box escapes, water escapes, and bespoke theatrical escape stunts.
   - **Close-Up Magic & Mini Stage Shows:** Interactive sleight-of-hand and high-impact mini stage performances for weddings, private events, live venue nights, and collaborative showcases.

4. **About & Credentials Strip**
   - Concise bio highlighting Tom's UKEA membership, winning the Mick Hanzlik Award (2022), theatrical collaborators/live shows, plus venue-ready reassurance (**Equity & First Act insured, DBS checked, PAT tested**).

5. **Gallery & Media (`#gallery`)**
   - Curated dark-themed photo grid (clear escape tank under blue light, cold-spark stage finale, monochrome editorial portrait, *MAGICK UNLEASHED* promo art) with lightbox zoom.
   - **Watch Online / Live Dates strip:** Clean links to Tom's Facebook (`tommagickescapeartist`), TikTok (`@tommagick7`), Skiddle events, and an optional commented video-embed slot ready for a YouTube showreel.

6. **Book Tom Section (`#book-tom`)**
   - Two-column contact block matching the main page's ease of use in the dark theatrical theme:
     - **Direct Contact:** Call, WhatsApp (with pre-filled *"Hi, I'd like to enquire about booking Tom Magick..."* message), and `Info@magickentertainments.co.uk`.
     - **Enquiry Form (Netlify Forms):** `name="tom-magick-enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/thanks/"`. Fields: Name, Email, Phone/WhatsApp, Show Type *(MAGICK UNLEASHED / Grand Illusions; Escapology Stunt / Show; Close-Up & Mini Stage Magic; Wedding / Corporate Show; Other)*, Event Date, Venue/Location, Message.

7. **Magick Entertainments Cross-Link Band + Footer**
   - Clean bridge back to the main page: *"Planning a full event? Explore PA & lighting hire, children's parties, fun food extras, and professional illusion hire at Magick Entertainments →"* (`/`).

---

### 5.4 Confirmation & Error Pages *(Design Call)*

- **`/thanks/` (`thanks/index.html`):** Shown immediately after either Netlify Form is submitted. Confirms the enquiry was sent to Magick Entertainments, notes expected response, shows the phone/WhatsApp buttons for urgent bookings, and offers links back to `/` and `/tom-magick/`.
- **`404.html`:** Clean branded page guiding lost visitors straight back to `/` or `/tom-magick/`.

---

## 6. Visual, UX & Technical Decisions

All visual & performance decisions below reflect the agreed **red, black, and white** brand palette, the **`matricksillusion.com` scroll-reveal photo inspiration**, anti-AI-cliché craft, and fast cross-device loading:

1. **Cohesive Red, Black & White Brand Palette (Matched to Logo):**
   - **Core Tokens:** Pure/Stage Black (`#0A0A0A`), Deep Charcoal (`#1A1A1D`), Signature Crimson Red (`#C41E24`, hover `#9E161B`), Crisp White (`#FFFFFF`), Off-White Surface (`#F5F5F5`), and neutral slate/grey hairline borders (`#E2E2E5` on light, `#2D2D33` on dark). Zero off-brand purple/gold/neon gradients.
   - **Magick Entertainments (`/`):** Clean, high-contrast **white & off-white** content sections framed by bold **black hero/header/footer** and **crimson red** action/callout bands. Welcoming and readable for parents booking kids' parties while sharp and credible for venues, corporate clients, and illusion hire.
   - **Tom Magick (`/tom-magick/`):** Full **stage-black & deep charcoal** dark presentation with bold **crimson red** action bands and stark **white** poster typography—high theatrical drama matching the red/black/white *"TOM MAGICK"* logo.
   - **Typography:** Bold condensed uppercase display headings (*Oswald* or *Anton* via minimal Google Fonts weights + `display=swap` + system fallback) paired with crisp, readable sans-serif body text (*Open Sans* or *Inter*). Feels like UK theatre/tour poster key art rather than a generic SaaS template.
   - **Sharp, Authentic Craft (No AI Slop):** Clean editorial/poster geometry (crisp edges or subtle `2px–4px` radii, solid high-contrast colour blocking, strong photographic framing, concise British English copy using Magick Entertainments' real wording).

2. **Pure-CSS Scroll-Reveal Photo Windows (Inspired by `matricksillusion.com`):**
   - Implemented using modern **GPU-composited CSS `position: sticky` + `overflow: clip` + `200lvh` runway** inside `@media (prefers-reduced-motion: no-preference)`—the exact reliable technique used on `matricksillusion.com`, with **zero JavaScript scroll listeners** and **no broken iOS `background-attachment: fixed`**:
     - Outer section (`height: clamp(320px, 55vh, 560px); position: relative;`) holds an aperture layer (`position: absolute; inset: 0; overflow: clip; contain: layout;`).
     - Inside sits a `calc(100% + 200lvh)` sticky track (`margin-top: -100lvh; overflow: clip;`) containing the full-bleed `<img>` pinned with `position: sticky; top: 0; height: 100lvh; width: 100%; object-fit: cover;`.
     - As the user scrolls down on desktop, tablet, or phone (using `lvh` to avoid mobile address-bar jitter), the photo smoothly reveals through the horizontal window like a rising stage curtain.
     - Automatically falls back to a clean static cropped banner under `prefers-reduced-motion: reduce`.
   - **Placement:**
     - On **`/`**: Used for the dramatic **Tom Magick Feature Spotlight** full-bleed window band (revealing a high-impact Tom Magick stage/illusion photo as visitors scroll past Services) so it acts as a showstopping visual bridge into `/tom-magick/`.
     - On **`/tom-magick/`**: Used for 1–2 full-bleed theatrical reveal bands (e.g., Tom inside the clear escape box / cold-spark stage finale with a crisp overlay quote or credential bar).

3. **Speed & All-Device Responsiveness:**
   - **Zero external JS libraries or CSS frameworks**—target tiny total page weight (HTML + CSS + JS under ~35 KB uncompressed before images).
   - **Responsive layout from `320px` phones through tablets (`768px`) to widescreen desktops (`1440px+`):** fluid CSS Grid/Flexbox, `clamp()` typography, generous tap targets (`>= 44px`), and no horizontal overflow.
   - **Image performance:** Local optimized WebP/JPEG files in `images/`, explicit `width`/`height` attributes to prevent layout shift (CLS), `fetchpriority="high"` on the hero image, and `loading="lazy"` + `decoding="async"` on all below-the-fold and gallery photos.
   - **Mobile Quick-Contact Bar:** Fixed bottom `Call · WhatsApp · Enquire` bar on small screens (`< 768px`) with safe-area padding (`env(safe-area-inset-bottom)`) so phone visitors can get in touch immediately.

4. **Interactive Behaviour (`js/main.js`, tiny vanilla JS):**
   - Responsive mobile navigation drawer with `aria-expanded`, focus management, and Escape-key close.
   - Service-card CTA click handler that scrolls to the enquiry form and pre-selects the matching dropdown option.
   - Lightweight, keyboard-accessible image lightbox (`Escape`, prev/next arrows, click-outside close) for both galleries.
   - Native `<details>` / `<summary>` FAQ items for zero-JS resilience.

5. **AI-Assistant-Friendly Editing Structure:**
   - Wrap key editable zones in unmistakable HTML comments (`<!-- EDIT: CONTACT DETAILS -->`, `<!-- EDIT: SERVICES -->`, `<!-- EDIT: ILLUSION HIRE LIST -->`, `<!-- EDIT: REVIEWS -->`, `<!-- EDIT: GALLERY -->`).
   - Ship a thorough `README.md` that acts as both a **Netlify/GitHub launch checklist** and an **AI editing handbook** (telling Tom's AI assistants exactly which files to edit when updating contact info, prices, illusions, or photos, and reminding them to update shared contact details in `index.html`, `tom-magick/index.html`, and `thanks/index.html`).

6. **SEO, Performance & Accessibility:**
   - `EntertainmentBusiness` / `LocalBusiness` JSON-LD schema on `/` (Sheffield & South Yorkshire) and `Person` / `PerformingGroup` JSON-LD on `/tom-magick/`.
   - Complete Open Graph & Twitter Card tags on both pages.
   - WCAG AA text contrast across both light and dark red/black/white sections, semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), and descriptive `alt` text.

---

## 7. Deployment & Handoff Flow

1. Initialize Git repository in this project folder and push to Gaz's GitHub repository; invite Tom as a collaborator.
2. Connect the GitHub repository to Netlify:
   - **Build command:** *(leave blank — zero build step)*
   - **Publish directory:** `.`
3. Configure **Netlify Forms** email notifications in Netlify Dashboard → *Forms → Form notifications*:
   - Send submissions from `magick-enquiry` and `tom-magick-enquiry` to `Info@magickentertainments.co.uk`.
4. Replace placeholder contact details (`[PHONE_DISPLAY]`, `[PHONE_TEL]`, `[WHATSAPP_NUMBER]`) and drop final approved photos into `images/`.
5. Connect `magickentertainments.co.uk` in Netlify Domain Management, update DNS records at the domain registrar, and enable automatic HTTPS.

---

## 8. What Is Left to the Builder

- Exact visual layout polish, spacing scale, card styling, hover transitions, and responsive CSS Grid/Flexbox implementation within the dual-theme palette.
- Lightweight inline SVG icons (phone, WhatsApp, email, checkmarks, shield/badge icons, arrows) to avoid icon-font bloat.
- Styled visual placeholder cards for `images/` slots (clearly displaying target dimensions and filename) so the site looks coherent immediately while waiting for real photography.
- Final micro-copy refinement strictly grounded in verified Magick Entertainments & Tom Magick facts.
- `netlify.toml` security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) and static asset caching rules.
