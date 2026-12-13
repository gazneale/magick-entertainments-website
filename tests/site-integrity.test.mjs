import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const HTML_PAGES = ['index.html', 'tom-magick/index.html', 'thanks/index.html', '404.html'];

test('supporting pages, Cloudflare Workers config, headers, SEO files, and README exist with required entries', () => {
  for (const file of [...HTML_PAGES, 'wrangler.jsonc', '_headers', '.assetsignore', 'worker/index.mjs', 'robots.txt', 'sitemap.xml', 'README.md']) {
    assert.ok(fs.existsSync(file), `Missing required file: ${file}`);
  }
  assert.ok(!fs.existsSync('netlify.toml'), 'Legacy netlify.toml should be removed after migrating to Cloudflare');

  const wranglerRaw = fs.readFileSync('wrangler.jsonc', 'utf8');
  const wrangler = JSON.parse(wranglerRaw.replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(wrangler.name, 'magick-entertainments-website');
  assert.equal(wrangler.main, 'worker/index.mjs');
  assert.ok(wrangler.compatibility_date, 'wrangler.jsonc must set compatibility_date');
  assert.ok(wrangler.observability?.enabled === true, 'observability.enabled must be true');
  assert.ok(wrangler.observability?.traces?.enabled === true, 'observability.traces.enabled must be true');
  assert.equal(wrangler.assets?.directory, '.');
  assert.equal(wrangler.assets?.not_found_handling, '404-page');
  assert.deepEqual(wrangler.assets?.run_worker_first, ['/api/*']);
  assert.ok(
    Array.isArray(wrangler.send_email) &&
      wrangler.send_email.some((b) => b.name === 'EMAIL' && b.destination_address === 'tigglaves@live.co.uk'),
    'wrangler.jsonc must declare EMAIL send_email binding targeting tigglaves@live.co.uk',
  );

  const headers = fs.readFileSync('_headers', 'utf8');
  assert.match(headers, /X-Content-Type-Options:\s*nosniff/);
  assert.match(headers, /X-Frame-Options:\s*DENY/);
  assert.match(headers, /Referrer-Policy:\s*strict-origin-when-cross-origin/);

  const assetsIgnore = fs.readFileSync('.assetsignore', 'utf8');
  for (const entry of ['worker', 'tests', 'docs', 'wrangler.jsonc', 'README.md']) {
    assert.ok(assetsIgnore.split(/\r?\n/).includes(entry), `.assetsignore missing ${entry}`);
  }
  assert.ok(!assetsIgnore.split(/\r?\n/).includes('_headers'), '.assetsignore must not ignore _headers');

  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  assert.ok(sitemap.includes('https://magickentertainments.co.uk/'));
  assert.ok(sitemap.includes('https://magickentertainments.co.uk/tom-magick/'));
  const readme = fs.readFileSync('README.md', 'utf8');
  for (const topic of ['07511 572422', 'tigglaves@live.co.uk', 'Cloudflare', 'Email Routing', 'magickentertainments.co.uk']) {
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
