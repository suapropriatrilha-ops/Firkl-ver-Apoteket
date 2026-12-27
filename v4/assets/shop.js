/* Firkløver Apoteket v4: shelves, pickup pharmacy and reservation drawer.
   Design proposal: the reservation form does not send anything yet. */
(function () {
  'use strict';
  var P = window.FK_PRODUCTS, O = window.FK_OFFER, STORES = window.FK_STORES, t = FK.t;
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  var offerOn = today <= O.until;

  // ---------- state ----------
  function load(k, fallback) { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch (e) { return fallback; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function find(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  var bag = {}, stored = load('fk4-bag', {});
  Object.keys(stored).forEach(function (id) { var n = parseInt(stored[id], 10); if (find(id) && n > 0) bag[id] = Math.min(n, 20); });
  var store = load('fk4-store', 'soendergade');
  if (!STORES[store]) store = 'soendergade';

  // ---------- helpers ----------
  function loc(v) { return typeof v === 'string' ? v : v[FK.lang()]; }
  function isSale(p) { return offerOn && !!p.offer; }
  function cost(p) { return isSale(p) ? Math.round(p.price * (100 - O.percent) / 100) : p.price; }
  function kr(n) { return n + ' kr.'; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function fill(k, o) { return t(k).replace(/\{(\w+)\}/g, function (_, x) { return o[x]; }); }
  function count() { return Object.keys(bag).reduce(function (a, id) { return a + bag[id]; }, 0); }
  function total(f) { return Object.keys(bag).reduce(function (a, id) { return a + bag[id] * f(find(id)); }, 0); }
  function untilText() {
    var l = { da: 'da-DK', en: 'en-GB', pt: 'pt-BR' }[FK.lang()];
    return new Date(O.until + 'T12:00:00Z').toLocaleDateString(l, { day: 'numeric', month: 'long', timeZone: 'UTC' });
  }

  // Simple drawings, not real packaging. Replace with product photos.
  function pack(p) {
    var c = p.color, w = '#fff', g = '#EAE6F5', ink = '#2C1A47', b, y = 130;
    if (p.shape === 'tube') { b = '<path d="M22 8h76l-8 148H30z" fill="' + w + '"/><path d="M22 8h76l-1 14H23z" fill="' + g + '"/><path d="M26 82h68l-3 54H29z" fill="' + c + '"/><rect x="32" y="156" width="56" height="44" rx="4" fill="' + c + '"/>'; y = 119; }
    if (p.shape === 'pump') { b = '<path d="M56 14h34v9H68v27H52V20z" fill="' + c + '"/><rect x="42" y="46" width="36" height="16" rx="3" fill="' + c + '"/><rect x="22" y="62" width="76" height="138" rx="12" fill="' + w + '"/><rect x="22" y="100" width="76" height="62" fill="' + c + '"/>'; y = 141; }
    if (p.shape === 'bottle') { b = '<rect x="42" y="14" width="36" height="32" rx="4" fill="' + g + '"/><path d="M42 46h36c14 10 20 20 20 36v106q0 12-12 12H34q-12 0-12-12V82c0-16 6-26 20-36z" fill="' + c + '"/><rect x="22" y="100" width="76" height="62" fill="' + w + '"/>'; y = 141; }
    if (p.shape === 'dropper') { b = '<rect x="50" y="20" width="20" height="36" rx="10" fill="' + ink + '"/><rect x="42" y="52" width="36" height="28" rx="3" fill="' + g + '"/><rect x="24" y="80" width="72" height="120" rx="12" fill="' + c + '"/><rect x="24" y="112" width="72" height="56" fill="' + w + '"/>'; y = 150; }
    if (p.shape === 'spray') { b = '<path d="M38 40q0-26 22-26t22 26z" fill="' + g + '"/><rect x="34" y="40" width="52" height="160" rx="8" fill="' + w + '"/><rect x="34" y="84" width="52" height="76" fill="' + c + '"/>'; y = 132; }
    if (p.shape === 'jar') { b = '<rect x="24" y="66" width="72" height="30" rx="5" fill="' + w + '"/><rect x="16" y="94" width="88" height="106" rx="14" fill="' + c + '"/><rect x="16" y="118" width="88" height="58" fill="' + w + '"/>'; y = 157; }
    if (p.shape === 'box') { b = '<rect x="14" y="70" width="92" height="130" rx="3" fill="' + w + '"/><path d="M14 112h92v56H14z" fill="' + c + '"/>'; y = 150; }
    var light = /bottle|dropper|jar/.test(p.shape);
    return '<svg viewBox="0 0 120 200" aria-hidden="true">' + b + '<text x="60" y="' + y + '" text-anchor="middle" font-family="Familjen Grotesk, sans-serif" font-weight="700" font-size="28" fill="' + (light ? ink : '#fff') + '">' + p.mark + '</text></svg>';
  }

  function card(p) {
    var n = bag[p.id] || 0, sale = isSale(p), name = loc(p.name);
    return '<li class="item"><div class="pack">' + pack(p) + (sale ? '<span class="off">−' + O.percent + '%</span>' : '') + '</div>' +
      '<div class="tag-card"><h3>' + name + '</h3><p class="desc">' + loc(p.d) + '</p>' +
      '<p class="price' + (sale ? ' is-sale' : '') + '"><b>' + cost(p) + '<small>kr.</small></b>' + (sale ? '<s>' + kr(p.price) + '</s>' : '') + '</p>' +
      '<button type="button" class="btn btn-primary' + (n ? ' is-added' : '') + '" data-add="' + p.id + '" aria-label="' + t('v4-reserve') + ': ' + name + '">' + (n ? fill('v4-added', { n: n }) : t('v4-reserve')) + '</button></div></li>';
  }

  // ---------- page parts ----------
  var params = new URLSearchParams(location.search);
  var cat = params.get('kat') || 'all', sort = 'std';
  if (['all', 'offer', 'skin', 'vit', 'family'].indexOf(cat) < 0) cat = 'all';
  if (cat === 'offer' && !offerOn) cat = 'all';

  function renderShelves() {
    document.querySelectorAll('[data-shelf]').forEach(function (el) {
      var kind = el.getAttribute('data-shelf'), list;
      if (kind === 'offer') list = P.filter(function (p) { return p.offer; });
      else if (kind === 'shop') {
        list = P.filter(function (p) { return cat === 'all' || (cat === 'offer' ? isSale(p) : p.cat === cat); });
        if (sort === 'low') list.sort(function (a, b) { return cost(a) - cost(b); });
        if (sort === 'high') list.sort(function (a, b) { return cost(b) - cost(a); });
      } else list = P.filter(function (p) { return p.cat === kind; });
      el.innerHTML = list.map(card).join('');
    });
    document.querySelectorAll('[data-offer-title]').forEach(function (el) {
      el.textContent = offerOn ? fill('v4-offer-title', { p: O.percent, b: O.brand }) : O.brand;
    });
    document.querySelectorAll('[data-offer-until]').forEach(function (el) { el.textContent = offerOn ? fill('v4-offer-until', { d: untilText() }) : ''; });
    document.querySelectorAll('[data-cat]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.cat === cat ? 'true' : 'false');
      if (b.dataset.cat === 'offer') b.hidden = !offerOn;
    });
  }

  function storeOptions() {
    return Object.keys(STORES).map(function (id) {
      return '<option value="' + id + '"' + (id === store ? ' selected' : '') + '>' + STORES[id].name + '</option>';
    }).join('');
  }
  function renderPickup() {
    document.querySelectorAll('[data-pickup]').forEach(function (el) {
      el.innerHTML = '<label for="pickup-store">' + t('v4-pickup') + '</label><select id="pickup-store" data-store>' + storeOptions() + '</select>' +
        '<span class="on-light"><span class="status" data-store-status="' + store + '"><span class="status-text"></span></span></span>';
    });
  }
  function renderCount() {
    var n = count();
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = n; });
    document.querySelectorAll('[data-bar-total]').forEach(function (el) { el.textContent = n ? kr(total(cost)) : ''; });
  }

  // ---------- drawer ----------
  var dlg = document.createElement('dialog');
  dlg.className = 'bag';
  dlg.setAttribute('aria-labelledby', 'bag-title');
  document.body.appendChild(dlg);
  var receipt = null, draft = { name: '', phone: '' };

  function head(k) {
    return '<div class="bag-head"><h2 id="bag-title" tabindex="-1">' + t(k) + '</h2><button type="button" class="bag-close" data-close aria-label="' + t('v4-close') + '">×</button></div>';
  }
  function renderBag() {
    var ids = Object.keys(bag), h;
    if (receipt) {
      var s = STORES[receipt.store];
      dlg.innerHTML = head('v4-done-title') + '<div class="receipt"><p class="notice">' + t('v4-done-demo') + '</p>' +
        '<p>' + fill('v4-done-text', { name: esc(receipt.name), store: s.name }) + '</p>' +
        '<ul>' + receipt.lines.map(function (l) { return '<li>' + l.n + ' × ' + loc(find(l.id).name) + '</li>'; }).join('') + '</ul>' +
        '<p class="bag-total"><span>' + t('v4-total') + '</span><span>' + kr(receipt.total) + '</span></p>' +
        '<a class="btn btn-primary" href="tel:' + s.tel + '">' + fill('v4-call-store', { store: s.name }) + '</a>' +
        '<button type="button" class="btn btn-outline" data-close>' + t('v4-continue') + '</button></div>';
      return;
    }
    if (!ids.length) {
      dlg.innerHTML = head('v4-bag') + '<div class="bag-empty"><p>' + t('v4-empty') + '</p><button type="button" class="btn btn-primary" data-close>' + t('v4-continue') + '</button></div>';
      return;
    }
    h = head('v4-bag') + '<ul>' + ids.map(function (id) {
      var p = find(id), name = loc(p.name);
      return '<li class="line"><span class="line-pic">' + pack(p) + '</span><div><strong>' + name + '</strong>' +
        '<span class="qty"><button type="button" data-qty="-1" data-id="' + id + '" aria-label="' + t('v4-less') + ': ' + name + '">−</button><span>' + bag[id] + '</span>' +
        '<button type="button" data-qty="1" data-id="' + id + '" aria-label="' + t('v4-more') + ': ' + name + '">+</button></span></div>' +
        '<span class="sum">' + kr(cost(p) * bag[id]) + '</span></li>';
    }).join('') + '</ul>';
    var sum = total(cost), saved = total(function (p) { return p.price; }) - sum;
    h += '<p class="bag-total"><span>' + t('v4-total') + '</span><span>' + kr(sum) + '</span></p>';
    if (saved) h += '<p class="bag-save">' + fill('v4-saved', { n: saved }) + '</p>';
    var extra = ids.map(function (id) { return find(find(id).also); }).filter(function (p) { return p && !bag[p.id]; })[0];
    if (extra) h += '<div class="also"><span>' + t('v4-also') + '<br><strong>' + loc(extra.name) + ', ' + kr(cost(extra)) + '</strong></span><button type="button" data-extra="' + extra.id + '">' + t('v4-add') + '</button></div>';
    h += '<form><label>' + t('v4-pickup') + '<select data-store>' + storeOptions() + '</select></label>' +
      '<span class="on-light"><span class="status" data-store-status="' + store + '"><span class="status-text"></span></span></span>' +
      '<label>' + t('v4-name') + '<input name="name" autocomplete="name" required maxlength="80" value="' + esc(draft.name).replace(/"/g, '&quot;') + '"></label>' +
      '<label>' + t('v4-phone') + '<input name="phone" type="tel" autocomplete="tel" required pattern="[+0-9 ]{8,16}" title="' + t('v4-phone-help') + '" value="' + esc(draft.phone).replace(/"/g, '&quot;') + '"></label>' +
      '<button class="btn btn-primary" type="submit">' + t('v4-send') + '</button><p class="fine">' + t('v4-fine') + '</p></form>';
    dlg.innerHTML = h;
  }
  function openBag() { renderBag(); FK.renderStatus(); if (!dlg.open) dlg.showModal(); }
  function changed() { save('fk4-bag', bag); renderCount(); renderShelves(); if (dlg.open) renderBag(); FK.renderStatus(); }
  function add(id, n) {
    bag[id] = Math.min((bag[id] || 0) + n, 20);
    if (bag[id] <= 0) delete bag[id];
    changed();
  }
  function refocus(sel) { var el = document.querySelector(sel); if (el) el.focus(); else if (dlg.open) dlg.querySelector('h2').focus(); }

  // ---------- events ----------
  document.addEventListener('click', function (e) {
    if (e.target === dlg) { dlg.close(); return; }
    var b = e.target.closest('button');
    if (!b) return;
    var d = b.dataset;
    if (d.add) { add(d.add, 1); refocus('[data-add="' + d.add + '"]'); }
    else if (d.extra) { add(d.extra, 1); refocus('.bag [data-id="' + d.extra + '"][data-qty="1"]'); }
    else if (d.qty) { add(d.id, +d.qty); refocus('.bag [data-id="' + d.id + '"][data-qty="' + d.qty + '"]'); }
    else if (d.cat) { cat = d.cat; history.replaceState(null, '', cat === 'all' ? location.pathname : '?kat=' + cat); renderShelves(); }
    else if (d.open !== undefined) openBag();
    else if (d.close !== undefined) dlg.close();
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-store]')) {
      var inBag = dlg.contains(e.target);
      store = e.target.value; save('fk4-store', store);
      renderPickup(); if (inBag) renderBag();
      FK.renderStatus(); refocus(inBag ? '.bag [data-store]' : '#pickup-store');
    }
    if (e.target.matches('[data-sort]')) { sort = e.target.value; renderShelves(); }
  });
  dlg.addEventListener('input', function (e) { if (e.target.name in draft) draft[e.target.name] = e.target.value; });
  dlg.addEventListener('submit', function (e) {
    e.preventDefault();
    receipt = { name: draft.name.trim(), store: store, total: total(cost), lines: Object.keys(bag).map(function (id) { return { id: id, n: bag[id] }; }) };
    bag = {}; draft = { name: '', phone: '' };
    changed(); dlg.scrollTop = 0; dlg.querySelector('h2').focus();
  });
  dlg.addEventListener('close', function () { receipt = null; });

  function renderAll() { renderShelves(); renderPickup(); renderCount(); if (dlg.open) renderBag(); FK.renderStatus(); }
  document.addEventListener('fk:lang', renderAll);
  renderAll();
})();
