/* LOCAL INTERP (로컬인터프) — site behaviour */
(function () {
  'use strict';

  /* 폼 백엔드: FormSubmit(https://formsubmit.co) — 무료, 접수 건수 제한 없음.
     두 폼 모두 같은 주소로 보내고 hidden _subject 값으로 등록/의뢰를 구분한다.
     FORM_ACTION은 자바스크립트가 꺼진 브라우저의 기본 전송용, FORM_AJAX는 화면 전환 없는 전송용. */
  var FORM_ACTION = 'https://formsubmit.co/ecoceo32@gmail.com';
  var FORM_AJAX = 'https://formsubmit.co/ajax/ecoceo32@gmail.com';

  /* ---------- mobile menu ---------- */
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');

  function closeMenu() {
    if (!header) { return; }
    header.classList.remove('is-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', window.LI_I18N && window.LI_I18N.get() === 'en' ? 'Open menu' : '메뉴 열기');
    }
  }

  if (header && toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? (window.LI_I18N && window.LI_I18N.get() === 'en' ? 'Close menu' : '메뉴 닫기') : (window.LI_I18N && window.LI_I18N.get() === 'en' ? 'Open menu' : '메뉴 열기'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') { closeMenu(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) { closeMenu(); }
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
      failed: '전송이 확인되지 않았습니다. 다시 한 번 눌러 주세요. 계속 안 되면 info@localinterp.com으로 알려 주세요.',
      sendingBtn: '보내는 중',
      thanks: 'thanks.html'
    },
    en: {
      sending: 'Sending your request. Please keep this window open.',
      invalid: 'Please check the required fields.',
      failed: 'We could not confirm the delivery. Please press once more. If it keeps failing, email info@localinterp.com.',
      sendingBtn: 'Sending',
      thanks: 'thanks.html'
    }
  };

  function lang() {
    return window.LI_I18N && window.LI_I18N.get() === 'en' ? 'en' : 'ko';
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
    var body = new FormData();
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) { return; }
      if (el.type === 'checkbox') {
        if (el.checked) { body.append(el.name, '동의'); }
        return;
      }
      if (el.type === 'submit' || el.type === 'button') { return; }
      body.append(el.name, (el.value || '').trim());
    });
    var mail = form.querySelector('input[type="email"]');
    if (mail && String(mail.value || '').trim()) {
      var addr = String(mail.value).trim();
      /* FormSubmit은 email 필드가 있으면 그 값을 Reply-To로 쓰고, _replyto도 함께 보낸다 */
      body.append('email', addr);
      body.append('_replyto', addr);
    }
    var langNow = lang();
    body.append('언어', langNow === 'en' ? 'English' : '한국어');
    body.append('보낸 페이지', window.location.href);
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

      var controller = (typeof AbortController === 'function') ? new AbortController() : null;
      var timer = controller ? window.setTimeout(function () { controller.abort(); }, 25000) : null;

      fetch(endpoint, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          'Accept': 'application/json'
        },
        body: collect(form),
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        if (timer) { window.clearTimeout(timer); }
        return res.text().then(function (text) {
          var data = null;
          try { data = JSON.parse(text); } catch (err) { data = null; }
          if (res.ok && (!data || data.ok === true || String(data.success) === 'true')) { return true; }
          throw new Error('submit_failed');
        });
      }).then(function () {
        window.location.href = copy.thanks + '?type=' + opts.type;
      }).catch(function () {
        if (timer) { window.clearTimeout(timer); }
        busy = false;
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = label; }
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
    var others = parts.filter(function (item) { return item !== '한국어'; });
    var pair = others.length ? '한국어 ↔ ' + others.join('·') : parts.join('·');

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
  document.addEventListener('li:lang', function (e) {
    Array.prototype.forEach.call(document.querySelectorAll('.form-status'), function (el) {
      el.textContent = '';
      el.classList.remove('is-error');
    });
    if (!toggle || !header) { return; }
    var open = header.classList.contains('is-open');
    var en = e.detail && e.detail.lang === 'en';
    toggle.setAttribute('aria-label', open ? (en ? 'Close menu' : '메뉴 닫기') : (en ? 'Open menu' : '메뉴 열기'));
  });
})();
