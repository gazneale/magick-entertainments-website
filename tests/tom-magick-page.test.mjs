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
