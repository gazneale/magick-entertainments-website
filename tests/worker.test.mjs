import test from 'node:test';
import assert from 'node:assert/strict';

import worker from '../worker/index.mjs';

function makeEnv(overrides = {}) {
  const sent = [];
  const env = {
    ENQUIRY_FROM_EMAIL: 'enquiries@magickentertainments.co.uk',
    ENQUIRY_FROM_NAME: 'Magick Entertainments Website',
    ENQUIRY_TO_EMAIL: 'tigglaves@live.co.uk',
    EMAIL: {
      async send(msg) {
        sent.push(msg);
        return { messageId: 'msg-test-123' };
      },
    },
    ASSETS: {
      async fetch(req) {
        return new Response(`asset:${new URL(req.url).pathname}`, { status: 200 });
      },
    },
    ...overrides,
  };
  return { env, sent };
}

function makeFormRequest(fields, url = 'https://magickentertainments.co.uk/api/enquire') {
  const body = new URLSearchParams(fields);
  return new Request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
}

test('POST /api/enquire sends structured email via Cloudflare Email Service and redirects to /thanks/', async () => {
  const { env, sent } = makeEnv();
  const req = makeFormRequest({
    'form-name': 'magick-enquiry',
    'bot-field': '',
    name: 'Sarah Jones',
    email: 'sarah@example.com',
    phone: '07700 900123',
    service: 'PA, Sound & Lighting Hire',
    'event-date': '2026-10-15',
    location: 'Sheffield',
    message: 'Need a full PA & lighting rig <script>alert(1)</script> for 150 guests.',
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), 'https://magickentertainments.co.uk/thanks/');
  assert.equal(sent.length, 1);

  const msg = sent[0];
  assert.equal(msg.to, 'tigglaves@live.co.uk');
  assert.deepEqual(msg.from, {
    email: 'enquiries@magickentertainments.co.uk',
    name: 'Magick Entertainments Website',
  });
  assert.deepEqual(msg.replyTo, {
    email: 'sarah@example.com',
    name: 'Sarah Jones',
  });
  assert.match(msg.subject, /Magick Entertainments Enquiry/i);
  assert.match(msg.subject, /PA, Sound & Lighting Hire/);
  assert.match(msg.text, /Sarah Jones/);
  assert.match(msg.text, /07700 900123/);
  assert.match(msg.text, /2026-10-15/);
  assert.match(msg.text, /Sheffield/);
  assert.ok(msg.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), 'HTML body must escape user input');
  assert.ok(!msg.html.includes('<script>'), 'HTML body must not contain raw script tags');
});

test('POST /api/enquire labels Tom Magick enquiries clearly in subject', async () => {
  const { env, sent } = makeEnv();
  const req = makeFormRequest({
    'form-name': 'tom-magick-enquiry',
    'bot-field': '',
    name: 'Alex Smith',
    email: 'alex@example.com',
    service: 'MAGICK UNLEASHED / Grand Illusions',
    message: 'Corporate awards night in Rotherham.',
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 303);
  assert.equal(sent.length, 1);
  assert.match(sent[0].subject, /Tom Magick Enquiry/i);
  assert.match(sent[0].subject, /MAGICK UNLEASHED/);
});

test('POST /api/enquire silently drops honeypot submissions without sending email', async () => {
  const { env, sent } = makeEnv();
  const req = makeFormRequest({
    'form-name': 'magick-enquiry',
    'bot-field': 'buy-cheap-links',
    name: 'Spam Bot',
    email: 'bot@spam.example',
    service: 'Other / Bespoke Package',
    message: 'Spam payload',
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), 'https://magickentertainments.co.uk/thanks/');
  assert.equal(sent.length, 0);
});

test('POST /api/enquire rejects missing required fields or invalid email with 400 and fallback contact info', async () => {
  const { env, sent } = makeEnv();
  const req = makeFormRequest({
    'form-name': 'magick-enquiry',
    name: 'Sarah',
    email: 'not-an-email',
    service: '',
    message: '',
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 400);
  assert.equal(sent.length, 0);
  const body = await res.text();
  assert.match(body, /07511 572422/);
  assert.match(body, /tigglaves@live\.co\.uk/);
});

test('POST /api/enquire rejects oversized payloads with 413', async () => {
  const { env, sent } = makeEnv();
  const huge = 'a'.repeat(40_000);
  const req = new Request('https://magickentertainments.co.uk/api/enquire', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': String(huge.length),
    },
    body: `name=Test&email=test@example.com&service=Other&message=${huge}`,
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 413);
  assert.equal(sent.length, 0);
});

test('POST /api/enquire returns branded 502 fallback without leaking internals if email send fails', async () => {
  const { env } = makeEnv({
    EMAIL: {
      async send() {
        throw new Error('E_SENDER_NOT_VERIFIED: internal detail');
      },
    },
  });
  const req = makeFormRequest({
    'form-name': 'magick-enquiry',
    name: 'Sarah Jones',
    email: 'sarah@example.com',
    service: 'Party Extras',
    message: 'Candyfloss machine for Saturday.',
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 502);
  const body = await res.text();
  assert.match(body, /07511 572422/);
  assert.match(body, /tigglaves@live\.co\.uk/);
  assert.doesNotMatch(body, /E_SENDER_NOT_VERIFIED/);
});

test('GET /api/enquire returns 405 Method Not Allowed and unknown /api/* returns 404', async () => {
  const { env } = makeEnv();
  const resGet = await worker.fetch(new Request('https://magickentertainments.co.uk/api/enquire', { method: 'GET' }), env);
  assert.equal(resGet.status, 405);
  assert.equal(resGet.headers.get('allow'), 'POST');

  const res404 = await worker.fetch(new Request('https://magickentertainments.co.uk/api/other', { method: 'GET' }), env);
  assert.equal(res404.status, 404);
});
