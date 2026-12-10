import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const REQUIRED_JPGS = [
  'images/shared/logo-mark.jpg',
  'images/shared/og-share.jpg',
  'images/main/service-pa-lighting.jpg',
  'images/main/service-kids-party.jpg',
  'images/main/service-party-extras.jpg',
  'images/main/service-weddings-corporate.jpg',
  'images/main/tom-spotlight-reveal.jpg',
  'images/main/illusion-hire.jpg',
  'images/main/gallery-1.jpg',
  'images/main/gallery-2.jpg',
  'images/main/gallery-3.jpg',
  'images/main/gallery-4.jpg',
  'images/tom-magick/hero-portrait.jpg',
  'images/tom-magick/reveal-escape-box.jpg',
  'images/tom-magick/reveal-stage-finale.jpg',
  'images/tom-magick/show-unleashed.jpg',
  'images/tom-magick/show-escapology.jpg',
  'images/tom-magick/show-closeup.jpg',
  'images/tom-magick/gallery-1.jpg',
  'images/tom-magick/gallery-2.jpg',
  'images/tom-magick/gallery-3.jpg',
  'images/tom-magick/gallery-4.jpg',
];

test('all required local real JPEG assets, official PNG logos, and favicon SVG exist and are valid', () => {
  assert.ok(fs.existsSync('images/shared/favicon.svg'), 'Missing favicon.svg');
  assert.match(fs.readFileSync('images/shared/favicon.svg', 'utf8'), /^<svg\b/i);

  for (const png of ['images/shared/magick-logo.png', 'images/shared/magick-logo-header.png']) {
    assert.ok(fs.existsSync(png), `Missing PNG logo: ${png}`);
    const buf = fs.readFileSync(png);
    assert.equal(buf[0], 0x89, `${png} is not a valid PNG`);
    assert.equal(buf[1], 0x50, `${png} is not a valid PNG`);
    assert.equal(buf[2], 0x4e, `${png} is not a valid PNG`);
    assert.equal(buf[3], 0x47, `${png} is not a valid PNG`);
  }

  for (const file of REQUIRED_JPGS) {
    assert.ok(fs.existsSync(file), `Missing photo: ${file}`);
    const buf = fs.readFileSync(file);
    assert.ok(buf.length > 5000, `${file} unexpectedly small (${buf.length} bytes)`);
    // JPEG magic bytes FF D8 FF
    assert.equal(buf[0], 0xff, `${file} is not a valid JPEG`);
    assert.equal(buf[1], 0xd8, `${file} is not a valid JPEG`);
    assert.equal(buf[2], 0xff, `${file} is not a valid JPEG`);
  }
});
