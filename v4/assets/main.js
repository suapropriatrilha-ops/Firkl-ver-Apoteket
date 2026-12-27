/* Firkløver Apoteket v4, language, live opening status, menu, FAQ */
(function () {
  'use strict';

  // ---------- Store data (hours per weekday, index 0 = Sunday) ----------
  var STORES = {
    soendergade:     { name: 'Søndergade',    town: 'Horsens',   tel: '+4576254200', phone: '76 25 42 00',
      hours: [null, ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['08:30','17:00'], ['08:30','17:00'], ['09:00','13:00']] },
    bankager:        { name: 'Bankager',      town: 'Horsens',   tel: '+4575641199', phone: '75 64 11 99',
      hours: [['10:00','14:00'], ['09:00','18:00'], ['09:00','18:00'], ['09:00','18:00'], ['08:00','18:00'], ['08:00','18:00'], ['08:00','14:00']] },
    braedstrup:      { name: 'Brædstrup',     town: 'Brædstrup', tel: '+4575751026', phone: '75 75 10 26',
      hours: [null, ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','13:00']] },
    oestbirk:        { name: 'Østbirk',       town: 'Østbirk',   tel: '+4575781014', phone: '75 78 10 14',
      hours: [null, ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','13:00']] },
    'horsens-bilka': { name: 'Horsens-Bilka', town: 'Horsens',   tel: '+4575751026', phone: '75 75 10 26',
      hours: [null, ['09:00','18:00'], ['09:00','18:00'], ['09:00','18:00'], ['09:00','18:00'], ['09:00','18:00'], ['09:00','16:00']] },
    stensballe:      { name: 'Stensballe',    town: 'Horsens',   tel: '+4576254209', phone: '76 25 42 09',
      hours: [null, ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:00','17:00'], ['09:30','13:00']] }
  };
  window.FK_STORES = STORES;

  // ---------- i18n ----------
  var base = window.I18N_BASE || {}, page = window.I18N_PAGE || {};
  var T = { da: {}, en: {}, pt: {} };
  ['da', 'en', 'pt'].forEach(function (l) { Object.assign(T[l], base[l] || {}, page[l] || {}); });
  var lang = 'da';

  function setLang(l) {
    if (!T[l]) return;
    lang = l;
    var d = T[l];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] !== undefined) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var p = el.getAttribute('data-i18n-attr').split(':');
      if (d[p[1]] !== undefined) el.setAttribute(p[0], d[p[1]]);
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.dataset.lang === l;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
    try { localStorage.setItem('fk-lang', l); } catch (e) {}
    renderStatus();
    document.dispatchEvent(new CustomEvent('fk:lang'));
  }
  // Used by shop.js
  window.FK = {
    t: function (k) { return T[lang][k] !== undefined ? T[lang][k] : k; },
    lang: function () { return lang; },
    status: function (id) { return statusFor(STORES[id]); },
    renderStatus: function () { renderStatus(); }
  };

  // ---------- Live opening status (Europe/Copenhagen) ----------
  function nowInDK() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Copenhagen', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(o.weekday);
    return { day: day, min: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function toMin(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function fmt(key, t, dname) {
    return (T[lang][key] || '').replace('{t}', t).replace('{d}', dname || '');
  }

  function statusFor(store) {
    var n = nowInDK(), h = store.hours[n.day];
    if (h && n.min >= toMin(h[0]) && n.min < toMin(h[1])) {
      var left = toMin(h[1]) - n.min;
      return { open: true, soon: left <= 45, text: fmt(left <= 45 ? 'st-closes-soon' : 'st-open', h[1]) };
    }
    if (h && n.min < toMin(h[0])) return { open: false, text: fmt('st-opens-today', h[0]) };
    var days = (T[lang]['st-days'] || '').split(',');
    for (var i = 1; i <= 7; i++) {
      var d = (n.day + i) % 7;
      if (store.hours[d]) return { open: false, text: fmt('st-opens-day', store.hours[d][0], days[d]) };
    }
    return { open: false, text: '' };
  }

  function renderStatus() {
    document.querySelectorAll('[data-store-status]').forEach(function (el) {
      var s = STORES[el.getAttribute('data-store-status')];
      if (!s) return;
      var st = statusFor(s);
      el.classList.toggle('is-open', st.open);
      el.classList.toggle('is-soon', !!st.soon);
      el.classList.toggle('is-closed', !st.open);
      var label = el.querySelector('.status-text') || el;
      label.textContent = st.text;
    });
    // Highlight today's row in store hour tables
    var today = nowInDK().day;
    var map = ['day-sun', 'day-mon', 'day-tue', 'day-wed', 'day-thu', 'day-fri', 'day-sat'];
    document.querySelectorAll('.hours-row').forEach(function (r) {
      var d = r.querySelector('.day');
      r.classList.toggle('is-today', !!d && d.getAttribute('data-i18n') === map[today]);
    });
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var initial = 'da';
  try { var s = localStorage.getItem('fk-lang'); if (s && T[s]) initial = s; } catch (e) {}
  setLang(initial);
  setInterval(renderStatus, 60000);

  // ---------- Mobile menu ----------
  var toggle = document.querySelector('.menu-toggle');
  var header = document.querySelector('.site-header');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ---------- FAQ ----------
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    if (!q) return;
    q.setAttribute('role', 'button');
    q.setAttribute('tabindex', '0');
    q.setAttribute('aria-expanded', 'false');
    function t() {
      var o = item.classList.toggle('open');
      q.setAttribute('aria-expanded', o ? 'true' : 'false');
    }
    q.addEventListener('click', t);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
  });
})();
