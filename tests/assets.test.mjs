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
