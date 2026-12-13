import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = () => fs.readFileSync('index.html', 'utf8');

test('index.html includes required sections, real business facts, and edit markers', () => {
  const doc = html();
  for (const snippet of [
    'Making Every Event Magical',
    'tigglaves@live.co.uk',
    'href="/tom-magick/"',
    'Cube Zag Illusion',
    'Chair Levitation',
    'Spikes Through Arm',
    'Lady Look / Appearance Base',
    'Clear Metamorphosis',
    'Full View Table of Death',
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
  assert.doesNotMatch(doc, /Lazer Levitation|Crystal Metamorphosis/i, 'Old illusions should not be listed');
  assert.doesNotMatch(doc, /&pound;|£/i, 'No prices or currency amounts should appear on the page');
  assert.match(doc, /get in touch for a personalised quote/i, 'Expected personalised quote copy');
  assert.doesNotMatch(doc, /skiddle/i, 'Skiddle links must be removed');
  assert.doesNotMatch(doc, /fbcdn\.net|scontent\./i, 'Must not hotlink Facebook CDN images');
  assert.match(doc, /class="[^"]*\breveal-band\b/);
  assert.match(doc, /"@type"\s*:\s*"EntertainmentBusiness"/);
  assert.match(doc, /property="og:title"/);
});

test('index.html Cloudflare Worker enquiry form has all required attributes and valid service pre-fill parity', () => {
  const doc = html();
  assert.match(doc, /<form[^>]*name="magick-enquiry"[^>]*method="POST"[^>]*action="\/api\/enquire"/);
  assert.doesNotMatch(doc, /data-netlify|netlify-honeypot/i, 'Legacy Netlify form attributes should be removed');
  assert.match(doc, /<input[^>]*type="hidden"[^>]*name="form-name"[^>]*value="magick-enquiry"/);
  assert.match(doc, /name="bot-field"/);

  const optionValues = [...doc.matchAll(/<option\s+value="([^"]+)"/g)].map((m) => m[1]);
  const triggerValues = [...doc.matchAll(/data-enquire-service="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(triggerValues.length >= 5, 'Expected at least 5 service enquiry CTAs');
  for (const val of triggerValues) {
    assert.ok(optionValues.includes(val), `CTA service "${val}" has no matching <option>`);
  }
});

test('index.html honeypot field is excluded from keyboard focus, autofill, and assistive tech', () => {
  const doc = html();
  assert.match(doc, /<p[^>]*class="hp-field"[^>]*aria-hidden="true"/);
  assert.match(doc, /<input[^>]*name="bot-field"[^>]*tabindex="-1"[^>]*autocomplete="off"/);
});

test('index.html implements Concept 08 Double-Bill split hero and crimson trust ticker', () => {
  const doc = html();
  assert.match(doc, /images\/shared\/magick-logo-header\.png/);
  assert.match(doc, /class="double-hero"/);
  assert.match(doc, /class="bill-left"/);
  assert.match(doc, /class="bill-right"/);
  assert.match(doc, /class="ticker"/);
  assert.match(doc, /Bebas\+Neue/);
});

test('index.html includes Equipment Hire Stock List with SFX, Sound & PA, and Lighting gear', () => {
  const doc = html();
  for (const item of [
    'id="equipment-hire"',
    '<!-- EDIT: EQUIPMENT HIRE STOCK -->',
    'Special Effects',
    'FX Confetti Shots',
    'Le Maitre Pyro System',
    'Low Fog Machine',
    'Spark Machines',
    'Sound &amp; PA',
    'LD MAUI Line Array Stacks',
    'LD ICOA 15 Active Speakers',
    'Behringer X AIR XR12',
    'Behringer X32 Compact',
    'Sennheiser Wireless Radio Mic System',
    'Lighting',
    'Equinox 200 Zoom Moving Heads',
    'Zoom Wash Moving Heads',
    'Equinox MK2 LED Battens',
    'QTX Blinders',
    'QTX Small LED PAR Lights',
    'data-enquire-service="Equipment Hire (SFX / PA / Lighting)"',
  ]) {
    assert.ok(doc.includes(item), `Missing equipment hire item/marker: ${item}`);
  }
  const eqSection = doc.match(/<section id="equipment-hire"[\s\S]*?<\/section>/);
  assert.ok(eqSection, 'Missing #equipment-hire section');
  assert.doesNotMatch(eqSection[0], /stock-qty|&times;|×\s*\d/i, 'Equipment quantities should be removed');
});
