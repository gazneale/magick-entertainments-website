/* Magick Entertainments — Minimal Progressive-Enhancement Interactions */
(() => {
  'use strict';

  function initMobileNav(doc) {
    const toggle = doc.querySelector('.nav-toggle');
    const menu = doc.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    const close = () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    for (const link of menu.querySelectorAll('a')) link.addEventListener('click', close);

    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        close();
        if (typeof toggle.focus === 'function') toggle.focus();
      }
    });
  }

  function initServicePrefill(doc) {
    const select = doc.querySelector('select[name="service"]');
    const triggers = doc.querySelectorAll('[data-enquire-service]');
    if (!select || !triggers.length) return;

    const hasOption = (val) => Array.from(select.options || []).some((o) => o.value === val);

    for (const trigger of triggers) {
      trigger.addEventListener('click', (e) => {
        const el = e.currentTarget || e.target;
        const service = el.getAttribute('data-enquire-service');
        if (service && hasOption(service)) select.value = service;
      });
    }
  }

  function initLightbox(doc) {
    const box = doc.querySelector('.lightbox');
    const items = Array.from(doc.querySelectorAll('[data-lightbox-src]'));
    if (!box || !items.length) return;

    const img = box.querySelector('.lightbox-img');
    const caption = box.querySelector('.lightbox-caption');
    const closeBtn = box.querySelector('.lightbox-close');
    const prevBtn = box.querySelector('.lightbox-prev');
    const nextBtn = box.querySelector('.lightbox-next');
    if (!img) return;

    let idx = 0;
    let lastTrigger = null;

    const render = (next) => {
      idx = (next + items.length) % items.length;
      const item = items[idx];
      const alt = item.getAttribute('data-lightbox-alt') || (item.querySelector && item.querySelector('img') ? item.querySelector('img').alt : '') || '';
      img.src = item.getAttribute('data-lightbox-src') || '';
      img.alt = alt;
      if (caption) caption.textContent = alt;
    };

    const openAt = (i, trigger) => {
      lastTrigger = trigger || items[i];
      render(i);
      box.classList.add('is-open');
      box.setAttribute('aria-hidden', 'false');
      if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
    };

    const close = () => {
      if (!box.classList.contains('is-open')) return;
      box.classList.remove('is-open');
      box.setAttribute('aria-hidden', 'true');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    };

    items.forEach((item, i) => item.addEventListener('click', () => openAt(i, item)));
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => render(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => render(idx + 1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });

    const focusables = [prevBtn, nextBtn, closeBtn].filter(Boolean);
    doc.addEventListener('keydown', (e) => {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') render(idx - 1);
      else if (e.key === 'ArrowRight') render(idx + 1);
      else if (e.key === 'Tab' && focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && doc.activeElement === first) {
          e.preventDefault();
          if (typeof last.focus === 'function') last.focus();
        } else if (!e.shiftKey && doc.activeElement === last) {
          e.preventDefault();
          if (typeof first.focus === 'function') first.focus();
        }
      }
    });
  }

  const initAll = (doc) => { initMobileNav(doc); initServicePrefill(doc); initLightbox(doc); };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initAll(document));
    else initAll(document);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initMobileNav, initServicePrefill, initLightbox };
  }
})();
