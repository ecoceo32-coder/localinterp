/* LOCAL INTERPRETER (로컬인터프) — site behaviour */
(function () {
  'use strict';

  /* 폼 백엔드: 모든 홈페이지 공용 Google Apps Script 웹앱(assets/intake.js) — 무료, 접수 건수 제한 없음.
     두 폼 모두 같은 웹앱으로 보내고 site/form 값으로 통역 요청·통역사 등록을 구분한다.
     FORM_ACTION은 자바스크립트가 꺼진 브라우저의 기본 전송용, FORM_AJAX는 화면 전환 없는 전송용. */
  var FORM_ACTION = 'https://script.google.com/macros/s/AKfycbzUdCHz-QzJ_j--yq1klr6GLsvODcN6lSFvLZ2AtEyr4Tjj36pgZISmFRJFI0fgggoC/exec';
  var FORM_AJAX = FORM_ACTION;

  /* ---------- mobile menu ---------- */
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');

  var MENU_LABEL = {
    ko: ['메뉴 열기', '메뉴 닫기'],
    en: ['Open menu', 'Close menu'],
    ja: ['メニューを開く', 'メニューを閉じる'],
    zh: ['打开菜单', '关闭菜单']
  };

  function menuLabel(open) {
    var l = (window.LI_I18N && window.LI_I18N.get()) || 'ko';
    var pair = MENU_LABEL[l] || MENU_LABEL.ko;
    return open ? pair[1] : pair[0];
  }

  function closeMenu() {
    if (!header) { return; }
    header.classList.remove('is-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', menuLabel(false));
    }
  }

  if (header && toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', menuLabel(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') { closeMenu(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1060) { closeMenu(); }
    });
  }

  /* ---------- local clocks ---------- */
  var clocks = Array.prototype.slice.call(document.querySelectorAll('[data-tz]'));
  if (clocks.length) {
    var fmt = {};
    clocks.forEach(function (node) {
      var tz = node.getAttribute('data-tz');
      try {
        fmt[tz] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz });
      } catch (e) {
        fmt[tz] = null;
      }
    });
    var renderClocks = function () {
      var now = new Date();
      clocks.forEach(function (node) {
        var tz = node.getAttribute('data-tz');
        if (!fmt[tz]) { node.textContent = '--:--'; return; }
        node.textContent = fmt[tz].format(now);
      });
    };
    renderClocks();
    window.setInterval(renderClocks, 30000);
  }

  /* ---------- hero showcase ---------- */
  (function () {
    var frame = document.getElementById('hero-frame');
    if (!frame) { return; }
    var shots = Array.prototype.slice.call(frame.querySelectorAll('.hero-shot'));
    var dots = Array.prototype.slice.call(frame.querySelectorAll('[data-dot]'));
    if (shots.length < 2) { return; }

    var index = 0;
    var timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(next) {
      index = (next + shots.length) % shots.length;
      shots.forEach(function (img, i) { img.classList.toggle('is-active', i === index); });
      dots.forEach(function (dot, i) { dot.setAttribute('aria-current', i === index ? 'true' : 'false'); });
    }

    function start() {
      if (reduce || timer) { return; }
      timer = window.setInterval(function () { show(index + 1); }, 6500);
    }

    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var i = parseInt(dot.getAttribute('data-dot'), 10) || 0;
        show(i);
        stop();
        start();
      });
    });

    frame.addEventListener('mouseenter', stop);
    frame.addEventListener('mouseleave', start);
    frame.addEventListener('focusin', stop);
    frame.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });

    show(0);
    start();
  })();

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- forms ---------- */
  var COPY = {
    ko: {
      sending: '보내는 중입니다. 창을 닫지 말아 주세요.',
      invalid: '필수 항목을 확인해 주세요.',
      failed: '접수 여부를 확인하지 못했습니다. 이미 접수되었을 수 있으니 다시 누르지 마시고, 확인이 필요하시면 info@localinterp.com으로 알려 주세요.',
      sent: '접수되었습니다. 확인 화면으로 이동합니다.',
      sendingBtn: '보내는 중',
      sentBtn: '접수 완료',
      failedBtn: '전송 확인 필요',
      langName: '한국어',
      thanks: 'thanks.html'
    },
    en: {
      sending: 'Sending your request. Please keep this window open.',
      invalid: 'Please check the required fields.',
      failed: 'We could not confirm the delivery. It may already have been received, so please do not press again — email info@localinterp.com if you need confirmation.',
      sent: 'Received. Moving to the confirmation page.',
      sendingBtn: 'Sending',
      sentBtn: 'Received',
      failedBtn: 'Check required',
      langName: 'English',
      thanks: 'thanks.html'
    },
    ja: {
      sending: '送信しています。この画面を閉じずにお待ちください。',
      invalid: '必須項目をご確認ください。',
      failed: '受付を確認できませんでした。すでに受け付けられている可能性があるため、再度押さず、確認が必要な場合は info@localinterp.com までお知らせください。',
      sent: '受け付けました。確認画面へ移動します。',
      sendingBtn: '送信中',
      sentBtn: '受付完了',
      failedBtn: '送信確認が必要',
      langName: '日本語',
      thanks: 'thanks.html'
    },
    zh: {
      sending: '正在提交，请勿关闭此窗口。',
      invalid: '请核对必填项。',
      failed: '未能确认是否受理。可能已经提交，请勿再次点击；如需确认，请发送邮件至 info@localinterp.com。',
      sent: '已受理。正在前往确认页面。',
      sendingBtn: '提交中',
      sentBtn: '已受理',
      failedBtn: '需确认提交',
      langName: '中文',
      thanks: 'thanks.html'
    }
  };

  function lang() {
    var l = window.LI_I18N && window.LI_I18N.get();
    return COPY[l] ? l : 'ko';
  }

  function langName() {
    return COPY[lang()].langName;
  }

  /* Shared intake field keys stay in their canonical Korean form (the form controls' name attributes)
     in every language, so the sheet gets the same columns whichever language the visitor used.
     Mirrors assets/intake.js collect(): standard keys 이름·이메일·연락처·문의 내용 are lifted out first. */
  var NAME_KEY_RE = /이름|성함|담당자|신청자/;
  var EMAIL_KEY_RE = /이메일|메일/;
  var PHONE_KEY_RE = /연락처|휴대폰|전화/;
  var MSG_KEY_RE = /문의|내용|요청|메모|상세|궁금|고민/;

  function collectCanonical(form, extra) {
    var items = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      var name = el.name || '';
      if (!name || name.charAt(0) === '_') { return; }
      if (name === 'site' || name === 'form' || name === 'page') { return; }
      if (el.type === 'checkbox' || el.type === 'password' || el.type === 'file' || el.type === 'submit' || el.type === 'button') { return; }
      if (el.type === 'hidden' && (name === 'email' || name === 'subject')) { return; }
      var val = String(el.value == null ? '' : el.value).replace(/\s+/g, ' ').trim();
      if (!val) { return; }
      items.push([name, val]);
    });

    var used = {};
    function take(re) {
      for (var i = 0; i < items.length; i++) {
        if (used[i]) { continue; }
        if (re.test(items[i][0])) { used[i] = 1; return items[i][1]; }
      }
      return '';
    }

    var out = {};
    var nameVal = take(NAME_KEY_RE);
    var emailVal = take(EMAIL_KEY_RE);
    var phoneVal = take(PHONE_KEY_RE);
    var message = take(MSG_KEY_RE);
    if (nameVal) { out['이름'] = nameVal; }
    if (emailVal) { out['이메일'] = emailVal; }
    if (phoneVal) { out['연락처'] = phoneVal; }
    if (!message) {
      var summary = [];
      items.forEach(function (it, i) {
        if (used[i] || summary.length >= 4) { return; }
        used[i] = 1;
        summary.push(it[0] + ': ' + it[1]);
      });
      message = summary.join(' · ');
    }
    if (message) { out['문의 내용'] = message; }
    items.forEach(function (it, i) {
      if (used[i]) { return; }
      var key = it[0];
      if (Object.prototype.hasOwnProperty.call(out, key)) { key = key + ' (' + i + ')'; }
      out[key] = it[1];
    });
    if (extra) {
      Object.keys(extra).forEach(function (k) {
        var v = String(extra[k] == null ? '' : extra[k]).replace(/\s+/g, ' ').trim();
        if (v) { out[k] = v; }
      });
    }
    return out;
  }

  function digits(value) {
    return String(value || '').replace(/[^0-9]/g, '');
  }

  function fieldOf(el) {
    return el.closest ? el.closest('.field') : null;
  }

  function markInvalid(el, on) {
    var wrap = fieldOf(el);
    if (wrap) { wrap.classList.toggle('is-invalid', !!on); }
    if (on) { el.setAttribute('aria-invalid', 'true'); } else { el.removeAttribute('aria-invalid'); }
  }

  function checkForm(form) {
    var firstBad = null;
    var controls = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
    controls.forEach(function (el) {
      if (el.type === 'hidden' || el.name === '_honey') { return; }
      var bad = false;
      if (el.type === 'checkbox') {
        bad = el.required && !el.checked;
      } else if (el.required && !String(el.value || '').trim()) {
        bad = true;
      } else if (el.type === 'email' && String(el.value || '').trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) {
        bad = true;
      } else if (el.type === 'tel' && String(el.value || '').trim() && digits(el.value).length < 7) {
        bad = true;
      }
      markInvalid(el, bad);
      if (bad && !firstBad) { firstBad = el; }
    });
    return firstBad;
  }

  function collect(form) {
    var body = {};
    function put(name, value) {
      if (!name) { return; }
      body[name] = Object.prototype.hasOwnProperty.call(body, name)
        ? body[name] + ', ' + value
        : value;
    }
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) { return; }
      if (el.type === 'checkbox') {
        if (el.checked) { put(el.name, '동의'); }
        return;
      }
      if (el.type === 'submit' || el.type === 'button') { return; }
      put(el.name, (el.value || '').trim());
    });
    var mail = form.querySelector('input[type="email"]');
    if (mail && String(mail.value || '').trim()) {
      var addr = String(mail.value).trim();
      /* FormSubmit은 email 필드가 있으면 그 값을 Reply-To로 쓰고, _replyto도 함께 보낸다 */
      put('email', addr);
      put('_replyto', addr);
    }
    put('언어', langName());
    put('보낸 페이지', window.location.href);
    return body;
  }

  function setupForm(opts) {
    var form = document.getElementById(opts.formId);
    if (!form) { return; }
    var endpoint = opts.endpoint || FORM_AJAX;
    var statusEl = document.getElementById(opts.statusId);
    var doneEl = document.getElementById(opts.doneId);
    var submitBtn = document.getElementById(opts.submitId);
    var label = submitBtn ? submitBtn.textContent : '';
    var busy = false;

    form.setAttribute('action', FORM_ACTION);
    form.setAttribute('method', 'post');

    function setStatus(text, isError) {
      if (!statusEl) { return; }
      statusEl.textContent = text || '';
      statusEl.classList.toggle('is-error', !!isError);
    }

    form.addEventListener('input', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') {
        markInvalid(e.target, false);
      }
      if (statusEl && statusEl.classList.contains('is-error')) { setStatus('', false); }
    });
    form.addEventListener('change', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') {
        markInvalid(e.target, false);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) { return; }
      var copy = COPY[lang()];
      var bad = checkForm(form);
      if (bad) {
        setStatus(copy.invalid, true);
        if (bad.focus) { bad.focus({ preventScroll: false }); }
        return;
      }

      busy = true;
      setStatus(copy.sending, false);
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = copy.sendingBtn; }
      form.setAttribute('aria-busy', 'true');

      var controller = (typeof AbortController === 'function') ? new AbortController() : null;
      var timer = controller ? window.setTimeout(function () { controller.abort(); }, 25000) : null;

      var formName = opts.type === 'register' ? '통역사 등록' : '통역 요청';
      /* 통역사 등록은 서버에서 등록 안내용 확인 메일을 보내도록 사이트 키를 따로 쓴다 */
      var siteKey = opts.type === 'register' ? 'localinterp-register' : 'localinterp';
      Intake.send(siteKey, formName, collectCanonical(form, { '언어': langName() })).then(function (ok) {
        if (timer) { window.clearTimeout(timer); }
        if (!ok) { throw new Error('submit_failed'); }
        return true;
      }).then(function () {
        /* 접수 후에는 버튼을 다시 살리지 않는다 — 중복 제출 방지 */
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = COPY[lang()].sentBtn; }
        form.setAttribute('aria-busy', 'false');
        setStatus(COPY[lang()].sent, false);
        window.location.href = COPY[lang()].thanks + '?type=' + opts.type;
      }).catch(function () {
        if (timer) { window.clearTimeout(timer); }
        /* 실패로 보여도 서버에는 접수되었울 수 있다. 다시 살리면 중복 접수가 생기므로 잠근 채로 둔다. */
        form.setAttribute('aria-busy', 'false');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = COPY[lang()].failedBtn; }
        setStatus(COPY[lang()].failed, true);
      });
    });

    if (doneEl) { doneEl.hidden = true; }
  }

  setupForm({ formId: 'request-form', statusId: 'request-status', doneId: 'request-done', submitId: 'request-submit', endpoint: FORM_AJAX, type: 'request' });
  setupForm({ formId: 'register-form-el', statusId: 'register-status', doneId: 'register-done', submitId: 'register-submit', endpoint: FORM_AJAX, type: 'register' });

  /* ---------- roster → request form prefill ---------- */
  (function prefillRequest() {
    var form = document.getElementById('request-form');
    if (!form) { return; }
    var params = new URLSearchParams(window.location.search);
    var country = params.get('region') || '';
    var city = params.get('city') || '';
    var langPair = params.get('lang') || '';
    /* ?lang=ko|en|ja|zh 는 화면 언어 파라미터이므로 언어쌍 프리필에서 제외한다 */
    if (langPair === 'ko' || langPair === 'en' || langPair === 'ja' || langPair === 'zh') { langPair = ''; }
    var field = params.get('field') || '';
    var filled = false;

    function setSelect(id, value) {
      var el = document.getElementById(id);
      if (!el || !value) { return; }
      var match = Array.prototype.filter.call(el.options, function (o) { return o.value === value || o.textContent.trim() === value; })[0];
      if (match) { el.value = match.value; filled = true; }
    }

    function setInput(id, value) {
      var el = document.getElementById(id);
      if (!el || !value || el.value) { return; }
      el.value = value;
      filled = true;
    }

    var parts = langPair.split('·').filter(Boolean);
    var hasKo = parts.indexOf('한국어') !== -1;
    var others = parts.filter(function (item) { return item !== '한국어'; });
    var pair = hasKo ? (others.length ? '한국어 ↔ ' + others.join('·') : '한국어') : parts.join('·');
    /* JA/ZH 화면에서는 언어 이름을 해당 언어로 바꿔 보여 준다 */
    var ui = window.LI_I18N && window.LI_I18N.get();
    var RD = window.LI_ROSTER_I18N && window.LI_ROSTER_I18N[ui];
    if (RD && RD.langs && pair) {
      pair = pair.split('·').map(function (item) {
        var t = item.trim();
        if (t.indexOf('↔') !== -1) {
          return t.split('↔').map(function (x) { return RD.langs[x.trim()] || x.trim(); }).join(' ↔ ');
        }
        return RD.langs[t] || t;
      }).join('·');
    }

    setSelect('r-country', country);
    setInput('r-city', city);
    setInput('r-lang', pair);
    setSelect('r-field', field);

    if (filled) {
      var note = document.getElementById('request-prefill');
      if (note) { note.hidden = false; }
      var countryEl = document.getElementById('r-country');
      if (countryEl) { markInvalid(countryEl, false); }
    }
  })();

  /* keep menu aria label in sync with language */
  document.addEventListener('li:lang', function () {
    Array.prototype.forEach.call(document.querySelectorAll('.form-status'), function (el) {
      el.textContent = '';
      el.classList.remove('is-error');
    });
    if (!toggle || !header) { return; }
    var open = header.classList.contains('is-open');
    toggle.setAttribute('aria-label', menuLabel(open));
  });
})();
