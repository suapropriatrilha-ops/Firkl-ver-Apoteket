/* ============================================================
   Firkløver Apoteket, site logic
   - Language switcher (DA/EN/PT) with localStorage persistence
   - Hero carousel (autoplay, dots, arrows, keyboard, hover-pause)
   - Scroll-reveal observer
   - FAQ accordion
   ============================================================ */

(function () {
  'use strict';

  // ---------------- Language switcher ----------------
  // Translations are merged from `window.I18N_BASE` (header/footer/util) plus any
  // page-specific dictionary the page sets at `window.I18N_PAGE` BEFORE loading this script.
  function buildDict() {
    const base = window.I18N_BASE || {};
    const page = window.I18N_PAGE || {};
    const merged = { da: {}, en: {}, pt: {} };
    for (const lang of ['da', 'en', 'pt']) {
      Object.assign(merged[lang], base[lang] || {}, page[lang] || {});
    }
    return merged;
  }

  // ---------------- Online shop picker ----------------
  // Each pharmacy has its own shop on dinApoteker.dk. General "Køb online" buttons
  // ([data-shop]) open this list; without JavaScript they lead to index.html#netbutik.
  const SHOPS = [
    ['Søndergade', 'Horsens', 'https://www.dinapoteker.dk/a/horsenssoendergade'],
    ['Bankager', 'Horsens', 'https://www.dinapoteker.dk/a/bankager'],
    ['Brædstrup', 'Brædstrup', 'https://www.dinapoteker.dk/a/braedstrup'],
    ['Østbirk', 'Østbirk', 'https://www.dinapoteker.dk/a/oestbirk'],
    ['Horsens-Bilka', 'Horsens', 'https://www.dinapoteker.dk/a/horsensbilka'],
    ['Stensballe', 'Horsens', 'https://www.dinapoteker.dk/a/stensballe']
  ];
  const picker = document.createElement('dialog');
  picker.className = 'shop-picker';
  picker.setAttribute('aria-labelledby', 'shop-picker-title');
  picker.innerHTML =
    '<div class="shop-picker-head"><h2 class="serif" id="shop-picker-title" data-i18n="shop-pick"></h2>' +
    '<button type="button" class="shop-picker-close" data-i18n-attr="aria-label:shop-close">×</button></div>' +
    '<div class="shop-list">' +
    SHOPS.map(([name, town, url]) => `<a href="${url}" target="_blank" rel="noopener"><span><strong>${name}</strong><small>${town}</small></span><span class="shop-icon" aria-hidden="true"></span></a>`).join('') +
    '</div><p data-i18n="shop-note"></p>';
  document.body.appendChild(picker);
  document.querySelectorAll('[data-shop]').forEach((b) => b.addEventListener('click', (e) => {
    if (typeof picker.showModal !== 'function') return;
    e.preventDefault();
    picker.showModal();
  }));
  picker.addEventListener('click', (e) => {
    if (e.target === picker || e.target.closest('a, .shop-picker-close')) picker.close();
  });

  const T = buildDict();
  const langButtons = document.querySelectorAll('.lang-btn');

  function setLang(lang) {
    const dict = T[lang];
    if (!dict) return;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      // format: "attribute:key" e.g. data-i18n-attr="placeholder:contact-name"
      const spec = el.getAttribute('data-i18n-attr');
      const [attr, key] = spec.split(':');
      if (attr && key && dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
    langButtons.forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    document.documentElement.lang = lang === 'da' ? 'da' : lang === 'en' ? 'en' : 'pt-BR';
    try { localStorage.setItem('fk-lang', lang); } catch (e) {}
  }

  langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // initial: respect stored, otherwise stay on default (Danish)
  let initialLang = 'da';
  try {
    const stored = localStorage.getItem('fk-lang');
    if (stored && T[stored]) initialLang = stored;
  } catch (e) {}
  setLang(initialLang);

  // ---------------- Hero carousel ----------------
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 1) {
    const dots = document.querySelectorAll('.dot');
    const counter = document.getElementById('counterCurrent');
    let current = 0;
    let autoplay;

    function goTo(idx) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
      if (counter) counter.textContent = String(current + 1).padStart(2, '0');
      resetAutoplay();
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }
    function resetAutoplay() {
      clearInterval(autoplay);
      autoplay = setInterval(next, 7000);
    }

    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });

    const heroEl = document.querySelector('.hero');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', () => clearInterval(autoplay));
      heroEl.addEventListener('mouseleave', resetAutoplay);
    }
    resetAutoplay();
  }

  // ---------------- Scroll reveal ----------------
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  }

  // ---------------- FAQ accordion ----------------
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (q) q.addEventListener('click', () => item.classList.toggle('open'));
  });

  // ---------------- Mobile menu (basic) ----------------
  const menuToggle = document.querySelector('.menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const links = document.querySelector('.nav-links');
      if (!links) return;
      const visible = links.style.display === 'flex';
      links.style.display = visible ? 'none' : 'flex';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.flexDirection = 'column';
      links.style.background = 'var(--paper)';
      links.style.padding = '24px';
      links.style.borderBottom = '1px solid var(--line)';
      links.style.gap = '20px';
    });
  }
})();
