/* LOCAL INTERP (로컬인터프) — 통역사 현황 필터·검색·국가 가이드 */
(function () {
  'use strict';

  var grid = document.getElementById('roster-grid');
  if (!grid) { return; }

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.r-card'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.country-tab'));
  var citySelect = document.getElementById('city-filter');
  var langSelect = document.getElementById('lang-filter');
  var searchInput = document.getElementById('roster-search');
  var verifiedBox = document.getElementById('verified-only');
  var countEl = document.getElementById('roster-count');
  var emptyEl = document.getElementById('roster-empty');
  var resetBtn = document.getElementById('roster-reset');
  var guideLive = document.getElementById('guide-live');
  var guideTitle = document.getElementById('guide-live-title');
  var guideIntro = document.getElementById('guide-live-intro');
  var guideLink = document.getElementById('guide-live-link');

  var guides = {};
  try {
    guides = JSON.parse((document.getElementById('roster-guides') || {}).textContent || '{}');
  } catch (e) { guides = {}; }

  var cityGroups = citySelect ? Array.prototype.slice.call(citySelect.querySelectorAll('optgroup')) : [];
  var state = { country: '', city: '', lang: '', query: '', verified: false };
  var total = cards.length;

  function isEn() {
    return !!(window.LI_I18N && window.LI_I18N.get() === 'en');
  }

  function norm(value) {
    return String(value || '').toLowerCase().replace(/[\s\u00b7,]+/g, '');
  }

  function blobOf(card) {
    return norm(card.getAttribute('data-search')) + ' ' + norm(card.getAttribute('data-search-en'));
  }

  function matches(card) {
    if (state.country && card.getAttribute('data-country') !== state.country) { return false; }
    if (state.city && card.getAttribute('data-city') !== state.city) { return false; }
    if (state.lang && (card.getAttribute('data-langs') || '').split('|').indexOf(state.lang) === -1) { return false; }
    if (state.verified && card.getAttribute('data-verified') !== '1') { return false; }
    if (state.query) {
      var tokens = state.query.split(/\s+/).map(norm).filter(Boolean);
      var blob = blobOf(card);
      for (var i = 0; i < tokens.length; i += 1) {
        if (blob.indexOf(tokens[i]) === -1) { return false; }
      }
    }
    return true;
  }

  function countText(shown) {
    if (isEn()) {
      return shown === total ? total + ' interpreters' : 'Showing ' + shown + ' of ' + total;
    }
    return shown === total ? '전체 ' + total + '명' : shown + '명 표시 (전체 ' + total + '명)';
  }

  function renderGuide() {
    if (!guideLive) { return; }
    var g = state.country ? guides[state.country] : null;
    if (!g) { guideLive.hidden = true; return; }
    var lang = isEn() ? 'en' : 'ko';
    guideTitle.textContent = (isEn() ? g.en.name : g.ko.name) + ' · ' + (isEn() ? g.en.title : g.ko.title);
    guideIntro.textContent = g[lang].intro;
    if (guideLink) { guideLink.setAttribute('href', '#guide-' + g.ko.key); }
    guideLive.hidden = false;
  }

  function syncUrl() {
    try {
      /* 화면 언어(?lang=en|ko)는 i18n.js가 읽는 값이라 지우지 않고 그대로 남긴다. */
      var current = new URLSearchParams(window.location.search).get('lang');
      var uiLang = (current === 'en' || current === 'ko') ? current : null;
      var params = new URLSearchParams();
      if (state.country) { params.set('country', state.country); }
      if (state.city) { params.set('city', state.city); }
      if (state.lang) { params.set('lang', state.lang); }
      else if (uiLang) { params.set('lang', uiLang); }
      if (state.query) { params.set('q', state.query); }
      if (state.verified) { params.set('verified', '1'); }
      var qs = params.toString();
      history.replaceState(null, '', qs ? '?' + qs : window.location.pathname);
    } catch (e) { /* file:// 등에서 무시 */ }
  }

  function syncCityGroups() {
    if (!citySelect) { return; }
    cityGroups.forEach(function (group) {
      group.hidden = !!(state.country && group.getAttribute('data-country') !== state.country);
    });
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = matches(card);
      card.hidden = !ok;
      if (ok) { shown += 1; }
    });
    tabs.forEach(function (tab) {
      tab.setAttribute('aria-selected', tab.getAttribute('data-country') === state.country ? 'true' : 'false');
    });
    if (countEl) { countEl.textContent = countText(shown); }
    syncCityGroups();
    if (emptyEl) { emptyEl.hidden = shown !== 0; }
    renderGuide();
    syncUrl();
  }

  function setCountry(country, keepCity) {
    state.country = country || '';
    if (!keepCity) {
      state.city = '';
      if (citySelect) { citySelect.value = ''; }
    }
    apply();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setCountry(tab.getAttribute('data-country') || '');
    });
  });

  if (citySelect) {
    citySelect.addEventListener('change', function () {
      state.city = citySelect.value;
      apply();
    });
  }

  if (langSelect) {
    langSelect.addEventListener('change', function () {
      state.lang = langSelect.value;
      apply();
    });
  }

  if (verifiedBox) {
    verifiedBox.addEventListener('change', function () {
      state.verified = verifiedBox.checked;
      apply();
    });
  }

  if (searchInput) {
    var timer = null;
    searchInput.addEventListener('input', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        state.query = searchInput.value.trim();
        apply();
      }, 140);
    });
    searchInput.addEventListener('search', function () {
      state.query = searchInput.value.trim();
      apply();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state = { country: '', city: '', lang: '', query: '', verified: false };
      if (searchInput) { searchInput.value = ''; }
      if (citySelect) { citySelect.value = ''; }
      if (langSelect) { langSelect.value = ''; }
      if (verifiedBox) { verifiedBox.checked = false; }
      apply();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.guide-jump'), function (btn) {
    btn.addEventListener('click', function () {
      setCountry(btn.getAttribute('data-jump') || '');
      var target = document.getElementById('roster');
      if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ---------- 한/영 전환 ---------- */
  var enNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  enNodes.forEach(function (el) {
    if (el.dataset.ko === undefined) { el.dataset.ko = el.textContent; }
  });

  var placeholders = {
    ko: '예: 반도체, 공장 실사, 도쿄, 스페인어',
    en: 'e.g. semiconductor, plant audit, Tokyo, Spanish'
  };

  function applyLang() {
    var en = isEn();
    enNodes.forEach(function (el) {
      el.textContent = (en && el.getAttribute('data-en')) ? el.getAttribute('data-en') : el.dataset.ko;
    });
    if (searchInput) {
      searchInput.setAttribute('placeholder', en ? placeholders.en : placeholders.ko);
    }
    apply();
  }

  document.addEventListener('li:lang', applyLang);

  /* ---------- 진입 시 URL 파라미터 반영 ---------- */
  (function initFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var country = params.get('country') || '';
    if (country && tabs.some(function (t) { return t.getAttribute('data-country') === country; })) {
      state.country = country;
    }
    var city = params.get('city') || '';
    if (city && citySelect && Array.prototype.some.call(citySelect.options, function (o) { return o.value === city; })) {
      state.city = city;
      citySelect.value = city;
    }
    var lang = params.get('lang') || '';
    if (lang && langSelect && Array.prototype.some.call(langSelect.options, function (o) { return o.value === lang; })) {
      state.lang = lang;
      langSelect.value = lang;
    }
    var q = params.get('q') || '';
    if (q) {
      state.query = q;
      if (searchInput) { searchInput.value = q; }
    }
    if (params.get('verified') === '1' && verifiedBox) {
      state.verified = true;
      verifiedBox.checked = true;
    }
  })();

  syncCityGroups();
  applyLang();
})();
