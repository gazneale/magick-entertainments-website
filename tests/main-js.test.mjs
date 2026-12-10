import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { initMobileNav, initServicePrefill, initLightbox } = require('../js/main.js');

function createElement(attrs = {}) {
  const classes = new Set();
  const listeners = new Map();
  const attributes = new Map(Object.entries(attrs));
  let focused = false;
  const el = {
    value: attrs.value ?? '',
    src: '',
    alt: '',
    textContent: '',
    options: [],
    classList: {
      add: (c) => classes.add(c),
      remove: (c) => classes.delete(c),
      toggle: (c, force) => {
        const next = force === undefined ? !classes.has(c) : Boolean(force);
        if (next) classes.add(c);
        else classes.delete(c);
        return next;
      },
      contains: (c) => classes.has(c),
    },
    getAttribute: (k) => (attributes.has(k) ? attributes.get(k) : null),
    setAttribute: (k, v) => attributes.set(k, String(v)),
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch: (type, event = {}) => {
      for (const fn of listeners.get(type) || []) {
        fn({ target: el, preventDefault() {}, ...event });
      }
    },
    focus: () => { focused = true; },
    isFocused: () => focused,
  };
  return el;
}

function createDocument(selectorMap = {}, selectorAllMap = {}) {
  const listeners = new Map();
  return {
    querySelector: (sel) => selectorMap[sel] ?? null,
    querySelectorAll: (sel) => selectorAllMap[sel] ?? [],
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch: (type, event = {}) => {
      for (const fn of listeners.get(type) || []) fn(event);
    },
  };
}

test('initMobileNav toggles .is-open + aria-expanded and closes on Escape or nav link click', () => {
  const toggle = createElement({ 'aria-expanded': 'false' });
  const link = createElement();
  const menu = createElement();
  menu.querySelectorAll = (sel) => (sel === 'a' ? [link] : []);

  const doc = createDocument({ '.nav-toggle': toggle, '.nav-menu': menu });
  initMobileNav(doc);

  toggle.dispatch('click');
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(menu.classList.contains('is-open'), true);

  link.dispatch('click');
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(menu.classList.contains('is-open'), false);

  toggle.dispatch('click');
  assert.equal(menu.classList.contains('is-open'), true);

  doc.dispatch('keydown', { key: 'Escape' });
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(menu.classList.contains('is-open'), false);

  // Safe no-op when nav elements are absent (e.g. /thanks/)
  assert.doesNotThrow(() => initMobileNav(createDocument()));
});

test('initServicePrefill selects matching option and safely ignores unknown service values', () => {
  const select = createElement({ value: '' });
  select.options = [
    { value: '' },
    { value: 'PA, Sound & Lighting Hire' },
    { value: 'Professional Illusion Hire' },
  ];
  const validTrigger = createElement({ 'data-enquire-service': 'Professional Illusion Hire' });
  const invalidTrigger = createElement({ 'data-enquire-service': 'Nonexistent Service' });

  const doc = createDocument(
    { 'select[name="service"]': select },
    { '[data-enquire-service]': [validTrigger, invalidTrigger] }
  );
  initServicePrefill(doc);

  validTrigger.dispatch('click');
  assert.equal(select.value, 'Professional Illusion Hire');

  assert.doesNotThrow(() => invalidTrigger.dispatch('click'));
  assert.equal(select.value, 'Professional Illusion Hire');
});

test('initLightbox opens selected photo, wraps next/prev indices, and closes on Escape', () => {
  const item0 = createElement({ 'data-lightbox-src': 'img0.svg', 'data-lightbox-alt': 'Photo Zero' });
  const item1 = createElement({ 'data-lightbox-src': 'img1.svg', 'data-lightbox-alt': 'Photo One' });
  const lightbox = createElement({ 'aria-hidden': 'true' });
  const img = createElement();
  const caption = createElement();
  const closeBtn = createElement();
  const prevBtn = createElement();
  const nextBtn = createElement();

  lightbox.querySelector = (sel) => ({
    '.lightbox-img': img,
    '.lightbox-caption': caption,
    '.lightbox-close': closeBtn,
    '.lightbox-prev': prevBtn,
    '.lightbox-next': nextBtn,
  }[sel] ?? null);

  const doc = createDocument(
    { '.lightbox': lightbox },
    { '[data-lightbox-src]': [item0, item1] }
  );
  initLightbox(doc);

  item0.dispatch('click');
  assert.equal(lightbox.classList.contains('is-open'), true);
  assert.equal(lightbox.getAttribute('aria-hidden'), 'false');
  assert.equal(img.src, 'img0.svg');
  assert.equal(img.alt, 'Photo Zero');
  assert.equal(caption.textContent, 'Photo Zero');

  prevBtn.dispatch('click');
  assert.equal(img.src, 'img1.svg');

  nextBtn.dispatch('click');
  assert.equal(img.src, 'img0.svg');

  doc.dispatch('keydown', { key: 'Escape' });
  assert.equal(lightbox.classList.contains('is-open'), false);
  assert.equal(lightbox.getAttribute('aria-hidden'), 'true');
  assert.equal(item0.isFocused(), true);
});

test('initLightbox traps Tab and Shift+Tab focus within lightbox controls while open', () => {
  const item0 = createElement({ 'data-lightbox-src': 'img0.svg', 'data-lightbox-alt': 'Photo Zero' });
  const lightbox = createElement({ 'aria-hidden': 'true' });
  const img = createElement();
  const caption = createElement();
  const prevBtn = createElement();
  const nextBtn = createElement();
  const closeBtn = createElement();

  lightbox.querySelector = (sel) => ({
    '.lightbox-img': img,
    '.lightbox-caption': caption,
    '.lightbox-close': closeBtn,
    '.lightbox-prev': prevBtn,
    '.lightbox-next': nextBtn,
  }[sel] ?? null);

  const doc = createDocument(
    { '.lightbox': lightbox },
    { '[data-lightbox-src]': [item0] }
  );
  initLightbox(doc);
  item0.dispatch('click');

  let prevented = false;
  doc.activeElement = closeBtn;
  doc.dispatch('keydown', { key: 'Tab', shiftKey: false, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(prevBtn.isFocused(), true);

  prevented = false;
  doc.activeElement = prevBtn;
  doc.dispatch('keydown', { key: 'Tab', shiftKey: true, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(closeBtn.isFocused(), true);
});
