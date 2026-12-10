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
  for (const topic of ['07511 572422', 'tigglaves@live.co.uk', 'Netlify Forms', 'magickentertainments.co.uk']) {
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
    for (const token of ['07511 572422', 'tel:+447511572422', 'https://wa.me/447511572422', 'tigglaves@live.co.uk']) {
      assert.ok(html.includes(token), `Missing live contact detail ${token} in ${page}`);
    }
    assert.doesNotMatch(html, /Info@magickentertainments\.co\.uk/i, `Old email still present in ${page}`);
    assert.doesNotMatch(html, /\[PHONE_DISPLAY\]|\[PHONE_TEL\]|\[WHATSAPP_NUMBER\]/, `Leftover phone placeholder in ${page}`);
    assert.doesNotMatch(html, /skiddle/i, `Leftover Skiddle link in ${page}`);
  }
});

test('each page core HTML + CSS + JS payload stays lightweight (<= 60 KB uncompressed per page)', () => {
  const mainPage = ['index.html', 'css/base.css', 'css/main.css', 'js/main.js'];
  const tomPage = ['tom-magick/index.html', 'css/base.css', 'css/tom-magick.css', 'js/main.js'];
  for (const [label, files] of [['/', mainPage], ['/tom-magick/', tomPage]]) {
    const totalBytes = files.reduce((sum, f) => sum + fs.statSync(f).size, 0);
    assert.ok(totalBytes <= 61440, `${label} payload too large: ${totalBytes} bytes`);
  }
});
