# Magick Entertainments Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast, zero-build, two-page static website for Magick Entertainments (`/`) and Tom Magick (`/tom-magick/`) on `magickentertainments.co.uk` with Netlify Forms, Call/WhatsApp contact, pure-CSS scroll-reveal photo bands, and an AI-assistant-friendly handoff guide for GitHub + Netlify deployment.

**Architecture:** Plain HTML5, modern CSS (with custom properties across a shared `base.css` and page-specific `main.css` / `tom-magick.css`), and a single tiny vanilla JS file (`js/main.js`) with zero external libraries or build steps. Directory-based clean URLs (`/`, `/tom-magick/`, `/thanks/`) plus `404.html` deploy straight from GitHub to Netlify's free tier, using Netlify Forms to email enquiries to `Info@magickentertainments.co.uk`.

**Tech Stack:** HTML5, CSS3 (`overflow: clip`, `position: sticky`, `lvh`, CSS Custom Properties), Vanilla ES6 JS, Netlify Forms (`netlify.toml`), Node.js built-in `node:test` (zero-dependency verification tests only; never bundled or deployed).

**Spec:** `docs/superpowers/specs/2026-12-10-magick-entertainments-website-design.md`

---

## Global Constraints

- Zero build step, zero `package.json`, zero `node_modules`, zero external JS/CSS frameworks.
- Strictly **red, black, and white** brand palette (`#0A0A0A`, `#1A1A1D`, `#C41E24`, `#9E161B`, `#FFFFFF`, `#F5F5F5`, neutral grey borders `#E2E2E5` / `#2D2D33`); no purple/cyan/neon gradients, no glassmorphism, no generic AI marketing clichés.
- Scroll-reveal photo windows MUST use pure CSS `position: sticky` + `overflow: clip` + `200lvh` runway inside `@media (prefers-reduced-motion: no-preference)`—never `background-attachment: fixed` or JS scroll listeners.
- All imagery MUST be referenced locally under `images/` (zero Facebook CDN URLs), with explicit `width`/`height` attributes and `loading="lazy"` on below-the-fold images.
- Unsupplied live phone/WhatsApp values MUST use exact searchable placeholder tokens: `[PHONE_DISPLAY]`, `[PHONE_TEL]`, `[WHATSAPP_NUMBER]`.
- Key editable HTML sections MUST be wrapped in `<!-- EDIT: ... -->` markers for Tom's AI assistants.
- Verified facts only: Sheffield/Rotherham/South Yorkshire since 2014; `Info@magickentertainments.co.uk`; Equity & First Act Insurance; full DBS checks; PAT-tested equipment; 48-hour booking fee hold; 5 named illusions (Lazer Levitation, Chair Levitation, Cube Zag Illusion, Crystal Metamorphosis, Spikes Through Arm); guide rates (small from £50, large from £130+, £100 deposit, ID + NDA + hire agreement); Tom Magick UKEA Mick Hanzlik Award (2022) & *MAGICK UNLEASHED* (*"Dark. Powerful. Unforgettable."*).

## Review Focus

1. **Sticky scroll-reveal breakage on iOS / reduced motion:** Any `overflow: hidden` on a `.reveal-band` ancestor silently disables `position: sticky`, and `background-attachment: fixed` zooms/breaks on iOS Safari; omitting `prefers-reduced-motion: no-preference` violates accessibility. *(Pinned by assertions in Task 2.)*
2. **Netlify Forms silent submission failure:** Missing `data-netlify="true"`, `method="POST"`, matching `<input type="hidden" name="form-name" value="...">`, or matching `netlify-honeypot="bot-field"` input causes Netlify to silently drop enquiries. *(Pinned by assertions in Tasks 3 and 4.)*
3. **Broken service dropdown pre-selection:** Clicking a service CTA whose `data-enquire-service` value does not match an `<option value="...">` (or clicking on a page without that form) leaves the dropdown unselected or throws. *(Pinned by unit + markup parity tests in Tasks 3, 4, and 5.)*
4. **Contact placeholder drift across pages:** Inconsistent `[PHONE_DISPLAY]`, `[PHONE_TEL]`, `[WHATSAPP_NUMBER]`, or `Info@magickentertainments.co.uk` across `index.html`, `tom-magick/index.html`, and `thanks/index.html` causes broken links after handoff. *(Pinned by cross-page integrity test in Task 6.)*
5. **Mobile overflow & bottom-bar footer occlusion (`320px–375px`):** Long strings (`Info@magickentertainments.co.uk`), full-bleed reveal bands, or a fixed mobile bottom bar without body bottom padding obscure footer links or cause horizontal scrolling. *(Pinned by CSS rules & tests in Tasks 2 and 6.)*

---

## File Structure

