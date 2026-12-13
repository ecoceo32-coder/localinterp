/* LOCAL INTERP (로컬인터프) — KO/EN dictionary and switcher */
(function () {
  'use strict';

  var EN = {
    /* nav */
    'skip': 'Skip to content',
    'nav.aria': 'Main menu',
    'footer.nav.aria': 'Quick links',
    'footer.links.aria': 'Policies and contact',
    'strip.aria': 'Service summary',
    'hp.label': 'Leave this field empty',
    'nav.services': 'Services',
    'nav.coverage': 'Cities',
    'nav.process': 'How it works',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.blog': 'Blog',
    'nav.register': 'Interpreters',
    'nav.roster': 'Interpreter roster',
    'crumb.roster': 'Interpreter roster',
    'header.cta': 'Request',
    'header.request': 'Request',
    'menu.aria': 'Open menu',
    'register.header.cta': 'Free signup',

    /* hero */
    'hero.kicker': 'Direct local interpreter network',
    'hero.h1': 'Find your local interpreter,<br><em>anywhere.</em>',
    'hero.lead': 'Connect directly with <strong>verified Korean and local interpreters</strong> worldwide, without agency margins. From exhibition booths to factory audits, tell us the city and the dates and we will find someone who can interpret on site.',
    'hero.cta1': 'Request an interpreter',
    'hero.cta2': 'Join as an interpreter',
    'hero.note': 'Operated by Global CNS with Global Translation. Phase 1 runs on tailored quotes for your city and dates.',
    'hero.badge': 'On-site interpreter network',
    'hero.dots': 'Browse on-site photos',
    'hero.trust1': 'Interpreters in 18 cities',
    'hero.trust2': 'Re-matched if no reply in 48 hours',
    'hero.trust3': 'Corporate contracts and invoicing',
    'live.ny': 'New York',
    'live.lon': 'London',
    'live.tyo': 'Tokyo',

    /* scenes */
    'scene.kicker': 'On site',
    'scene.h2': 'Interpreting happens where the work happens.',
    'scene.sub': 'Booth duty, buyer meetings, factory audits or a video call. Tell us what the room looks like and we place an interpreter who fits it.',
    'scene.cap1': 'Global business meeting: presenting and answering questions',
    'scene.cap1s': 'Strategy sessions with overseas partners begin with shared materials and a prepared glossary.',
    'scene.t1': 'Exhibition',
    'scene.c1h': 'Exhibition and trade fair booths',
    'scene.c1p': 'From booth duty to buyer consultations and contract talks, one interpreter stays with you for the day. Share your product deck in advance and the first conversation gets sharper.',
    'scene.t2': 'Remote',
    'scene.c2h': 'Remote and urgent interpreting',
    'scene.c2p': 'A call before you fly, a schedule that moved, a buyer who suddenly calls: video and phone interpreting cover the moments when sending someone is not possible.',

    /* blog */
    'blogsec.kicker': 'Insights',
    'blogsec.h2': 'Prepared teams spend less on interpreting.',
    'blogsec.sub': 'How to book interpreters for a trade fair, the real cost of an accompanying interpreter versus local matching, and what to brief before a buyer meeting.',
    'blogsec.more': 'All articles',
    'blogsec.tag1': 'Trade fairs',
    'blogsec.b1h': 'A practical guide to booking local interpreters for overseas exhibitions',
    'blogsec.b1p': 'Cost structure, what to prepare, when to book and an on-site checklist in one place.',
    'blogsec.b1m': '12 Dec 2026 · 9 min',
    'blogsec.tag2': 'Cost comparison',
    'blogsec.b2h': 'Accompanying interpreter vs. matching a local interpreter abroad',
    'blogsec.b2p': 'Two ways compared on total cost, including flights and hotels.',
    'blogsec.b2m': '12 Dec 2026 · 8 min',
    'blogsec.tag3': 'Buyer meetings',
    'blogsec.b3h': 'Five briefing points before CES, Europe or Southeast Asia buyer meetings',
    'blogsec.b3p': 'What to hand your interpreter, when, and in what format.',
    'blogsec.b3m': '12 Dec 2026 · 7 min',
    'clock.title': 'Local time',
    'clock.ny': 'New York<small>뉴욕</small>',
    'clock.lon': 'London<small>런던</small>',
    'clock.tyo': 'Tokyo<small>도쿄</small>',
    'clock.dxb': 'Dubai<small>두바이</small>',
    'clock.foot': 'Current time in the cities where our interpreters work. We arrange assignments around local business hours.',
    'footer.blog': 'Blog',

    /* strip */
    'strip1.unit': ' cities',
    'strip1.text': 'Interpreters across the Americas, Europe, Japan, Southeast Asia and the Middle East',
    'strip2.unit': ' hours',
    'strip2.text': 'We re-match with another candidate if there is no reply',
    'strip3.unit': ' KRW',
    'strip3.text': 'Signup fee for interpreters (founding members)',
    'strip4.big': 'Invoicing',
    'strip4.text': 'Standard contracts and corporate settlement support',

    /* coverage */
    'coverage.kicker': 'Global coverage',
    'coverage.h2': 'In the city you need,<br>an interpreter from that city.',
    'coverage.sub': 'We connect interpreters in the cities companies travel to for exhibitions, buyer meetings and site inspections. Where available we pair a local-language interpreter with a Korean-speaking one.',
    'coverage.roster': 'See the interpreter roster',
    'coverage.foot': '<strong>Missing your city?</strong> Ask us and we will check whether we can secure an interpreter there.',
    'region.americas': 'Americas <span>6 cities</span>',
    'region.europe': 'Europe <span>5 cities</span>',
    'region.japan': 'Japan <span>2 cities</span>',
    'region.asia': 'Asia · Middle East <span>5 cities</span>',
    'city.ny': 'New York <small>English</small>',
    'city.la': 'Los Angeles <small>English · Spanish</small>',
    'city.vegas': 'Las Vegas <small>English</small>',
    'city.sv': 'Silicon Valley <small>English</small>',
    'city.chi': 'Chicago <small>English</small>',
    'city.atx': 'Austin <small>English · Spanish</small>',
    'city.bcn': 'Barcelona <small>Spanish</small>',
    'city.ber': 'Berlin <small>German</small>',
    'city.fra': 'Frankfurt <small>German</small>',
    'city.par': 'Paris <small>French</small>',
    'city.lon': 'London <small>English</small>',
    'city.tyo': 'Tokyo <small>Japanese</small>',
    'city.osa': 'Osaka <small>Japanese</small>',
    'city.sin': 'Singapore <small>English · Chinese</small>',
    'city.tpe': 'Taipei <small>Chinese</small>',
    'city.sgn': 'Ho Chi Minh City <small>Vietnamese</small>',
    'city.han': 'Hanoi <small>Vietnamese</small>',
    'city.dxb': 'Dubai <small>Arabic · English</small>',

    /* services */
    'services.kicker': 'Services',
    'services.h2': 'Four kinds of interpreting, on site.',
    'services.sub': 'We check each interpreter\'s experience and specialty against your request, and coordinate anything from a single day to a multi-city schedule.',
    'svc1.h3': 'Exhibition and trade fair booths',
    'svc1.p': 'Booth duty, buyer meetings, product explanations and contract talks, staffed for the hours you need each day.',
    'svc1.t1': 'Booth duty',
    'svc1.t2': 'Buyer meetings',
    'svc1.t3': 'Schedule support',
    'svc2.h3': 'Business trips and buyer meetings',
    'svc2.p': 'Interpreters accompany your visit schedule and cover meetings. Ask for a written summary afterwards if you need one.',
    'svc2.t1': 'Meeting interpreting',
    'svc2.t2': 'Travel accompaniment',
    'svc2.t3': 'Meeting summaries',
    'svc3.h3': 'Factory and site inspections',
    'svc3.p': 'We match interpreters who understand manufacturing and technical terms for production lines, equipment and quality checks. Sharing materials in advance helps them field on-site questions.',
    'svc3.t1': 'Technical terms',
    'svc3.t2': 'Safety briefing',
    'svc3.t3': 'Inspection support',
    'svc4.h3': 'Remote and urgent interpreting',
    'svc4.p': 'For a short call before departure or a sudden schedule change, we support you by video or phone when sending someone on site is not practical.',
    'svc4.t1': 'Video · phone',
    'svc4.t2': 'Short notice',
    'svc4.t3': 'Urgent matching',

    /* process */
    'process.kicker': 'How it works',
    'process.h2': 'Five steps from request to settlement.',
    'process.sub': 'No complicated process. Tell us the conditions and we handle matching and scheduling ourselves.',
    'step1.h3': 'Free request',
    'step1.p': 'Tell us the city, languages, dates and the nature of the site. Two minutes is enough.',
    'step2.h3': 'Local interpreter matching',
    'step2.p': 'We recommend interpreters active in that city and confirm their availability.',
    'step3.h3': 'Advance briefing',
    'step3.p': 'We share your products, schedule and notes with the interpreter in advance so they can start on arrival.',
    'step4.h3': 'On-site interpreting',
    'step4.p': 'The interpreter arrives on the day. Our manager handles any schedule change immediately.',
    'step5.h3': 'Settlement',
    'step5.p': 'You settle after the assignment. Companies receive a contract and a tax invoice.',
    'assure1.h4': 'Re-match after 48 hours',
    'assure1.p': 'If the proposed interpreter does not reply within 48 hours or their schedule is taken, we match another candidate.',
    'assure2.h4': 'Corporate tax invoice',
    'assure2.p': 'Assignments are invoiced by Global CNS with an electronic tax invoice for your accounting records.',
    'assure3.h4': 'Standard contract',
    'assure3.p': 'You receive a standard contract covering scope, schedule and confidentiality. Terms can be adjusted as needed.',

    /* pricing */
    'pricing.kicker': 'Pricing',
    'pricing.h2': 'Quotes now, a platform next.',
    'pricing.sub': 'Phase 1 runs on tailored quotes that reflect local rates. In Phase 2 we open a credit-based platform where companies search interpreters directly.',
    'price1.tag': 'Phase 1 · now',
    'price1.h3': 'Tailored corporate quote',
    'price1.sub': 'Quotes depend on the city, duration, languages and difficulty of the site, based on local half-day and daily rates.',
    'price1.li1': 'Tell us the city and dates, and our manager returns the terms',
    'price1.li2': 'Half-day and daily rates that account for travel time on site',
    'price1.li3': 'No signup fee for interpreters (first 200 founding members)',
    'price1.li4': 'Corporate contract and tax invoice',
    'price1.cta': 'Get a free quote',
    'price1.foot': 'We reply within one business day after confirming the conditions.',
    'price2.tag': 'Phase 2 · planned',
    'price2.h3': 'Credit and pass platform',
    'price2.sub': 'A self-service platform where you search interpreters and unlock their contacts. The rates below are planned for the Phase 2 launch.',
    'price2.caption': 'Planned Phase 2 rates',
    'price2.r1': 'Single contact credit',
    'price2.v1': 'KRW 18,000',
    'price2.r2': 'Five credits',
    'price2.v2': 'KRW 80,000',
    'price2.r3': 'One-month pass',
    'price2.v3': 'KRW 190,000',
    'price2.r4': 'One-year corporate pass',
    'price2.v4': 'KRW 1,200,000',
    'price2.cta': 'Start with a quote today',
    'price2.foot': 'Phase 2 rates and terms will be announced before launch. No payment is taken on this site today.',

    /* band */
    'band.h2': 'If you interpret, register now.',
    'band.p': 'The first 200 founding members get zero commission and priority for the verified badge. Registration is free and you set your own availability and rates. Korean interpreters active in overseas associations and student communities are welcome.',
    'band.cta1': 'Join as an interpreter',
    'band.cta2': 'Request an interpreter',
    'band.note': 'Two-minute signup · no fees',

    /* request */
    'request.kicker': 'Request',
    'request.h2': 'Request an interpreter',
    'request.sub': 'Tell us the items below and our manager will reply with a quote and candidates. You will hear from us within one business day.',
    'request.p1.b': 'City and dates',
    'request.p1.t': 'We confirm first whether an interpreter is available locally.',
    'request.p2.b': 'Languages and field',
    'request.p2.t': 'We look for interpreters suited to exhibitions, manufacturing, medical work and more.',
    'request.p3.b': 'Budget and headcount',
    'request.p3.t': 'We propose a mix for half-day or daily rates and the number of people you need.',
    'request.contact.title': 'Urgent schedule? Email us',
    'request.contact.note': 'Mark the subject as urgent and we will look at it first.',
    'reqform.h3': 'Corporate interpreting request',
    'reqform.hint': 'Five required fields are enough to submit. Our manager fills in the rest with you.',
    'reqform.company': 'Company <span class="req">required</span>',
    'reqform.name': 'Contact name <span class="req">required</span>',
    'reqform.phone': 'Phone <span class="req">required</span>',
    'reqform.email': 'Email <span class="req">required</span>',
    'reqform.country': 'Country <span class="req">required</span>',
    'reqform.city': 'City <span class="req">required</span>',
    'reqform.lang': 'Language pair <span class="req">required</span>',
    'reqform.date': 'Dates <span class="req">required</span>',
    'reqform.field': 'Field',
    'reqform.people': 'Interpreters needed <span class="opt">optional</span>',
    'reqform.detail': 'Details <span class="opt">optional</span>',
    'reqform.consent': 'I agree to the collection and use of my personal information. (required) <a href="privacy.html" target="_blank" rel="noopener">Privacy policy</a>',
    'reqform.submit': 'Send request',
    'reqform.note': 'Your information is used only to quote and match interpreters, and is destroyed once that purpose is served.',
    'reqform.select': 'Please select',
    'reqform.done.h4': 'Your request has been received.',
    'reqform.done.p': 'Our manager will review the conditions and reply by email within one business day. For urgent schedules, email info@localinterp.com.',
    'reqform.done.cta': 'Register as an interpreter',
    'country.kr': 'Korea',
    'country.us': 'United States',
    'country.de': 'Germany',
    'country.es': 'Spain',
    'country.fr': 'France',
    'country.uk': 'United Kingdom',
    'country.jp': 'Japan',
    'country.sg': 'Singapore',
    'country.tw': 'Taiwan',
    'country.vn': 'Vietnam',
    'country.ae': 'United Arab Emirates',
    'country.etc': 'Other',
    'field.expo': 'Exhibition · trade fair',
    'field.biz': 'Business meeting',
    'field.factory': 'Factory · site inspection',
    'field.med': 'Medical · legal',
    'field.remote': 'Remote · urgent',
    'field.etc': 'Other',
    'err.required': 'This field is required.',
    'err.phone': 'Please check your phone number.',
    'err.email': 'Please check your email address.',
    'err.select': 'Please choose one.',
    'err.consent': 'Your consent is required.',

    /* faq */
    'faq.h2': 'Frequently asked questions',
    'faq.sub': 'The questions companies and interpreters ask us most. For anything else, use the request form or email us.',
    'faq.group1': 'For companies',
    'faq.group2': 'For interpreters',
    'faq.q1': 'How is the interpreting fee set?',
    'faq.a1': 'It depends on the city, duration (half-day or daily), languages, the nature of the site and the interpreter\'s experience. We quote on local rates, and in Phase 1 you contract directly with Global CNS rather than paying on the platform.',
    'faq.q2': 'How is this different from an agency?',
    'faq.a2': 'We connect you with local interpreters without a middle margin. You see what the interpreter asks and what the company offers. If direct arrangement is a burden, Global CNS handles the matching for you.',
    'faq.q3': 'What if the interpreter does not respond?',
    'faq.a3': 'If there is no reply within 48 hours of our proposal, or the schedule is already taken, we match another candidate. For urgent dates, note it in the request and we will check it first.',
    'faq.q4': 'Can we receive a tax invoice and a contract?',
    'faq.a4': 'Yes. Corporate clients receive a standard interpreting contract and an electronic tax invoice. The contract sets out scope, schedule and confidentiality.',
    'faq.q5': 'How do you verify interpreters?',
    'faq.a5': 'Registrants provide their experience, languages, active city and specialty. We confirm by phone and check their history before granting a verified badge. The full verification criteria will be published in Phase 2.',
    'faq.q6': 'Which cities do you cover?',
    'faq.a6': 'We currently match around 18 cities including New York, Los Angeles, Las Vegas, Silicon Valley, Chicago, Austin, Barcelona, Berlin, Frankfurt, Paris, London, Tokyo, Osaka, Singapore, Taipei, Ho Chi Minh City, Hanoi and Dubai. Ask us about any other city and we will check availability.',
    'faq.q7': 'Is there a fee to register as an interpreter?',
    'faq.a7': 'No. Registration and matching are free, and in Phase 1 interpreters pay no commission. The first 200 founding members get zero commission and priority for the verified badge.',
    'faq.q8': 'What information do I register?',
    'faq.a8': 'Your country and city, language pairs, interpreting field, experience, preferred daily rate and contact details. Your name and contact are used only for corporate matching, and the visibility of your profile is set with your consent.',
    'faq.q9': 'How is my availability managed after registration?',
    'faq.a9': 'When a matching request arrives we confirm whether the dates work for you. Declining carries no penalty; you simply answer for the dates you can take.',
    'faq.q10': 'When am I paid?',
    'faq.a10': 'After the assignment is completed, in line with the client\'s settlement. Payment timing and currency are agreed when we match you.',

    /* footer */
    'footer.privacy': 'Privacy policy',
    'footer.terms': 'Terms of service',
    'footer.biz': 'Verify business registration',
    'footer.mail': 'Email us',
    'biz.name': 'Global CNS Co., Ltd.',
    'biz.ceo': 'CEO Jung Joo-pil',
    'biz.reg': 'Business registration no. 211-08-02448',
    'biz.mail-order': 'E-commerce registration no. 2012-Seoul Seocho-1425',
    'biz.addr': '1709, 365 Gangnam-daero, Seocho-gu, Seoul, Korea',

    /* register page */
    'crumb.home': 'Home',
    'crumb.register': 'Interpreter signup',
    'reghero.kicker': 'For interpreters',
    'reghero.h1': 'Join as an interpreter, free',
    'reghero.p': 'Just tell us your city and languages. The first 200 founding members get zero commission and priority for the verified badge. Registration is free and you set your own availability and rates.',
    'regbenefit.kicker': 'Founding member',
    'regbenefit.h2': 'What changes when you join now',
    'regbenefit.sub': 'Going through an agency means a commission comes out of your rate. LOCAL INTERP is building a structure where interpreters agree their own rate directly with companies.',
    'benefit1.unit': ' KRW',
    'benefit1.h': 'No signup or matching fee',
    'benefit1.p': 'In Phase 1 we take no commission from interpreters. Founding members keep priority benefits afterwards.',
    'benefit2.unit': '',
    'benefit2.h': 'Founding member verification first',
    'benefit2.p': 'The first 200 registrants receive the verified badge first and appear higher in corporate listings.',
    'benefit3.big': 'Direct',
    'benefit3.h': 'Agree your own rate',
    'benefit3.p': 'Register the daily rate you want and agree terms directly with the company. If the dates do not suit you, you can decline.',
    'benefit4.big': 'Local',
    'benefit4.h': 'Matching around your field',
    'benefit4.p': 'We prioritise requests in your field such as exhibitions, manufacturing, medical and IT. Students, residents and locals can all register.',
    'note.tag': 'Founding',
    'note.h': 'Benefits limited to 200 members',
    'note.li1': 'Zero commission — no platform fee is deducted from the fee the company pays you.',
    'note.li2': 'Verified badge first — after we confirm your experience, your profile shows the verified badge ahead of others.',
    'note.li3': 'Opportunities as on-site coordinators for EXPO MATE, the exhibition attendance service also run by Global CNS.',
    'note.li4': 'Priority for viewing and matching on the Phase 2 platform.',
    'regsteps.title': 'What happens after you register',
    'regstep1.h': 'Submit the form',
    'regstep1.p': 'Enter your city, languages, field and experience in about two minutes.',
    'regstep2.h': 'We verify your experience',
    'regstep2.p': 'Our manager calls to confirm your experience and availability and grants the verified badge.',
    'regstep3.h': 'Matching offers',
    'regstep3.p': 'When a request comes in for your city, we send you the terms and an offer.',
    'regform.kicker': 'Register',
    'regform.h2': 'Interpreter registration',
    'regform.sub': 'This is the minimum information we need for matching. Your name and contact are used only for corporate matching; the visibility of your profile is agreed with you after registration.',
    'regform.contact': 'Contact',
    'regform.h3': 'Your details',
    'regform.hint': 'Required: name, email, phone, city and language pair.',
    'gform.name': 'Name <span class="req">required</span>',
    'gform.email': 'Email <span class="req">required</span>',
    'gform.phone': 'Phone <span class="req">required</span>',
    'gform.country': 'Country of residence <span class="req">required</span>',
    'gform.city': 'City <span class="req">required</span>',
    'gform.status': 'Status <span class="opt">optional</span>',
    'gform.lang': 'Language pair <span class="req">required</span>',
    'gform.field': 'Interpreting field',
    'gform.career': 'Experience',
    'gform.rate': 'Preferred daily rate <span class="opt">optional</span>',
    'gform.intro': 'About you <span class="opt">optional</span>',
    'gform.consent': 'I agree to the collection and use of my personal information. (required) <a href="privacy.html" target="_blank" rel="noopener">Privacy policy</a>',
    'gform.submit': 'Send registration',
    'gform.note': 'After registering, our manager will confirm your experience and availability.',
    'gform.done.h4': 'Your registration has been received.',
    'gform.done.p': 'Our manager will confirm your experience and availability and contact you within one business day. Founding member benefits are applied after confirmation.',
    'gform.done.cta': 'Back to home',
    'status.resident': 'Resident (Korean community)',
    'status.student': 'Student',
    'status.local': 'Local',
    'status.etc': 'Other',
    'career.a': 'Under 1 year',
    'career.b': '1–3 years',
    'career.c': '3–5 years',
    'career.d': '5 years or more',
    /* roster (통역사 현황) */
    'reqform.prefill': 'The country, city and language you selected are filled in below. Just add your dates.',
    'roster.kicker': 'Interpreter roster',
    'roster.h1a': 'Local interpreters by',
    'roster.h1b': 'country and city',
    'roster.lead': 'Exhibition booths, buyer meetings, plant audits, technical and conference assignments. Check the country, city, languages, specialities and experience first, then send a request. Names are masked and contact details are never published.',
    'roster.unit.people': '',
    'roster.unit.countries': '',
    'roster.unit.cities': '',
    'roster.unit.langs': '',
    'roster.stat.people': 'registered & reviewed',
    'roster.stat.countries': 'countries',
    'roster.stat.cities': 'cities & regions',
    'roster.stat.langs': 'languages',
    'roster.updated': 'Updated 13 December 2026',
    'roster.tabs.aria': 'Filter by country',
    'roster.search.label': 'Search experience and field',
    'roster.city.label': 'City',
    'roster.lang.label': 'Language',
    'roster.verified': 'Resume verified only',
    'roster.reset': 'Reset filters',
    'roster.empty': 'No interpreter matches these filters. Change the search or filters, or write the city and language you need in the request form below.',
    'roster.note': 'Names are masked for privacy; phone numbers, emails, messenger IDs and dates of birth are never published. Once a match is agreed, our manager confirms availability and terms and connects you. Career summaries are drawn from submitted documents and limited to what can be published.',
    'roster.cta': 'Request a quote',
    'guides.kicker': 'Country & city guide',
    'guides.h2': 'Which city, and which kind of interpreting',
    'guides.sub': 'Each country asks for different kinds of interpreting, and local interpreters make sense for different reasons. Here is how the main exhibition and business hubs compare. Pick a country tab and its guide appears above the list.',
    'guide.demand': 'Typical requests',
    'guide.merit': 'Why use local interpreters',
    'guide.more': 'See the full country guide',
    'faq.kicker': 'FAQ',
    'rosterfaq.h2': 'About the roster and matching',
    'rosterfaq.foot': '<strong>You can request a city that is not listed.</strong> Write the city and dates in the request form and we will check local availability and reply.',
    'rosterband.h2': 'You do not need settled terms to start.',
    'rosterband.p': 'Tell us the city, the dates and the language you need. We reply with candidate interpreters and a quote. Interpreters can register free and appear on this page.',
    'rosterband.note': 'Reply within one business day · no registration fee',
  };

  var PLACEHOLDERS = {
    'r-company': 'Company name',
    'r-name': 'Your name',
    'r-phone': '010-0000-0000',
    'r-email': 'name@company.com',
    'r-city': 'e.g. New York',
    'r-lang': 'e.g. Korean ↔ English',
    'r-date': 'e.g. 12–14 March 2027, 3 days',
    'r-people': 'e.g. 2',
    'r-detail': 'Tell us about the site, the companies you will visit, your product and the hours you need interpreting.',
    'g-name': 'Your name',
    'g-email': 'name@example.com',
    'g-phone': 'Phone, KakaoTalk or WhatsApp ID',
    'g-country': 'e.g. United States',
    'g-city': 'e.g. New York',
    'g-lang': 'e.g. Korean ↔ English',
    'g-rate': 'e.g. USD 350 / KRW 400,000',
    'g-intro': 'Your interpreting experience, main sites and available dates. We will ask for supporting documents after review.'
  };

  var KO_PLACEHOLDERS = {};
  var store = [];
  var current = 'ko';

  function collect() {
    var i, el;
    var texts = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < texts.length; i++) {
      el = texts[i];
      store.push({ el: el, key: el.getAttribute('data-i18n'), kind: 'html', orig: el.innerHTML });
    }
    var htmls = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < htmls.length; i++) {
      el = htmls[i];
      store.push({ el: el, key: el.getAttribute('data-i18n-html'), kind: 'html', orig: el.innerHTML });
    }
    var arias = document.querySelectorAll('[data-i18n-aria]');
    for (i = 0; i < arias.length; i++) {
      el = arias[i];
      store.push({ el: el, key: el.getAttribute('data-i18n-aria'), kind: 'aria', orig: el.getAttribute('aria-label') || '' });
    }
    Object.keys(PLACEHOLDERS).forEach(function (id) {
      var field = document.getElementById(id);
      if (field) { KO_PLACEHOLDERS[id] = field.getAttribute('placeholder') || ''; }
    });
  }

  function setItem(item, value) {
    if (item.kind === 'aria') { item.el.setAttribute('aria-label', value); return; }
    item.el.innerHTML = value;
  }

  function applyPlaceholders(lang) {
    Object.keys(PLACEHOLDERS).forEach(function (id) {
      var field = document.getElementById(id);
      if (!field) { return; }
      field.setAttribute('placeholder', lang === 'en' ? PLACEHOLDERS[id] : (KO_PLACEHOLDERS[id] || ''));
    });
  }

  function apply(lang) {
    if (lang !== 'en') { lang = 'ko'; }
    current = lang;
    store.forEach(function (item) {
      if (lang === 'ko') { setItem(item, item.orig); return; }
      var value = EN[item.key];
      if (typeof value === 'string') { setItem(item, value); }
    });
    applyPlaceholders(lang);
    document.documentElement.lang = lang;
    var buttons = document.querySelectorAll('[data-lang-btn]');
    Array.prototype.forEach.call(buttons, function (btn) {
      var on = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titles = {
      '/': ['로컬인터프 LOCAL INTERP | 해외 현지 통역, 한 번에 연결하다', 'LOCAL INTERP | Your Local Interpreter, Anywhere'],
      '/index.html': ['로컬인터프 LOCAL INTERP | 해외 현지 통역, 한 번에 연결하다', 'LOCAL INTERP | Your Local Interpreter, Anywhere'],
      '/register.html': ['통역사 무료 등록 | 로컬인터프 LOCAL INTERP', 'Join as an interpreter, free | LOCAL INTERP'],
      '/roster.html': ['국가·도시별 현지 통역사 현황 | 로컬인터프 LOCAL INTERP', 'Local interpreters by country and city | LOCAL INTERP']
    };
    var path = window.location.pathname.replace(/\/$/, '/');
    var entry = titles[path] || titles[path.replace(/\/$/, '')] || null;
    if (entry) { document.title = lang === 'en' ? entry[1] : entry[0]; }
    try { window.localStorage.setItem('li_lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('li:lang', { detail: { lang: lang } }));
  }

  function init() {
    collect();
    var params = new URLSearchParams(window.location.search);
    var lang = params.get('lang');
    if (!lang) {
      try { lang = window.localStorage.getItem('li_lang'); } catch (e) { lang = null; }
    }
    if (lang !== 'en' && lang !== 'ko') {
      lang = 'ko';
    }
    apply(lang);
    var buttons = document.querySelectorAll('[data-lang-btn]');
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang-btn');
        if (next === current) { return; }
        apply(next);
      });
    });
  }

  window.LI_I18N = { apply: apply, get: function () { return current; } };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
