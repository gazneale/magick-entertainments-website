const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

function cleanHeaderValue(value, maxLen = 160) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function cleanField(value, maxLen = 500) {
  return String(value ?? '').trim().slice(0, maxLen);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStatusPage(status, title, message, backHref) {
  const safeTitle = escapeHtml(title);
  const safeMessage = escapeHtml(message);
  const safeBack = escapeHtml(backHref || '/');
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle} | Magick Entertainments</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="stylesheet" href="/css/base.css">
</head>
<body class="band-dark" style="min-height: 100vh; display: flex; flex-direction: column;">
  <main class="section" style="flex: 1; display: flex; align-items: center;">
    <div class="container" style="max-width: 700px;">
      <div class="contact-card" style="background-color: var(--color-charcoal);">
        <p class="eyebrow">Enquiry Notice</p>
        <h1>${safeTitle}</h1>
        <p class="lead">${safeMessage}</p>
        <p style="color: var(--color-muted-dark);">You can also reach us directly right now by phone, WhatsApp, or email:</p>
        <div class="btn-group" style="margin-block: 1.5rem;">
          <a class="btn btn-primary" href="tel:+447511572422">Call 07511 572422</a>
          <a class="btn btn-whatsapp" href="https://wa.me/447511572422?text=Hi%20Magick%20Entertainments%2C%20event%20enquiry" target="_blank" rel="noopener">WhatsApp Us</a>
          <a class="btn btn-outline-light" href="mailto:tigglaves@live.co.uk">Email tigglaves@live.co.uk</a>
        </div>
        <div class="btn-group">
          <a class="btn btn-outline-light" href="${safeBack}">&larr; Go Back</a>
        </div>
      </div>
    </div>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
    },
  });
}

async function readBoundedFormData(request) {
  const declaredLen = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(declaredLen) && declaredLen > MAX_BODY_BYTES) {
    return { tooLarge: true };
  }

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('multipart/form-data')) {
    const rawBuf = await request.clone().arrayBuffer();
    if (rawBuf.byteLength > MAX_BODY_BYTES) return { tooLarge: true };
    const fd = await request.formData();
    const fields = {};
    for (const [k, v] of fd.entries()) {
      if (typeof v === 'string') fields[k] = v;
    }
    return { fields };
  }

  const rawBuf = await request.arrayBuffer();
  if (rawBuf.byteLength > MAX_BODY_BYTES) return { tooLarge: true };
  const text = new TextDecoder().decode(rawBuf);
  const params = new URLSearchParams(text);
  const fields = {};
  for (const [k, v] of params.entries()) {
    fields[k] = v;
  }
  return { fields };
}

async function handleEnquiry(request, env, url) {
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: 'POST', ...SECURITY_HEADERS },
    });
  }

  const { fields, tooLarge } = await readBoundedFormData(request);
  if (tooLarge) {
    console.error(JSON.stringify({ event: 'enquiry_payload_too_large', path: url.pathname }));
    return renderStatusPage(
      413,
      'Enquiry Too Large',
      'Your message was slightly too large for the web form. Please shorten it or contact us directly below.',
      '/#enquire',
    );
  }

  const formName = cleanHeaderValue(fields['form-name'] || 'magick-enquiry', 64);
  const isTomForm = formName === 'tom-magick-enquiry';
  const backHref = isTomForm ? '/tom-magick/#book-tom' : '/#enquire';
  const thanksUrl = new URL('/thanks/', url.origin).toString();

  // Silent honeypot check for automated spam bots
  if (cleanField(fields['bot-field'], 100).length > 0) {
    console.log(JSON.stringify({ event: 'enquiry_honeypot_blocked', formName }));
    return Response.redirect(thanksUrl, 303);
  }

  const name = cleanHeaderValue(fields.name, 120);
  const email = cleanHeaderValue(fields.email, 160);
  const phone = cleanField(fields.phone, 60);
  const service = cleanHeaderValue(fields.service, 120);
  const eventDate = cleanField(fields['event-date'], 40);
  const location = cleanField(fields.location, 160);
  const message = cleanField(fields.message, 4000);

  if (!name || !email || !EMAIL_RE.test(email) || !service || !message) {
    console.log(JSON.stringify({ event: 'enquiry_validation_failed', formName }));
    return renderStatusPage(
      400,
      'Please Check Your Details',
      'Please include your name, a valid email address, the service or show you need, and a short message about your event.',
      backHref,
    );
  }

  const label = isTomForm ? 'Tom Magick Enquiry' : 'Magick Entertainments Enquiry';
  const subject = cleanHeaderValue(`${label}: ${service} (${name})`, 180);
  const toEmail = env.ENQUIRY_TO_EMAIL || 'tigglaves@live.co.uk';
  const fromEmail = env.ENQUIRY_FROM_EMAIL || 'enquiries@magickentertainments.co.uk';
  const fromName = env.ENQUIRY_FROM_NAME || 'Magick Entertainments Website';

  const textLines = [
    `${label}`,
    '----------------------------------------',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || 'Not provided'}`,
    `Service / Show: ${service}`,
    `Event Date: ${eventDate || 'Not provided'}`,
    `Venue / Town: ${location || 'Not provided'}`,
    '',
    'Message:',
    message,
  ];

  const html = `<!DOCTYPE html>
<html lang="en-GB">
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141419; line-height: 1.5; max-width: 640px;">
  <h2 style="color: #D41C24; margin-bottom: 12px;">${escapeHtml(label)}</h2>
  <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700; width: 150px;">Name</td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700;">Phone / WhatsApp</td><td style="padding: 6px 0;">${escapeHtml(phone || 'Not provided')}</td></tr>
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700;">Service / Show</td><td style="padding: 6px 0;">${escapeHtml(service)}</td></tr>
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700;">Event Date</td><td style="padding: 6px 0;">${escapeHtml(eventDate || 'Not provided')}</td></tr>
    <tr><td style="padding: 6px 10px 6px 0; font-weight: 700;">Venue / Town</td><td style="padding: 6px 0;">${escapeHtml(location || 'Not provided')}</td></tr>
  </table>
  <div style="padding: 12px 14px; background: #F5F5F5; border-left: 3px solid #D41C24; white-space: pre-wrap;">${escapeHtml(message)}</div>
</body>
</html>`;

  try {
    if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
      throw new Error('EMAIL binding is not configured');
    }
    const result = await env.EMAIL.send({
      to: toEmail,
      from: { email: fromEmail, name: fromName },
      replyTo: { email, name },
      subject,
      text: textLines.join('\n'),
      html,
    });
    console.log(
      JSON.stringify({
        event: 'enquiry_sent',
        formName,
        service,
        messageId: result?.messageId || null,
      }),
    );
    return Response.redirect(thanksUrl, 303);
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'enquiry_send_failed',
        formName,
        error: err instanceof Error ? err.message : String(err),
        code: err?.code || null,
      }),
    );
    return renderStatusPage(
      502,
      'Could Not Send Enquiry Right Now',
      'There was a temporary issue sending your form message. Please call, WhatsApp, or email us directly below and we will get straight back to you.',
      backHref,
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/enquire' || url.pathname === '/api/enquire/') {
      return handleEnquiry(request, env, url);
    }

    if (url.pathname.startsWith('/api/')) {
      return new Response('Not Found', { status: 404, headers: SECURITY_HEADERS });
    }

    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404, headers: SECURITY_HEADERS });
  },
};