| File | Responsibility |
|---|---|
| `.gitignore` | Ignore OS clutter (`.DS_Store`) and temporary editor files |
| `images/shared/*.svg` | Local brand logo placeholder, favicon, and OG preview SVG |
| `images/main/*.svg` | Local placeholder photos (with target dimensions/labels) for `/` |
| `images/tom-magick/*.svg` | Local placeholder photos (with target dimensions/labels) for `/tom-magick/` |
| `css/base.css` | Reset, red/black/white custom properties, typography, layout primitives, buttons, forms, lightbox, `.reveal-band` sticky photo window, mobile quick-contact bar |
| `css/main.css` | Magick Entertainments (`/`) light/black/red section styles |
| `css/tom-magick.css` | Tom Magick (`/tom-magick/`) dark theatrical black/crimson/white styles |
| `index.html` | Magick Entertainments main page (`/`) |
| `tom-magick/index.html` | Tom Magick showcase page (`/tom-magick/`) |
| `thanks/index.html` | Post-submission confirmation page (`/thanks/`) |
| `404.html` | Branded 404 fallback page |
| `js/main.js` | Mobile nav toggle, service pre-fill click handler, keyboard-accessible gallery lightbox |
| `netlify.toml` | Security headers, static caching headers, clean redirects |
| `robots.txt` & `sitemap.xml` | Search engine crawl & canonical URL map for `magickentertainments.co.uk` |
| `README.md` | Tom's AI-assistant editing handbook + GitHub/Netlify/DNS launch checklist |
| `tests/*.test.mjs` | Zero-dependency Node `node:test` verification suite (not linked from site) |

---

### Task 1: Repository Scaffold & Local Placeholder Media Assets

**Files:**
- Create: `.gitignore`
- Create: `images/shared/logo-mark.svg`, `images/shared/favicon.svg`, `images/shared/og-share.svg`
- Create: `images/main/hero-events.svg`, `images/main/tom-spotlight-reveal.svg`, `images/main/service-pa-lighting.svg`, `images/main/service-kids-party.svg`, `images/main/service-party-extras.svg`, `images/main/service-weddings-corporate.svg`, `images/main/illusion-hire.svg`, `images/main/gallery-1.svg`, `images/main/gallery-2.svg`, `images/main/gallery-3.svg`, `images/main/gallery-4.svg`
- Create: `images/tom-magick/hero-portrait.svg`, `images/tom-magick/reveal-escape-box.svg`, `images/tom-magick/reveal-stage-finale.svg`, `images/tom-magick/show-unleashed.svg`, `images/tom-magick/show-escapology.svg`, `images/tom-magick/show-closeup.svg`, `images/tom-magick/gallery-1.svg`, `images/tom-magick/gallery-2.svg`, `images/tom-magick/gallery-3.svg`, `images/tom-magick/gallery-4.svg`
- Test: `tests/assets.test.mjs`

**Interfaces:**
- Consumes: none
- Produces: exact local image file paths under `images/shared/`, `images/main/`, and `images/tom-magick/` referenced by Tasks 3, 4, and 6.

- [ ] **Step 1: Initialize git repository and create `.gitignore`**

Initialize git in the workspace root (if not already a git repo) and add `.DS_Store`, `Thumbs.db`, and `*.swp` to `.gitignore`.

