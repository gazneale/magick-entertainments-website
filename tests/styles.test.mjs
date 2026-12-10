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
