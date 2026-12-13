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
    'tigglaves@live.co.uk',
    'tommagickescapeartist',
    '@tommagick7',
    '<!-- EDIT: CONTACT DETAILS -->',
    '<!-- EDIT: SHOWREEL VIDEO -->',
  ]) {
    assert.ok(doc.includes(snippet), `Missing expected content: ${snippet}`);
  }
  const revealCount = (doc.match(/class="[^"]*\breveal-band\b/g) || []).length;
  assert.ok(revealCount >= 2, 'Expected at least 2 sticky scroll-reveal photo bands on /tom-magick/');
  assert.doesNotMatch(doc, /&pound;|£/i, 'No prices or currency amounts should appear on /tom-magick/');
  assert.match(doc, /get in touch for a personalised quote/i, 'Expected personalised quote copy on /tom-magick/');
  assert.doesNotMatch(doc, /skiddle/i, 'Skiddle links must be removed');
  assert.doesNotMatch(doc, /fbcdn\.net|scontent\./i);
  assert.match(doc, /"@type"\s*:\s*"Person"/);
});

test('tom-magick/index.html Cloudflare Worker enquiry form has required attributes and CTA pre-fill parity', () => {
  const doc = html();
  assert.match(doc, /<form[^>]*name="tom-magick-enquiry"[^>]*method="POST"[^>]*action="\/api\/enquire"/);
  assert.doesNotMatch(doc, /data-netlify|netlify-honeypot/i, 'Legacy Netlify form attributes should be removed');
  assert.match(doc, /<input[^>]*type="hidden"[^>]*name="form-name"[^>]*value="tom-magick-enquiry"/);
  assert.match(doc, /name="bot-field"/);

  const optionValues = [...doc.matchAll(/<option\s+value="([^"]+)"/g)].map((m) => m[1]);
  const triggerValues = [...doc.matchAll(/data-enquire-service="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(triggerValues.length >= 3, 'Expected at least 3 show enquiry CTAs');
  for (const val of triggerValues) {
    assert.ok(optionValues.includes(val), `CTA show "${val}" has no matching <option>`);
  }
});

test('tom-magick/index.html hero includes above-the-fold Call and WhatsApp CTAs and safe honeypot', () => {
  const doc = html();
  const heroMatch = doc.match(/<section[^>]*class="hero-tom"[\s\S]*?<\/section>/);
  assert.ok(heroMatch, 'Missing .hero-tom section');
  assert.match(heroMatch[0], /href="tel:\+447511572422"/);
  assert.match(heroMatch[0], /href="https:\/\/wa\.me\/447511572422/);
  assert.match(doc, /<p[^>]*class="hp-field"[^>]*aria-hidden="true"/);
  assert.match(doc, /<input[^>]*name="bot-field"[^>]*tabindex="-1"[^>]*autocomplete="off"/);
});
