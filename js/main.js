/* ==========================================================================
   Magick Entertainments — Minimal Progressive-Enhancement Interactions
   Zero dependencies, zero scroll listeners.
   ========================================================================== */

(function () {
  'use strict';

  function initMobileNav(doc) {
    var toggle = doc.querySelector('.nav-toggle');
    var menu = doc.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    var links = menu.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeMenu);
    }

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
        if (typeof toggle.focus === 'function') toggle.focus();
      }
    });
  }

  function initServicePrefill(doc) {
    var select = doc.querySelector('select[name="service"]');
    var triggers = doc.querySelectorAll('[data-enquire-service]');
    if (!select || !triggers.length) return;

    function hasOption(val) {
      var opts = select.options || [];
      for (var i = 0; i < opts.length; i++) {
        if (opts[i].value === val) return true;
      }
      return false;
    }

    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function (event) {
        var trigger = event.currentTarget || event.target;
        var service = trigger.getAttribute('data-enquire-service');
        if (service && hasOption(service)) {
          select.value = service;
        }
      });
    }
  }

  function initLightbox(doc) {
    var lightbox = doc.querySelector('.lightbox');
    var items = Array.prototype.slice.call(doc.querySelectorAll('[data-lightbox-src]'));
    if (!lightbox || !items.length) return;

    var img = lightbox.querySelector('.lightbox-img');
    var caption = lightbox.querySelector('.lightbox-caption');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    if (!img) return;

    var currentIndex = 0;
    var lastTrigger = null;

    function render(index) {
      currentIndex = (index + items.length) % items.length;
      var item = items[currentIndex];
      var src = item.getAttribute('data-lightbox-src') || '';
      var alt = item.getAttribute('data-lightbox-alt') || '';
      img.src = src;
      img.alt = alt;
      if (caption) caption.textContent = alt;
    }

    function openAt(index, trigger) {
      lastTrigger = trigger || items[index];
      render(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
    }

    function close() {
      if (!lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    items.forEach(function (item, idx) {
      item.addEventListener('click', function () {
        openAt(idx, item);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { render(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { render(currentIndex + 1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) close();
    });

    doc.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowLeft') render(currentIndex - 1);
      else if (event.key === 'ArrowRight') render(currentIndex + 1);
    });
  }

  function initAll(doc) {
    initMobileNav(doc);
    initServicePrefill(doc);
    initLightbox(doc);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { initAll(document); });
    } else {
      initAll(document);
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initMobileNav: initMobileNav, initServicePrefill: initServicePrefill, initLightbox: initLightbox };
  }
})();