- [ ] **Step 2: Write the failing asset manifest test in `tests/assets.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const REQUIRED_ASSETS = [
  'images/shared/logo-mark.svg',
  'images/shared/favicon.svg',
  'images/shared/og-share.svg',
  'images/main/hero-events.svg',
  'images/main/tom-spotlight-reveal.svg',
  'images/main/service-pa-lighting.svg',
  'images/main/service-kids-party.svg',
  'images/main/service-party-extras.svg',
  'images/main/service-weddings-corporate.svg',
  'images/main/illusion-hire.svg',
  'images/main/gallery-1.svg',
  'images/main/gallery-2.svg',
  'images/main/gallery-3.svg',
  'images/main/gallery-4.svg',
  'images/tom-magick/hero-portrait.svg',
  'images/tom-magick/reveal-escape-box.svg',
  'images/tom-magick/reveal-stage-finale.svg',
  'images/tom-magick/show-unleashed.svg',
  'images/tom-magick/show-escapology.svg',
  'images/tom-magick/show-closeup.svg',
  'images/tom-magick/gallery-1.svg',
  'images/tom-magick/gallery-2.svg',
  'images/tom-magick/gallery-3.svg',
  'images/tom-magick/gallery-4.svg',
];

test('all required local placeholder assets exist and are valid SVGs', () => {
  for (const file of REQUIRED_ASSETS) {
    assert.ok(fs.existsSync(file), `Missing asset: ${file}`);
    const content = fs.readFileSync(file, 'utf8');
    assert.match(content, /^<svg\b/i, `${file} must start with <svg>`);
    assert.match(content, /viewBox="/, `${file} must declare a viewBox`);
  }
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `node --test tests/assets.test.mjs`
Expected: FAIL with `Missing asset: images/shared/logo-mark.svg`

- [ ] **Step 4: Create all SVG placeholder assets in `images/shared/`, `images/main/`, and `images/tom-magick/`**

Style placeholders cleanly in the brand's red (`#C41E24`), black (`#0A0A0A` / `#1A1A1D`), and white (`#FFFFFF`) palette—each showing the recommended real-photo subject, filename, and target aspect ratio (`1600x900` for hero/reveal bands, `1200x800` for 3:2 service/gallery cards, `1200x630` for `og-share.svg`, `120x120` for `logo-mark.svg` and `favicon.svg`). Keep each SVG minimal and under 1.5 KB.

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test tests/assets.test.mjs`
Expected: PASS (1/1 tests passing)

- [ ] **Step 6: Commit**

```bash
git add .gitignore images tests/assets.test.mjs
git commit -m "chore: scaffold project directories and local placeholder assets"
```

---

### Task 2: Shared Design System, Red/Black/White Theme & Pure-CSS Scroll-Reveal

**Files:**
- Create: `css/base.css`
- Create: `css/main.css`
- Create: `css/tom-magick.css`
- Test: `tests/styles.test.mjs`

**Interfaces:**
- Consumes: none
- Produces: CSS custom properties (`--color-black`, `--color-charcoal`, `--color-red`, `--color-red-dark`, `--color-white`, `--color-surface`, `--font-display`, `--font-body`) and shared component classes used by Tasks 3, 4, 5, and 6:
  - Layout & bands: `.container`, `.section`, `.band-dark`, `.band-red`, `.band-light`, `.band-surface`
  - Navigation: `.site-header`, `.nav-toggle`, `.nav-menu`, `.nav-menu.is-open`, `.nav-highlight`
  - Buttons: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline-light`, `.btn-whatsapp`
  - Scroll-reveal window: `.reveal-band`, `.reveal-aperture`, `.reveal-track`, `.reveal-img`, `.reveal-overlay`
  - Components: `.card-grid`, `.service-card`, `.review-grid`, `.faq-list`, `.contact-grid`, `.enquiry-form`, `.gallery-grid`, `.lightbox`, `.lightbox.is-open`, `.mobile-contact-bar`

- [ ] **Step 1: Write the failing stylesheet verification test in `tests/styles.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('base.css defines red/black/white tokens and excludes AI-cliché styles', () => {
  const css = fs.readFileSync('css/base.css', 'utf8');
  for (const token of ['--color-black', '--color-charcoal', '--color-red', '--color-white']) {
    assert.ok(css.includes(token), `Missing CSS token ${token}`);
  }
  assert.doesNotMatch(css, /background-attachment\s*:\s*fixed/i, 'Must not use background-attachment: fixed (breaks iOS Safari)');
  assert.doesNotMatch(css, /backdrop-filter\s*:\s*blur/i, 'Avoid frosted glassmorphism clichés');
});

test('base.css implements matricksillusion-style sticky scroll-reveal with reduced-motion guard', () => {
  const css = fs.readFileSync('css/base.css', 'utf8');
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*no-preference\)/);
  assert.match(css, /\.reveal-aperture[\s\S]*overflow:\s*clip/);
  assert.match(css, /\.reveal-track[\s\S]*calc\(100%\s*\+\s*200lvh\)/);
  assert.match(css, /\.reveal-img[\s\S]*position:\s*sticky/);
  assert.match(css, /\.reveal-img[\s\S]*height:\s*100lvh/);
});

test('mobile quick-contact bar reserves bottom clearance to prevent footer occlusion', () => {
  const css = fs.readFileSync('css/base.css', 'utf8');
  assert.match(css, /\.mobile-contact-bar/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(css, /padding-bottom:\s*calc\(/);
});

test('main.css and tom-magick.css exist and establish light vs dark themes', () => {
  const mainCss = fs.readFileSync('css/main.css', 'utf8');
  const tomCss = fs.readFileSync('css/tom-magick.css', 'utf8');
  assert.ok(mainCss.length > 100);
  assert.match(tomCss, /body\.theme-tom|body\[data-theme="tom"\]/);
  assert.match(tomCss, /var\(--color-black\)|#0A0A0A/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/styles.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory, open 'css/base.css'`

- [ ] **Step 3: Implement `css/base.css`**

