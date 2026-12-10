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

test('mobile header prevents brand clipping at 320px and clears wrapped Tom Magick header', () => {
  const baseCss = fs.readFileSync('css/base.css', 'utf8');
  const tomCss = fs.readFileSync('css/tom-magick.css', 'utf8');
  assert.doesNotMatch(baseCss, /\.brand-link\s*\{[^}]*flex-shrink:\s*0/);
  assert.match(baseCss, /\.brand-link\s*\{[^}]*min-width:\s*0/);
  assert.match(baseCss, /\.brand-link\s*\{[^}]*clamp\(/);
  assert.match(tomCss, /scroll-padding-top:\s*12[0-9]px/);
});

test('dark surfaces use WCAG AA lightened crimson text token (--color-red-on-dark)', () => {
  const baseCss = fs.readFileSync('css/base.css', 'utf8');
  assert.match(baseCss, /--color-red-on-dark:\s*#(F2575D|FF5B62)/i);
  assert.match(baseCss, /\.eyebrow[\s\S]*var\(--color-red-on-dark\)/);
  assert.match(baseCss, /\.nav-menu a:hover\s*\{\s*color:\s*var\(--color-red-on-dark\)/);
  assert.match(baseCss, /\.footer-links a:hover\s*\{\s*color:\s*var\(--color-red-on-dark\)/);
});

test('mobile bottom-bar clearance sits on dark footer (no white body seam) and contact cards wrap long emails', () => {
  const baseCss = fs.readFileSync('css/base.css', 'utf8');
  assert.doesNotMatch(baseCss, /@media\s*\(max-width:\s*767px\)\s*\{\s*body\s*\{\s*padding-bottom:/);
  assert.match(baseCss, /@media\s*\(max-width:\s*767px\)[\s\S]*\.site-footer\s*\{[^}]*padding-bottom:\s*calc\(/);
  assert.match(baseCss, /\.contact-card\s*\{[^}]*overflow-wrap:\s*anywhere/);
});

test('Concept 08 Double-Bill design uses Bebas Neue + Playfair + Space Grotesk and bans AI side-stripe borders', () => {
  const baseCss = fs.readFileSync('css/base.css', 'utf8');
  const mainCss = fs.readFileSync('css/main.css', 'utf8');
  assert.match(baseCss, /Bebas Neue/);
  assert.match(baseCss, /Playfair Display/);
  assert.match(baseCss, /Space Grotesk/);
  assert.match(mainCss, /\.double-hero/);
  assert.match(baseCss, /\.ticker/);
  assert.match(baseCss, /\.stagger/);
  assert.doesNotMatch(baseCss + mainCss, /border-left:\s*[34]px\s+solid\s+var\(--color-red\)/);
});
