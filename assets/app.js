/* ==========================================================================
   LUSTRE & GLAZE — Interactive Nail Atelier Engine
   - Cross-page persistent themes (porcelain / matcha / obsidian)
   - Mobile accessible drawer
   - Seasonal Polish Swatch Bar on index.html
   - Live 5-Nail SVG Studio & Bespoke Nail Set Builder on menu.html -> localStorage sync
   - Filterable Lookbook Gallery on menu.html
   - Selectable Artists & Cross-Page Appointment Desk issuing LG-XXXX on book.html
   ========================================================================== */

(function () {
  'use strict';

  var THEME_KEY = 'lustre_theme';
  var DESIGN_KEY = 'lustre_nail_design_v1';

  /* ---------- 1. Persistent Themes ---------- */
  function applyTheme(name) {
    var valid = name === 'matcha' || name === 'obsidian' ? name : 'porcelain';
    document.documentElement.setAttribute('data-theme', valid);
    try { localStorage.setItem(THEME_KEY, valid); } catch (e) {}
    document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-theme-set') === valid ? 'true' : 'false');
    });
  }

  function initThemes() {
    var saved = 'porcelain';
    try { saved = localStorage.getItem(THEME_KEY) || 'porcelain'; } catch (e) {}
    applyTheme(saved);
    document.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-theme-set]');
      if (!btn) return;
      applyTheme(btn.getAttribute('data-theme-set'));
    });
  }

  /* ---------- 2. Mobile Drawer ---------- */
  function initDrawer() {
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var closeBtn = document.getElementById('drawer-close');
    if (!toggle || !drawer || !closeBtn) return;

    function close() {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    toggle.addEventListener('click', function () {
      drawer.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
    closeBtn.addEventListener('click', close);
    drawer.addEventListener('click', function (ev) {
      if (ev.target === drawer || ev.target.closest('.nav-link')) close();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });
  }

  /* ---------- 3. Hero Seasonal Swatch Bar (index.html) ---------- */
  var HERO_SWATCHES = {
    milk: { name: '01 · Sheer Rice Milk', finish: 'Syrup High-Gloss', hex: '#F3E6E2' },
    rose: { name: '04 · Glazed Rosewater', finish: 'Pearl Chrome Veil', hex: '#E6BFC4' },
    matcha: { name: '09 · Kyoto Matcha Glass', finish: 'Translucent Jelly', hex: '#B8CBB8' },
    fig: { name: '14 · Terracotta Fig', finish: 'Rich Cream Gel', hex: '#A95C54' },
    espresso: { name: '22 · Espresso Magnet', finish: 'Velvet Cat-Eye', hex: '#4B3734' }
  };

  function initHeroSwatches() {
    var btns = document.querySelectorAll('[data-hero-swatch]');
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-hero-swatch');
        var s = HERO_SWATCHES[key] || HERO_SWATCHES.milk;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var nEl = document.getElementById('hero-swatch-name');
        var fEl = document.getElementById('hero-swatch-finish');
        if (nEl) nEl.textContent = s.name;
        if (fEl) fEl.textContent = s.finish;
      });
    });
  }

  /* ---------- 4. Live 5-Nail SVG Builder (menu.html) ---------- */
  var SYSTEMS = {
    soft_gel: { name: 'Structured Japanese Soft Gel', price: 68, mins: 65 },
    biab: { name: 'Builder BIAB Overlay', price: 74, mins: 70 },
    extensions: { name: 'Soft-Gel Apres Extensions', price: 92, mins: 90 },
    russian: { name: 'Dry Russian Manicure & Gloss', price: 52, mins: 50 }
  };

  var LENGTHS = {
    short: { name: 'Natural Short', price: 0, mins: 0, scaleY: 0.86 },
    medium: { name: 'Medium', price: 10, mins: 10, scaleY: 1.0 },
    long: { name: 'Long', price: 20, mins: 15, scaleY: 1.14 }
  };

  var FINISHES = {
    gloss: { name: 'High-Gloss Top', price: 0, mins: 0 },
    matte: { name: 'Velvet Matte', price: 4, mins: 0 },
    chrome: { name: 'Glazed Pearl Chrome', price: 14, mins: 10 },
    cateye: { name: 'Magnetic Cat-Eye', price: 18, mins: 12 }
  };

  var ARTS = {
    solid: { name: 'Clean Solid', price: 0, mins: 0 },
    french: { name: 'Micro French / Aura', price: 18, mins: 15 },
    tier2: { name: 'Tier 2 Botanical & 3D', price: 34, mins: 25 },
    tier3: { name: 'Tier 3 Sculpted Editorial', price: 55, mins: 40 }
  };

  var SHADES = {
    milk: { name: 'Sheer Rice Milk', hex: '#F3E6E2' },
    rose: { name: 'Glazed Rosewater', hex: '#E6BFC4' },
    matcha: { name: 'Kyoto Matcha', hex: '#B8CBB8' },
    fig: { name: 'Terracotta Fig', hex: '#A95C54' },
    mocha: { name: 'Velvet Mocha', hex: '#7A5950' },
    slate: { name: 'Mist Slate Blue', hex: '#8FA4B8' },
    obsidian: { name: 'Obsidian Gloss', hex: '#262127' }
  };

  var SHAPE_PATHS = {
    squoval: 'M -14 36 L -14 -20 Q -14 -34 0 -34 Q 14 -34 14 -20 L 14 36 Q 0 42 -14 36 Z',
    almond: 'M -14 36 L -13 -10 Q -10 -34 0 -38 Q 10 -34 13 -10 L 14 36 Q 0 42 -14 36 Z',
    coffin: 'M -14 36 L -10 -34 L 10 -34 L 14 36 Q 0 42 -14 36 Z',
    stiletto: 'M -14 36 L -11 -6 Q -6 -30 0 -42 Q 6 -30 11 -6 L 14 36 Q 0 42 -14 36 Z'
  };

  function initNailCustomizer() {
    var form = document.getElementById('nail-builder-form');
    if (!form) return;

    var state = {
      system: 'soft_gel',
      shape: 'almond',
      length: 'medium',
      shade: 'rose',
      finish: 'gloss',
      art: 'solid',
      soakOff: false,
      paraffin: false,
      oilRoller: false
    };

    try {
      var prev = JSON.parse(localStorage.getItem(DESIGN_KEY) || 'null');
      if (prev && prev.state) Object.assign(state, prev.state);
    } catch (e) {}

    var elSys = document.getElementById('nb-system');
    var elFinish = document.getElementById('nb-finish');
    var elArt = document.getElementById('nb-art');
    var elSoak = document.getElementById('nb-soak');
    var elParaffin = document.getElementById('nb-paraffin');
    var elOil = document.getElementById('nb-oil');

    if (elSys) elSys.value = state.system;
    if (elFinish) elFinish.value = state.finish;
    if (elArt) elArt.value = state.art;
    if (elSoak) elSoak.checked = !!state.soakOff;
    if (elParaffin) elParaffin.checked = !!state.paraffin;
    if (elOil) elOil.checked = !!state.oilRoller;

    function syncControls() {
      document.querySelectorAll('[data-shape]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-shape') === state.shape ? 'true' : 'false');
      });
      document.querySelectorAll('[data-length]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-length') === state.length ? 'true' : 'false');
      });
      document.querySelectorAll('[data-nb-shade]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-nb-shade') === state.shade ? 'true' : 'false');
      });
    }

    function renderSvgPreview(shadeHex) {
      var shapePath = SHAPE_PATHS[state.shape] || SHAPE_PATHS.almond;
      var lenScale = (LENGTHS[state.length] || LENGTHS.medium).scaleY;
      var nails = document.querySelectorAll('.svg-nail-shape');
      var glosses = document.querySelectorAll('.svg-nail-gloss');
      var tips = document.querySelectorAll('.svg-nail-tip');

      nails.forEach(function (el) {
        el.setAttribute('d', shapePath);
        el.setAttribute('fill', shadeHex);
        el.setAttribute('transform', 'scale(1,' + lenScale + ')');
      });
      glosses.forEach(function (el) {
        var op = state.finish === 'matte' ? '0.06' : (state.finish === 'chrome' || state.finish === 'cateye' ? '0.68' : '0.38');
        el.setAttribute('opacity', op);
      });
      tips.forEach(function (el) {
        el.setAttribute('opacity', state.art !== 'solid' ? '0.9' : '0');
      });
    }

    function computeAndSave() {
      var sys = SYSTEMS[state.system] || SYSTEMS.soft_gel;
      var len = LENGTHS[state.length] || LENGTHS.medium;
      var fin = FINISHES[state.finish] || FINISHES.gloss;
      var art = ARTS[state.art] || ARTS.solid;
      var shd = SHADES[state.shade] || SHADES.rose;

      var carePrice = (state.soakOff ? 15 : 0) + (state.paraffin ? 18 : 0) + (state.oilRoller ? 12 : 0);
      var careMins = (state.soakOff ? 15 : 0) + (state.paraffin ? 10 : 0);

      var totalPrice = sys.price + len.price + fin.price + art.price + carePrice;
      var totalMins = sys.mins + len.mins + fin.mins + art.mins + careMins;

      renderSvgPreview(shd.hex);
      syncControls();

      var setTxt = function (id, val) {
        var el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      setTxt('out-set-title', sys.name);
      setTxt('out-set-meta', state.shape.charAt(0).toUpperCase() + state.shape.slice(1) + ' · ' + len.name + ' · ' + shd.name + ' (' + fin.name + ')');
      setTxt('out-base-price', '$' + (sys.price + len.price));
      setTxt('out-art-price', '$' + (fin.price + art.price));
      setTxt('out-care-price', '$' + carePrice);
      setTxt('out-duration', totalMins + ' min');
      setTxt('out-total', '$' + totalPrice);

      var payload = {
        state: state,
        summary: sys.name + ' · ' + state.shape + ' (' + len.name + ') · ' + shd.name + ' / ' + fin.name + ' · ' + art.name,
        totalPrice: totalPrice,
        totalMins: totalMins
      };
      try { localStorage.setItem(DESIGN_KEY, JSON.stringify(payload)); } catch (e) {}
      if (typeof window.__refreshBookingDesk === 'function') window.__refreshBookingDesk();
    }

    form.addEventListener('click', function (ev) {
      var shapeBtn = ev.target.closest('[data-shape]');
      if (shapeBtn) { state.shape = shapeBtn.getAttribute('data-shape'); computeAndSave(); return; }
      var lenBtn = ev.target.closest('[data-length]');
      if (lenBtn) { state.length = lenBtn.getAttribute('data-length'); computeAndSave(); return; }
      var shdBtn = ev.target.closest('[data-nb-shade]');
      if (shdBtn) { state.shade = shdBtn.getAttribute('data-nb-shade'); computeAndSave(); return; }
    });

    form.addEventListener('change', function () {
      if (elSys) state.system = elSys.value;
      if (elFinish) state.finish = elFinish.value;
      if (elArt) state.art = elArt.value;
      if (elSoak) state.soakOff = elSoak.checked;
      if (elParaffin) state.paraffin = elParaffin.checked;
      if (elOil) state.oilRoller = elOil.checked;
      computeAndSave();
    });

    var sendBtn = document.getElementById('send-design-btn');
    if (sendBtn) {
      sendBtn.addEventListener('click', function () {
        computeAndSave();
        var standaloneTab = document.querySelector('[data-standalone-view="book"]');
        if (standaloneTab) {
          standaloneTab.click();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.location.href = 'book.html#booking-desk';
        }
      });
    }

    computeAndSave();
  }

  /* ---------- 5. Lookbook Filter (menu.html) ---------- */
  function initLookbookFilter() {
    var btns = document.querySelectorAll('[data-look-filter]');
    var cards = document.querySelectorAll('[data-look-cat]');
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var cat = b.getAttribute('data-look-filter');
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        cards.forEach(function (c) {
          c.style.display = (cat === 'all' || c.getAttribute('data-look-cat') === cat) ? 'flex' : 'none';
        });
      });
    });
  }

  /* ---------- 6. Artist Picker & Booking Desk (book.html) ---------- */
  var ARTISTS = {
    mina: { name: 'Mina Takahashi', role: 'Lead Japanese Soft-Gel Specialist' },
    clara: { name: 'Clara Vance', role: 'Sculpted Extensions & 3D Art' },
    sora: { name: 'Sora Lind', role: 'BIAB & Natural Nail Care' }
  };

  function initBookingDesk() {
    var form = document.getElementById('atelier-booking-form');
    if (!form) return;

    var selectedArtist = 'mina';
    var artistSelect = document.getElementById('bk-artist');

    function syncArtists() {
      document.querySelectorAll('[data-artist-card]').forEach(function (card) {
        var match = card.getAttribute('data-artist-card') === selectedArtist;
        card.classList.toggle('is-selected', match);
        var btn = card.querySelector('.artist-pick-btn');
        if (btn) {
          btn.textContent = match ? 'Selected Artist' : 'Book With Artist';
          btn.className = 'btn artist-pick-btn ' + (match ? 'btn-primary' : 'btn-secondary');
        }
      });
      if (artistSelect) artistSelect.value = selectedArtist;
    }

    function refreshLinkedDesign() {
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem(DESIGN_KEY) || 'null'); } catch (e) {}
      var txt = document.getElementById('linked-design-text');
      var clearBtn = document.getElementById('clear-design-btn');
      var estPrice = document.getElementById('bk-est-price');
      var estTime = document.getElementById('bk-est-time');

      if (saved && saved.totalPrice) {
        if (txt) txt.textContent = saved.summary + ' (' + saved.totalMins + ' min · $' + saved.totalPrice + ')';
        if (clearBtn) clearBtn.style.display = 'inline-flex';
        if (estPrice) estPrice.textContent = '$' + saved.totalPrice;
        if (estTime) estTime.textContent = saved.totalMins + ' min';
      } else {
        if (txt) txt.textContent = 'No custom nail set linked yet — standard Japanese Soft Gel ($68 · 65 min) pre-selected.';
        if (clearBtn) clearBtn.style.display = 'none';
        if (estPrice) estPrice.textContent = '$68';
        if (estTime) estTime.textContent = '65 min';
      }
    }

    window.__refreshBookingDesk = refreshLinkedDesign;

    document.querySelectorAll('[data-artist-card]').forEach(function (card) {
      var btn = card.querySelector('.artist-pick-btn');
      if (!btn) return;
      btn.addEventListener('click', function () {
        selectedArtist = card.getAttribute('data-artist-card');
        syncArtists();
      });
    });

    if (artistSelect) {
      artistSelect.addEventListener('change', function () {
        selectedArtist = artistSelect.value;
        syncArtists();
      });
    }

    var clearBtn = document.getElementById('clear-design-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        try { localStorage.removeItem(DESIGN_KEY); } catch (e) {}
        refreshLinkedDesign();
      });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nameEl = document.getElementById('bk-name');
      var emailEl = document.getElementById('bk-email');
      var dateEl = document.getElementById('bk-date');
      var timeEl = document.getElementById('bk-time');
      var errEl = document.getElementById('bk-error');
      var confBox = document.getElementById('bk-confirmation');

      var gName = nameEl ? nameEl.value.trim() : '';
      var gEmail = emailEl ? emailEl.value.trim() : '';
      var gDate = dateEl ? dateEl.value.trim() : '';
      var gTime = timeEl ? timeEl.options[timeEl.selectedIndex].text : '11:00 AM';

      if (gName.length < 2) {
        if (errEl) errEl.textContent = 'Please enter your full name.';
        if (nameEl) nameEl.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(gEmail)) {
        if (errEl) errEl.textContent = 'Please enter a valid email address.';
        if (emailEl) emailEl.focus();
        return;
      }
      if (!gDate) {
        if (errEl) errEl.textContent = 'Please choose an appointment date.';
        if (dateEl) dateEl.focus();
        return;
      }
      if (errEl) errEl.textContent = '';

      var artist = ARTISTS[selectedArtist] || ARTISTS.mina;
      var estPrice = document.getElementById('bk-est-price');
      var estTime = document.getElementById('bk-est-time');
      var code = 'LG-' + (1000 + ((gName.length * 317 + gDate.length * 131 + Date.now()) % 8999));

      var codeEl = document.getElementById('conf-code');
      var detEl = document.getElementById('conf-details');
      if (codeEl) codeEl.textContent = code;
      if (detEl) {
        detEl.textContent =
          'Reserved for ' + gName + ' (' + gEmail + ') with ' + artist.name + ' on ' + gDate + ' at ' + gTime +
          ' · Est. ' + (estPrice ? estPrice.textContent : '$68') + ' (' + (estTime ? estTime.textContent : '65 min') +
          '). Your custom shade & shape notes have been attached for your artist.';
      }
      if (confBox) {
        confBox.classList.add('is-visible');
        confBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    syncArtists();
    refreshLinkedDesign();
  }

  /* ---------- 7. Standalone 3-View Switcher ---------- */
  function initStandaloneViews() {
    var btns = document.querySelectorAll('[data-standalone-view]');
    if (!btns.length) return;
    var panels = document.querySelectorAll('[data-view-panel]');
    function show(id) {
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-view-panel') !== id; });
      btns.forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-standalone-view') === id ? 'page' : 'false'); });
      if (id === 'book' && typeof window.__refreshBookingDesk === 'function') window.__refreshBookingDesk();
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        show(b.getAttribute('data-standalone-view'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    show('home');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemes();
    initDrawer();
    initHeroSwatches();
    initNailCustomizer();
    initLookbookFilter();
    initBookingDesk();
    initStandaloneViews();
  });
})();