Include:
- Modern reset (`box-sizing: border-box`, `overflow-x: clip` on `body`—NOT `overflow-x: hidden`, so `position: sticky` inside `.reveal-band` is never broken!).
- Design tokens: `--color-black: #0A0A0A`, `--color-charcoal: #1A1A1D`, `--color-red: #C41E24`, `--color-red-dark: #9E161B`, `--color-white: #FFFFFF`, `--color-surface: #F5F5F5`, `--color-border-light: #E2E2E5`, `--color-border-dark: #2D2D33`, `--font-display: 'Oswald', Impact, 'Arial Narrow', sans-serif`, `--font-body: 'Open Sans', system-ui, -apple-system, sans-serif`.
- Sharp, editorial poster proportions (`border-radius: 2px` max on buttons/cards, bold condensed uppercase headings with `clamp()` sizing, high-contrast focus outlines, accessible tap targets `>= 44px`, `overflow-wrap: anywhere` on contact links).
- Pure-CSS `.reveal-band` scroll-reveal photo mechanic:
  ```css
  .reveal-band { position: relative; min-height: clamp(320px, 55vh, 560px); display: flex; align-items: center; }
  .reveal-aperture { position: absolute; inset: 0; overflow: clip; contain: layout; }
  .reveal-track { width: 100%; height: 100%; }
  .reveal-img { width: 100%; height: 100%; object-fit: cover; display: block; }
  @media (prefers-reduced-motion: no-preference) {
    .reveal-track { height: calc(100% + 200lvh); margin-top: -100lvh; overflow: clip; isolation: isolate; }
    .reveal-img { position: sticky; top: 0; height: 100lvh; transform: translate3d(0, 0, 0); }
  }
  ```
- Responsive header & mobile nav drawer, card grids, `<details>` FAQ accordion, enquiry form inputs (with visually hidden `.hp-field` honeypot), lightbox modal (`.lightbox` / `.lightbox.is-open`), and `.mobile-contact-bar` (`display: grid` under `max-width: 767px`, `padding-bottom: env(safe-area-inset-bottom)`, plus `body { padding-bottom: calc(64px + env(safe-area-inset-bottom)); }` under `max-width: 767px`).

- [ ] **Step 4: Implement `css/main.css` and `css/tom-magick.css`**

