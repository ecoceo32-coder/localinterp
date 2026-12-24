/* LOCAL INTERPRETER (로컬인터프) — 통역사 현황 필터·검색·국가 가이드 (KO/EN/JA/ZH) */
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
  var sumNote = document.querySelector('.roster-sumnote');

  var guides = {};
  try {
    guides = JSON.parse((document.getElementById('roster-guides') || {}).textContent || '{}');
  } catch (e) { guides = {}; }

  var RD = window.LI_ROSTER_I18N || {};

  /* 언어 버튼을 누르기 전(초기 로드)에는 i18n.js가 아직 실행되지 않았을 수 있어 URL의 화면 언어를 미리 읽어 둔다. */
  var initialUiLang = (function () {
    try {
      var p = new URLSearchParams(window.location.search);
      var l = p.get('lang');
      if (l === 'en' || l === 'ja' || l === 'zh') { return l; }
      var u = p.get('uilang');
      if (u === 'en' || u === 'ja' || u === 'zh') { return u; }
    } catch (e) { /* ignore */ }
    return '';
  })();

  var cityGroups = citySelect ? Array.prototype.slice.call(citySelect.querySelectorAll('optgroup')) : [];
  var state = { country: '', city: '', lang: '', query: '', verified: false };
  var total = cards.length;

  function uiLang() {
    var l = window.LI_I18N ? window.LI_I18N.get() : 'ko';
    return (l === 'en' || l === 'ja' || l === 'zh') ? l : 'ko';
  }

  function isEn() { return uiLang() === 'en'; }

  function isCjk() {
    var l = uiLang();
    return l === 'ja' || l === 'zh';
  }

  /* ---------- JA/ZH label dictionary ---------- */
  var SECTIONS = ['misc', 'countries', 'cities', 'langs', 'tags', 'faq', 'guidesBadge'];

  function dictLookup(lang, key) {
    var d = RD[lang];
    if (!d) { return null; }
    for (var i = 0; i < SECTIONS.length; i++) {
      var sec = d[SECTIONS[i]];
      if (sec && Object.prototype.hasOwnProperty.call(sec, key)) { return sec[key]; }
    }
    return null;
  }

  function badgeText(lang, ko) {
    var m = /^경력 (\d+)년$/.exec(ko);
    if (m) { return lang === 'ja' ? '経歴' + m[1] + '年' : '经历' + m[1] + '年'; }
    m = /^경력 (\d+)년 이상$/.exec(ko);
    if (m) { return lang === 'ja' ? '経歴' + m[1] + '年以上' : '经历' + m[1] + '年以上'; }
    m = /^경력 (\d+~\d+)년$/.exec(ko);
    if (m) { return lang === 'ja' ? '経歴' + m[1] + '年' : '经历' + m[1] + '年'; }
    return null;
  }

  /* Korean label → text in the selected language (null when not translated) */
  function translate(lang, ko) {
    var text = String(ko || '').replace(/\s+/g, ' ').trim();
    if (!text) { return null; }
    var hit = dictLookup(lang, text);
    if (hit) { return hit; }
    var b = badgeText(lang, text);
    if (b) { return b; }
    /* "서울 · 96명" (optgroup) */
    var g = /^(.+) · (\d+)명$/.exec(text);
    if (g) {
      var cn = dictLookup(lang, g[1]);
      if (cn) { return cn + ' · ' + g[2] + (lang === 'ja' ? '名' : '人'); }
    }
    /* "서울 (47)" (filter option) */
    var o = /^(.+) \((\d+)\)$/.exec(text);
    if (o) {
      var on = dictLookup(lang, o[1]);
      if (on) { return on + ' (' + o[2] + ')'; }
    }
    /* "서울 45" (guide city chip) — the count lives in <small>, which setNodeText re-attaches */
    var c = /^(.+?) (\d+)$/.exec(text);
    if (c) {
      var cc = dictLookup(lang, c[1]);
      if (cc) { return cc; }
    }
    /* "한국 통역사 94명 보기" (guide jump button) */
    var j = /^(.+?) 통역사 (\d+)명 보기$/.exec(text);
    if (j) {
      var jn = dictLookup(lang, j[1]) || j[1];
      return lang === 'ja' ? '「' + jn + '」の通訳者 ' + j[2] + '名を見る' : '查看' + jn + '译员 ' + j[2] + '名';
    }
    return null;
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
    var l = uiLang();
    if (l === 'en') {
      return shown === total ? total + ' interpreters' : 'Showing ' + shown + ' of ' + total;
    }
    if (l === 'ja') {
      return shown === total ? '全' + total + '名' : shown + '名を表示（全' + total + '名）';
    }
    if (l === 'zh') {
      return shown === total ? '共 ' + total + ' 名' : '显示 ' + shown + ' / 共 ' + total + ' 名';
    }
    return shown === total ? '전체 ' + total + '명' : shown + '명 표시 (전체 ' + total + '명)';
  }

  function guideExtra(lang, country) {
    var g = country ? guides[country] : null;
    if (!g || !g.ko) { return null; }
    var d = RD[lang];
    if (d && d.guides && d.guides[g.ko.key]) { return d.guides[g.ko.key]; }
    return null;
  }

  function renderGuide() {
    if (!guideLive) { return; }
    var g = state.country ? guides[state.country] : null;
    if (!g) { guideLive.hidden = true; return; }
    var lang = uiLang();
    var base = lang === 'en' ? g.en : g.ko;
    var extra = (lang === 'ja' || lang === 'zh') ? guideExtra(lang, state.country) : null;
    if (extra) {
      guideTitle.textContent = extra.name + ' · ' + extra.title;
      guideIntro.textContent = extra.intro;
    } else {
      guideTitle.textContent = base.name + ' · ' + base.title;
      guideIntro.textContent = base.intro;
    }
    if (guideLink) { guideLink.setAttribute('href', '#guide-' + g.ko.key); }
    guideLive.hidden = false;
  }

  function syncUrl() {
    try {
      /* 화면 언어는 ?lang(ko|en|ja|zh), 언어 필터는 ?lang=<언어명>으로 유지한다.
         두 값이 겹치면 필터를 ?lang에 두고 화면 언어는 ?uilang에 남긴다. */
      var params = new URLSearchParams();
      if (state.country) { params.set('country', state.country); }
      if (state.city) { params.set('city', state.city); }
      var ui = uiLang();
      if (state.lang) {
        params.set('lang', state.lang);
        if (ui !== 'ko') { params.set('uilang', ui); }
        else if (initialUiLang) { params.set('uilang', initialUiLang); }
      } else {
        if (ui !== 'ko') { params.set('lang', ui); }
        else if (initialUiLang) { params.set('lang', initialUiLang); }
      }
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

  /* ---------- KO / EN / JA / ZH 전환 ---------- */
  var enNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  enNodes.forEach(function (el) {
    if (el.dataset.ko === undefined) {
      el.dataset.ko = el.textContent;
      el.dataset.koHtml = el.innerHTML;
    }
  });

  var groupNodes = cityGroups.slice();
  groupNodes.forEach(function (group) {
    if (!group.dataset.koLabel) { group.dataset.koLabel = group.getAttribute('label') || ''; }
  });

  var guideCards = Array.prototype.slice.call(document.querySelectorAll('.guide-card'));

  var placeholders = {
    ko: '예: 반도체, 공장 실사, 도쿄, 스페인어',
    en: 'e.g. semiconductor, plant audit, Tokyo, Spanish',
    ja: '例：半導体、工場視察、東京、スペイン語',
    zh: '例：半导体、工厂验厂、东京、西班牙语'
  };

  function setNodeText(el, text) {
    var small = el.querySelector ? el.querySelector('small') : null;
    if (small) {
      el.innerHTML = '';
      el.appendChild(document.createTextNode(text + ' '));
      var clone = small.cloneNode(true);
      el.appendChild(clone);
      return;
    }
    el.textContent = text;
  }

  function applyGuideCards(lang) {
    guideCards.forEach(function (card) {
      var key = (card.id || '').replace(/^guide-/, '');
      var extra = (lang === 'ja' || lang === 'zh') ? ((RD[lang] && RD[lang].guides) || {})[key] : null;
      if (!extra) { return; }
      var h3 = card.querySelector('h3');
      var title = card.querySelector('.g-title');
      var intro = card.querySelector('.g-intro');
      var dds = card.querySelectorAll('.guide-dl dd');
      if (h3) { h3.textContent = extra.name; }
      if (title) { title.textContent = extra.title; }
      if (intro) { intro.textContent = extra.intro; }
      if (dds.length > 1) {
        dds[0].textContent = extra.demand;
        dds[1].textContent = extra.merit;
      }
    });
  }

  function applyLang() {
    var lang = uiLang();
    enNodes.forEach(function (el) {
      var ko = el.dataset.ko || '';
      var value;
      if (lang === 'ko') {
        el.innerHTML = el.dataset.koHtml !== undefined && el.dataset.koHtml !== '' ? el.dataset.koHtml : el.dataset.ko;
        return;
      }
      if (lang === 'en') {
        value = el.getAttribute('data-en');
      } else {
        value = translate(lang, ko);
        if (!value) { value = el.getAttribute('data-en'); }
      }
      if (value) { setNodeText(el, value); }
    });
    groupNodes.forEach(function (group) {
      var label = group.dataset.koLabel || '';
      if (lang === 'ko') { group.setAttribute('label', label); return; }
      var t = translate(lang, label);
      group.setAttribute('label', t || label);
    });
    applyGuideCards(lang);
    if (searchInput) {
      searchInput.setAttribute('placeholder', placeholders[lang] || placeholders.ko);
    }
    if (sumNote) { sumNote.hidden = !(lang === 'ja' || lang === 'zh'); }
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