- `css/main.css`: Styling for `/` — black hero & header, crimson accent strips, clean white/off-white service, illusion-hire, reviews, FAQ, and enquiry sections, dark-framed `.reveal-band` spotlight for Tom Magick, and venue compliance badge bar.
- `css/tom-magick.css`: Styling for `body.theme-tom` on `/tom-magick/` — stage-black & deep charcoal surfaces, stark white condensed poster typography, bold crimson red action bands and borders, theatrical portrait hero, dark gallery frames, dark form styling, and cross-link footer banner back to `/`.

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test tests/styles.test.mjs`
Expected: PASS (4/4 tests passing)

- [ ] **Step 6: Commit**

```bash
git add css tests/styles.test.mjs
git commit -m "feat: add red/black/white design system and pure-CSS sticky scroll-reveal"
```

---

### Task 3: Magick Entertainments Main Page (`index.html`)

**Files:**
- Create: `index.html`
- Test: `tests/main-page.test.mjs`

**Interfaces:**
- Consumes: CSS classes from Task 2 (`css/base.css`, `css/main.css`), local assets from Task 1 (`images/shared/*`, `images/main/*`), JS hooks (`js/main.js` — `.nav-toggle`, `.nav-menu`, `[data-enquire-service]`, `[data-lightbox-src]`).
- Produces: `/` page linking to `/tom-magick/`, Netlify Form `magick-enquiry` submitting to `/thanks/`, exact `<select name="service">` option values matching all `[data-enquire-service]` CTAs.

- [ ] **Step 1: Write the failing main-page verification test in `tests/main-page.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = () => fs.readFileSync('index.html', 'utf8');

test('index.html includes required sections, real business facts, and edit markers', () => {
  const doc = html();
  for (const snippet of [
    'Making Every Event Magical',
    'Info@magickentertainments.co.uk',
    'href="/tom-magick/"',
    'Lazer Levitation',
    'Chair Levitation',
    'Cube Zag Illusion',
    'Crystal Metamorphosis',
    'Spikes Through Arm',
    'Equity',
    'First Act Insurance',
    'DBS',
    'PAT',
    '48 hours',
    'NDA',
    '<!-- EDIT: CONTACT DETAILS -->',
    '<!-- EDIT: ILLUSION HIRE PRICING -->',
    '<!-- EDIT: ILLUSION HIRE LIST -->',
    '<!-- EDIT: REVIEWS -->',
  ]) {
    assert.ok(doc.includes(snippet), `Missing expected content: ${snippet}`);
  }
  assert.doesNotMatch(doc, /fbcdn\.net|scontent\./i, 'Must not hotlink Facebook CDN images');
  assert.match(doc, /class="[^"]*\breveal-band\b/);
  assert.match(doc, /"@type"\s*:\s*"EntertainmentBusiness"/);
  assert.match(doc, /property="og:title"/);
});

test('index.html Netlify Form has all required attributes and valid service pre-fill parity', () => {
  const doc = html();
  assert.match(doc, /<form[^>]*name="magick-enquiry"[^>]*data-netlify="true"/);
  assert.match(doc, /netlify-honeypot="bot-field"/);
  assert.match(doc, /action="\/thanks\/"/);
  assert.match(doc, /<input[^>]*type="hidden"[^>]*name="form-name"[^>]*value="magick-enquiry"/);
  assert.match(doc, /name="bot-field"/);

  const optionValues = [...doc.matchAll(/<option\s+value="([^"]+)"/g)].map((m) => m[1]);
  const triggerValues = [...doc.matchAll(/data-enquire-service="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(triggerValues.length >= 5, 'Expected at least 5 service enquiry CTAs');
  for (const val of triggerValues) {
    assert.ok(optionValues.includes(val), `CTA service "${val}" has no matching <option>`);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/main-page.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory, open 'index.html'`

- [ ] **Step 3: Implement `index.html`**

Build the complete semantic HTML5 page following Spec Section 5.2:
- `<head>`: UTF-8, viewport, concise Sheffield/South Yorkshire title & meta description, Google Fonts `preconnect` + `Oswald:wght@600;700` & `Open+Sans:wght@400;600;700` (`display=swap`), favicon, Open Graph tags, `EntertainmentBusiness` JSON-LD, `css/base.css`, `css/main.css`, deferred `js/main.js`.
- Sticky `<header>`: Magick Entertainments brand mark, nav links (`Services`, `Illusion Hire`, `Gallery`, `Reviews`, `FAQs`, `Enquire`), highlighted **Tom Magick →** (`/tom-magick/`) CTA, mobile `.nav-toggle`.
- Hero: *"Making Every Event Magical"*, Sheffield/Rotherham/South Yorkshire since 2014, **Get a Quote** + **Call** (`tel:[PHONE_TEL]`) + **WhatsApp** (`https://wa.me/[WHATSAPP_NUMBER]?text=...`), trust strip (Equity & First Act Insured, Full DBS Checked, PAT Tested, 100% Recommended on Facebook), hero image with `fetchpriority="high"` and explicit `width`/`height`.
- **Tom Magick Spotlight (`.reveal-band`):** Full-bleed sticky scroll-reveal window (`images/main/tom-spotlight-reveal.svg`) showcasing Tom Magick — Magician, Illusionist & Escape Artist (*MAGICK UNLEASHED*, UKEA Mick Hanzlik Award winner) with **Explore Tom Magick →** (`/tom-magick/`).
- `#services`: 4 service cards (**PA, Sound & Lighting Hire**, **Children's Parties & Discos**, **Party Extras & Fun Food**, **Weddings, Corporate & Bespoke Packages**), each with `data-enquire-service="..."` CTA.
- `#illusion-hire`: All 5 illusions (`<!-- EDIT: ILLUSION HIRE LIST -->`), guide rates block (`<!-- EDIT: ILLUSION HIRE PRICING -->` — small from £50, large from £130+, £100 deposit, flagged for 2027 quote review), ID + NDA + signed hire agreement note, CTA with `data-enquire-service="Professional Illusion Hire"`.
- `#gallery`: 4-image grid (`loading="lazy"`, `decoding="async"`, `width="1200" height="800"`, `data-lightbox-src`) + accessible lightbox container.
- `#reviews`: 4 verified Facebook recommendations (`<!-- EDIT: REVIEWS -->` — Kelly Steemson, Jade Louise Sharn Cooper, Candice Marie Wright, Caroline Glaves) + Facebook link + Venue Compliance strip.
- `#faqs`: Native `<details>` items covering booking fee & 48-hour hold, service area, insurance/DBS/PAT documentation, and illusion/equipment hire terms.
- `#enquire`: `<!-- EDIT: CONTACT DETAILS -->` direct contact column (Call `[PHONE_DISPLAY]`, WhatsApp, `Info@magickentertainments.co.uk`, Facebook `magickentertainments`, Skiddle) + Netlify Form (`name="magick-enquiry"`, `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"`, `action="/thanks/"`, hidden `form-name`, service `<select>`).
- `<footer>` + `.mobile-contact-bar` (`Call`, `WhatsApp`, `Enquire`).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/main-page.test.mjs`
Expected: PASS (2/2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add index.html tests/main-page.test.mjs
git commit -m "feat: add Magick Entertainments main page with Netlify enquiry form"
```

---

### Task 4: Tom Magick Theatrical Showcase Page (`tom-magick/index.html`)

**Files:**
- Create: `tom-magick/index.html`
- Test: `tests/tom-magick-page.test.mjs`

**Interfaces:**
- Consumes: CSS classes from Task 2 (`css/base.css`, `css/tom-magick.css`), local assets from Task 1 (`images/shared/*`, `images/tom-magick/*`), JS hooks (`js/main.js`).
- Produces: `/tom-magick/` dark theatrical page linking back to `/`, Netlify Form `tom-magick-enquiry` submitting to `/thanks/`, exact `<select name="service">` option values matching all `[data-enquire-service]` CTAs.

- [ ] **Step 1: Write the failing Tom Magick page test in `tests/tom-magick-page.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = () => fs.readFileSync('tom-magick/index.html', 'utf8');

test('tom-magick/index.html includes dark theatrical theme, scroll-reveal bands, and verified facts', () => {
  const doc = html();
  assert.match(doc, /<body[^>]*class="[^"]*\btheme-tom\b/);
  for (const snippet of [
    'TOM MAGICK',
    'MAGICK UNLEASHED',
    'Dark. Powerful. Unforgettable.',
    'Mick Hanzlik Award',
    'UKEA',
    'href="/"',
    'Info@magickentertainments.co.uk',
    'tommagickescapeartist',
    '@tommagick7',
    '<!-- EDIT: CONTACT DETAILS -->',
    '<!-- EDIT: SHOWREEL VIDEO -->',
  ]) {
    assert.ok(doc.includes(snippet), `Missing expected content: ${snippet}`);
  }
  const revealCount = (doc.match(/class="[^"]*\breveal-band\b/g) || []).length;
  assert.ok(revealCount >= 2, 'Expected at least 2 sticky scroll-reveal photo bands on /tom-magick/');
  assert.doesNotMatch(doc, /fbcdn\.net|scontent\./i);
  assert.match(doc, /"@type"\s*:\s*"Person"/);
});

test('tom-magick/index.html Netlify Form has required attributes and CTA pre-fill parity', () => {
  const doc = html();
  assert.match(doc, /<form[^>]*name="tom-magick-enquiry"[^>]*data-netlify="true"/);
  assert.match(doc, /netlify-honeypot="bot-field"/);
  assert.match(doc, /action="\/thanks\/"/);
  assert.match(doc, /<input[^>]*type="hidden"[^>]*name="form-name"[^>]*value="tom-magick-enquiry"/);
  assert.match(doc, /name="bot-field"/);

  const optionValues = [...doc.matchAll(/<option\s+value="([^"]+)"/g)].map((m) => m[1]);
  const triggerValues = [...doc.matchAll(/data-enquire-service="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(triggerValues.length >= 3, 'Expected at least 3 show enquiry CTAs');
  for (const val of triggerValues) {
    assert.ok(optionValues.includes(val), `CTA show "${val}" has no matching <option>`);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/tom-magick-page.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory, open 'tom-magick/index.html'`

- [ ] **Step 3: Implement `tom-magick/index.html`**

Build the complete semantic HTML5 page following Spec Section 5.3:
- `<head>`: Title *"Tom Magick | Magician, Illusionist & Escape Artist — Sheffield"*, Open Graph tags, `Person` JSON-LD (citing Sheffield, UKEA Mick Hanzlik Award 2022, Magick Entertainments), `../css/base.css`, `../css/tom-magick.css`, deferred `../js/main.js`.
- `<body class="theme-tom">`
- Sticky dark `<header>`: Back-link `← Magick Entertainments` (`/`), `TOM MAGICK` mark, nav links (`Shows`, `Escapology`, `Gallery`, `Book Tom`), quick Call button, mobile `.nav-toggle`.
- Theatrical Hero: Editorial dark portrait (`../images/tom-magick/hero-portrait.svg`, `fetchpriority="high"`), bold red/white condensed headline **TOM MAGICK**, *"Magician, Illusionist & Escape Artist"*, UKEA Mick Hanzlik Award badge, **Book Tom** (`#book-tom`) + **Gallery** (`#gallery`).
- **Scroll-Reveal Band 1 (`.reveal-band`):** Full-bleed sticky reveal (`../images/tom-magick/reveal-escape-box.svg`) introducing Escapology & Stunts with bold poster quote overlay.
- `#shows`: 3 performance showcase blocks (**MAGICK UNLEASHED — Grand Illusion Show**, **Escapology & Dangerous Stunts**, **Close-Up Magic & Mini Stage Shows**), each with `data-enquire-service="..."` CTA.
- **Scroll-Reveal Band 2 (`.reveal-band`):** Full-bleed sticky reveal (`../images/tom-magick/reveal-stage-finale.svg`) with crimson credential strip (UKEA Member · Mick Hanzlik Award 2022 · Equity & First Act Insured · DBS Checked · PAT Tested).
- `#gallery`: 4 dark-framed performance photos (`../images/tom-magick/gallery-*.svg`, `data-lightbox-src`, `loading="lazy"`), lightbox markup, plus social/live-dates strip (Facebook `tommagickescapeartist`, TikTok `@tommagick7`, Skiddle) and a commented `<!-- EDIT: SHOWREEL VIDEO -->` YouTube embed slot.
- `#book-tom`: `<!-- EDIT: CONTACT DETAILS -->` direct Call / WhatsApp (pre-filled *"Hi, I'd like to enquire about booking Tom Magick..."*) / `Info@magickentertainments.co.uk` + Netlify Form (`name="tom-magick-enquiry"`, `action="/thanks/"`).
- Crimson/dark cross-link banner back to `/` (*"Need PA, lighting, children's parties, fun food extras, or professional illusion hire? Visit Magick Entertainments →"*), `<footer>`, and `.mobile-contact-bar`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/tom-magick-page.test.mjs`
Expected: PASS (2/2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add tom-magick/index.html tests/tom-magick-page.test.mjs
git commit -m "feat: add Tom Magick dark theatrical showcase page"
```

---

### Task 5: Minimal Vanilla JS Interactions (`js/main.js`)

**Files:**
- Create: `js/main.js`
- Test: `tests/main-js.test.mjs`

**Interfaces:**
- Consumes: DOM selectors produced by Tasks 3 and 4 (`.nav-toggle`, `.nav-menu`, `[data-enquire-service]`, `select[name="service"]`, `[data-lightbox-src]`, `.lightbox`, `.lightbox-img`, `.lightbox-caption`, `.lightbox-close`, `.lightbox-prev`, `.lightbox-next`).
- Produces: Pure browser script (`js/main.js`) that auto-initializes on `DOMContentLoaded` when `document` exists and safely exports `initMobileNav`, `initServicePrefill`, and `initLightbox` via UMD/global guard (`if (typeof module !== 'undefined')` or ESM-free browser + test helper) so Node tests exercise the real logic without any bundler.

- [ ] **Step 1: Write the failing unit test in `tests/main-js.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { initMobileNav, initServicePrefill, initLightbox } = require('../js/main.js');

// Helper builds minimal fake elements supporting classList, attributes, listeners, and click()/dispatch()
test('initMobileNav toggles .is-open + aria-expanded and closes on Escape or nav link click', () => {
  // Assert toggle switches aria-expanded "false" -> "true" and adds "is-open"
  // Assert Escape keydown sets aria-expanded "false" and removes "is-open"
  // Assert calling initMobileNav with no .nav-toggle does not throw
});

test('initServicePrefill selects matching option and safely ignores unknown service values', () => {
  // Assert clicking trigger with data-enquire-service="Professional Illusion Hire" sets select.value
  // Assert clicking trigger with data-enquire-service="Nonexistent" does not throw and keeps prior select.value
});

test('initLightbox opens selected photo, wraps next/prev indices, and closes on Escape', () => {
  // Assert clicking item 0 adds "is-open" and sets img.src + img.alt
  // Assert clicking prev wraps to last item; clicking next wraps back to 0
  // Assert Escape removes "is-open"
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/main-js.test.mjs`
Expected: FAIL with `Cannot find module '../js/main.js'`

- [ ] **Step 3: Implement `js/main.js`**

Keep the entire file under ~140 lines of clean, well-commented vanilla JS (zero dependencies, zero scroll listeners):
- `initMobileNav(doc)`: wires `.nav-toggle`, `.nav-menu`, Escape key, and link clicks.
- `initServicePrefill(doc)`: wires `[data-enquire-service]` click handlers to validate option existence against `select[name="service"]`, update value, focus the form or scroll smoothly into view (`respecting prefers-reduced-motion`).
- `initLightbox(doc)`: collects `[data-lightbox-src]` items, opens `.lightbox` overlay on click, supports Prev/Next arrow buttons + `ArrowLeft`/`ArrowRight`/`Escape` keyboard navigation, backdrop click close, and restores focus to the triggering element on close.
- Guarded browser bootstrap (`if (typeof document !== 'undefined') { ... }`) and `globalThis.__magickInit` / CommonJS export hook for tests.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/main-js.test.mjs`
Expected: PASS (all unit tests passing)

- [ ] **Step 5: Commit**

```bash
git add js/main.js tests/main-js.test.mjs
git commit -m "feat: add zero-dependency mobile nav, service pre-fill, and lightbox"
```

---

### Task 6: Confirmation Page, 404, Netlify Config, SEO Files & Handoff Guide

**Files:**
- Create: `thanks/index.html`
- Create: `404.html`
- Create: `netlify.toml`
- Create: `robots.txt`
- Create: `sitemap.xml`
- Create: `README.md`
- Test: `tests/site-integrity.test.mjs`

**Interfaces:**
- Consumes: CSS from Task 2, assets from Task 1, HTML pages from Tasks 3 and 4.
- Produces: Complete deployable Netlify site root, canonical SEO files, cross-page integrity tests, and Tom's AI-editing & launch guide (`README.md`).

- [ ] **Step 1: Write the failing site-wide integrity test in `tests/site-integrity.test.mjs`**

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const HTML_PAGES = ['index.html', 'tom-magick/index.html', 'thanks/index.html', '404.html'];

test('supporting pages, Netlify config, SEO files, and README exist with required entries', () => {
  for (const file of [...HTML_PAGES, 'netlify.toml', 'robots.txt', 'sitemap.xml', 'README.md']) {
    assert.ok(fs.existsSync(file), `Missing required file: ${file}`);
  }
  const toml = fs.readFileSync('netlify.toml', 'utf8');
  assert.match(toml, /publish\s*=\s*"\."/);
  assert.match(toml, /X-Content-Type-Options/);
  assert.match(toml, /X-Frame-Options/);
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  assert.ok(sitemap.includes('https://magickentertainments.co.uk/'));
  assert.ok(sitemap.includes('https://magickentertainments.co.uk/tom-magick/'));
  const readme = fs.readFileSync('README.md', 'utf8');
  for (const topic of ['[PHONE_DISPLAY]', '[WHATSAPP_NUMBER]', 'Info@magickentertainments.co.uk', 'Netlify Forms', 'magickentertainments.co.uk']) {
    assert.ok(readme.includes(topic), `README.md missing guidance on ${topic}`);
  }
});

test('all local asset references resolve on disk and contact tokens stay consistent across pages', () => {
  for (const page of HTML_PAGES) {
    const html = fs.readFileSync(page, 'utf8');
    const dir = path.dirname(page);
    for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const ref = match[1];
      if (/^(https?:|mailto:|tel:|#)/.test(ref) || ref === '/' || ref.endsWith('/')) continue;
      const resolved = ref.startsWith('/') ? ref.slice(1) : path.join(dir, ref);
      assert.ok(fs.existsSync(resolved), `Broken local reference "${ref}" in ${page} (resolved: ${resolved})`);
    }
  }
  for (const page of ['index.html', 'tom-magick/index.html', 'thanks/index.html']) {
    const html = fs.readFileSync(page, 'utf8');
    for (const token of ['[PHONE_DISPLAY]', '[PHONE_TEL]', '[WHATSAPP_NUMBER]', 'Info@magickentertainments.co.uk']) {
      assert.ok(html.includes(token), `Missing consistent contact token ${token} in ${page}`);
    }
  }
});

test('core HTML + CSS + JS payload stays lightweight (<= 60 KB uncompressed)', () => {
  const files = ['index.html', 'tom-magick/index.html', 'css/base.css', 'css/main.css', 'css/tom-magick.css', 'js/main.js'];
  const totalBytes = files.reduce((sum, f) => sum + fs.statSync(f).size, 0);
  assert.ok(totalBytes <= 61440, `Payload too large: ${totalBytes} bytes`);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/site-integrity.test.mjs`
Expected: FAIL with missing `thanks/index.html` / `netlify.toml` / `README.md`

- [ ] **Step 3: Create `thanks/index.html`, `404.html`, `netlify.toml`, `robots.txt`, `sitemap.xml`, and `README.md`**

- `thanks/index.html`: Red/black/white confirmation card acknowledging the enquiry, displaying `<!-- EDIT: CONTACT DETAILS -->` Call/WhatsApp buttons for urgent requests, and buttons back to `/` and `/tom-magick/` (`noindex` meta tag).
- `404.html`: Branded not-found page linking to `/` and `/tom-magick/` (`noindex` meta tag).
- `netlify.toml`: `[build] publish = "."` (no build command), `[[headers]]` for `/*` (`X-Frame-Options = "DENY"`, `X-Content-Type-Options = "nosniff"`, `Referrer-Policy = "strict-origin-when-cross-origin"`) and `/images/*` (`Cache-Control = "public, max-age=31536000, immutable"`).
- `robots.txt`: Allow all, point `Sitemap: https://magickentertainments.co.uk/sitemap.xml`.
- `sitemap.xml`: Canonical entries for `/` and `/tom-magick/`.
- `README.md`: Clear, jargon-free handoff guide covering:
  1. Quick local preview (`python3 -m http.server 8080` or opening `index.html`)
  2. Pre-launch checklist (replacing `[PHONE_DISPLAY]`, `[PHONE_TEL]`, `[WHATSAPP_NUMBER]` across all 3 HTML files + dropping real WebP/JPG photos into `images/` with recommended pixel sizes)
  3. **Guide for Tom's AI Assistants** (file map, `<!-- EDIT: ... -->` markers, red/black/white colour tokens, rule to keep `overflow: clip` on `.reveal-band` ancestors, and reminder to update contact info in all 3 HTML files)
  4. Step-by-step GitHub push → Netlify free-tier deploy → Netlify Forms email notification setup (`Info@magickentertainments.co.uk`) → `magickentertainments.co.uk` DNS & SSL setup.

- [ ] **Step 4: Run the complete test suite**

Run: `node --test tests/*.test.mjs`
Expected: PASS (all test files passing, 0 failures)

- [ ] **Step 5: Visual & cross-device verification in local preview**

Start a temporary local server (`python3 -m http.server 8080`) and verify both `http://localhost:8080/` and `http://localhost:8080/tom-magick/` at mobile (`375×812`), tablet (`768×1024`), and desktop (`1280×800`) viewports:
- Zero horizontal scroll on any viewport
- Scroll-reveal `.reveal-band` photos visibly reveal as you scroll
- Mobile bottom bar does not cover footer links
- Mobile menu opens/closes, service CTAs scroll & pre-select the dropdown, gallery lightbox opens/navigates/closes
- Stop the temporary server before committing.

- [ ] **Step 6: Commit**

```bash
git add thanks/index.html 404.html netlify.toml robots.txt sitemap.xml README.md tests/site-integrity.test.mjs
git commit -m "feat: add confirmation/404 pages, Netlify config, SEO files, and handoff guide"
```
