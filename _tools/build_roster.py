# -*- coding: utf-8 -*-
"""roster.html 생성기 — 공개용 통역사 현황 페이지.

사용: python3 _tools/build_roster.py
원본 데이터: _tools/roster_data.py (공개 가능 필드만)
"""
import json
import os
import sys
from urllib.parse import urlencode

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from roster_data import (  # noqa: E402
    PEOPLE, GUIDES, FAQS, TAG_EN, LANG_EN, STATUS_DONE, STATUS_PENDING,
)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "roster.html")
BASE = "https://localinterp.com"
TODAY = "2026-12-13"


def esc(text):
    return (str(text).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def tag_en(tag):
    return TAG_EN.get(tag, tag)


def lang_en(lang):
    return LANG_EN.get(lang, lang)


def demand_field(person):
    return person["field"]


# ---------- counts ----------
country_counts = {}
for p in PEOPLE:
    country_counts[p["country"]] = country_counts.get(p["country"], 0) + 1
country_order = ["한국", "미국", "베트남", "대만", "아랍에미리트", "스페인", "일본", "필리핀"]
country_order = [c for c in country_order if c in country_counts]

city_counts = {}
for p in PEOPLE:
    city_counts[p["city"]] = city_counts.get(p["city"], 0) + 1

lang_counts = {}
for p in PEOPLE:
    for lang in p["langs"]:
        lang_counts[lang] = lang_counts.get(lang, 0) + 1
lang_order = sorted(lang_counts, key=lambda x: (-lang_counts[x], x))

country_en = {g["name"]: g["name_en"] for g in GUIDES}
city_en = {}
for p in PEOPLE:
    city_en[p["city"]] = p["city_en"]

verified_count = sum(1 for p in PEOPLE if p["verified"])
done_count = sum(1 for p in PEOPLE if p["status"] == STATUS_DONE)
total = len(PEOPLE)

# ---------- cards ----------
cards = []
for p in PEOPLE:
    initial = p["name"][0]
    lang_chips = "".join(
        f'<li data-en="{esc(lang_en(l))}">{esc(l)}</li>' for l in p["langs"]
    )
    tag_chips = "".join(
        f'<li data-en="{esc(tag_en(t))}">{esc(t)}</li>' for t in p["tags"]
    )
    badges = [
        f'<span class="r-badge r-badge--id" data-en="{esc(p["identity_en"])}">{esc(p["identity"])}</span>'
    ]
    if p["years"]:
        badges.append(
            f'<span class="r-badge" data-en="Experience {esc(p["years_en"])}">경력 {esc(p["years"])}</span>'
        )
    if p["verified"]:
        badges.append('<span class="r-badge r-badge--ok" data-en="Resume verified">이력서 확인</span>')
    badges.insert(
        1,
        '<span class="r-badge r-badge--ok" data-en="Registered">등록 완료</span>'
        if p["status"] == STATUS_DONE
        else '<span class="r-badge r-badge--pending" data-en="In progress">등록 진행</span>',
    )

    search_blob = " ".join([
        p["name"], p["country"], p["city"], p["identity"], p["years"],
        " ".join(p["langs"]), " ".join(p["tags"]), p["summary"],
    ]).lower().replace("·", " ")
    search_blob_en = " ".join([
        p["name_en"], p["country_en"], p["city_en"], p["scope_en"], p["identity_en"], p["years_en"],
        " ".join(lang_en(l) for l in p["langs"]), " ".join(tag_en(t) for t in p["tags"]),
        p["summary_en"], p["field"],
    ]).lower()

    query = urlencode({
        "region": p["country"],
        "city": p["city"],
        "lang": "·".join(p["langs"]) if p["langs"] else "",
        "field": demand_field(p),
    })
    cta_href = f"index.html?{query}#request"

    cards.append(f'''
      <article class="r-card reveal" id="p{p["id"]}" data-country="{esc(p["country"])}"
        data-city="{esc(p["city"])}" data-langs="{esc("|".join(p["langs"]))}"
        data-status="{p["status"]}" data-verified="{1 if p["verified"] else 0}"
        data-search="{esc(search_blob)}" data-search-en="{esc(search_blob_en)}">
        <div class="r-head">
          <span class="r-initial" aria-hidden="true">{esc(initial)}</span>
          <div>
            <h3 class="r-name"><span data-en="{esc(p["name_en"])}">{esc(p["name"])}</span></h3>
            <p class="r-loc"><b data-en="{esc(p["country_en"])}">{esc(p["country"])}</b> · <span data-en="{esc(p["city_en"])}">{esc(p["city"])}</span><span class="r-scope" data-en="{esc(p["scope_en"])}">{esc(p["scope"])}</span></p>
          </div>
        </div>
        <div class="r-badges">{''.join(badges)}</div>
        <ul class="r-chips">{lang_chips}</ul>
        <p class="r-sum" data-ko="{esc(p["summary"])}" data-en="{esc(p["summary_en"])}">{esc(p["summary"])}</p>
        <ul class="r-tags">{tag_chips}</ul>
        <a class="r-cta" href="{esc(cta_href)}"><span data-i18n="roster.cta">견적·매칭 의뢰</span></a>
      </article>''')

# ---------- country tabs ----------
tabs = [f'<button class="country-tab" type="button" role="tab" aria-selected="true" data-country=""><span data-en="All">전체</span> <b>{total}</b></button>']
for c in country_order:
    tabs.append(
        f'<button class="country-tab" type="button" role="tab" aria-selected="false" data-country="{esc(c)}">'
        f'<span data-en="{esc(country_en.get(c, c))}">{esc(c)}</span> <b>{country_counts[c]}</b></button>'
    )

# ---------- city + language options ----------
city_options = ['<option value="" data-en="All cities">모든 도시</option>']
for c in sorted(city_counts, key=lambda x: (-city_counts[x], x)):
    city_options.append(
        f'<option value="{esc(c)}" data-en="{esc(city_en.get(c, c))}">{esc(c)} ({city_counts[c]})</option>'
    )
lang_options = ['<option value="" data-en="All languages">모든 언어</option>']
for l in lang_order:
    lang_options.append(
        f'<option value="{esc(l)}" data-en="{esc(lang_en(l))}">{esc(l)} ({lang_counts[l]})</option>'
    )

# ---------- static guide blocks ----------
guide_blocks = []
for g in GUIDES:
    people_here = [p for p in PEOPLE if p["country"] == g["name"]]
    cities = "".join(
        f'<li data-en="{esc(city_en.get(c, c))}">{esc(c)} <small>{city_counts.get(c, 0)}</small></li>'
        for c in g["cities"] if c in city_counts
    )
    guide_blocks.append(f'''
        <article class="guide-card reveal" id="guide-{g["key"]}">
          <h3 data-en="{esc(g["name_en"])}">{esc(g["name"])}</h3>
          <p class="g-title" data-en="{esc(g["title_en"])}">{esc(g["title"])}</p>
          <p class="g-intro" data-ko="{esc(g["intro"])}" data-en="{esc(g["intro_en"])}">{esc(g["intro"])}</p>
          <dl class="guide-dl">
            <div><dt data-i18n="guide.demand">주로 요청되는 통역</dt><dd data-ko="{esc(g["demand"])}" data-en="{esc(g["demand_en"])}">{esc(g["demand"])}</dd></div>
            <div><dt data-i18n="guide.merit">현지 통역사 활용 장점</dt><dd data-ko="{esc(g["merit"])}" data-en="{esc(g["merit_en"])}">{esc(g["merit"])}</dd></div>
          </dl>
          <ul class="guide-cities">{cities}</ul>
          <button class="guide-jump" type="button" data-jump="{esc(g["name"])}" data-en="See {esc(g["name_en"])} interpreters ({len(people_here)})">{esc(g["name"])} 통역사 {len(people_here)}명 보기</button>
        </article>''')

# ---------- FAQ ----------
faq_html = []
faq_json = []
for q_ko, a_ko, q_en, a_en in FAQS:
    faq_html.append(f'''
        <details>
          <summary data-en="{esc(q_en)}">{esc(q_ko)}</summary>
          <p data-ko="{esc(a_ko)}" data-en="{esc(a_en)}">{esc(a_ko)}</p>
        </details>''')
    faq_json.append({
        "@type": "Question",
        "name": q_ko,
        "acceptedAnswer": {"@type": "Answer", "text": a_ko},
    })

# ---------- JSON-LD ----------
item_list = []
for i, p in enumerate(PEOPLE, 1):
    langs = "·".join(p["langs"])
    item_list.append({
        "@type": "ListItem",
        "position": i,
        "name": f'{p["name"]} — {p["country"]} {p["city"]} · {langs} 통역',
        "url": f'{BASE}/roster.html#p{p["id"]}',
    })

cities_all = sorted({p["city"] for p in PEOPLE})
area_served = [{"@type": "Country", "name": c} for c in country_order]
area_served += [{"@type": "City", "name": c} for c in cities_all]

jsonld = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": f"{BASE}/#org",
            "name": "글로벌씨엔에스",
            "alternateName": ["LOCAL INTERP", "로컬인터프"],
            "url": f"{BASE}/",
            "logo": f"{BASE}/assets/favicon.svg",
            "email": "info@localinterp.com",
            "telephone": "+82-2-3445-0599",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "서울시 서초구 강남대로 365, 1709호",
                "addressLocality": "서울특별시",
                "addressRegion": "서초구",
                "addressCountry": "KR",
            },
        },
        {
            "@type": "WebPage",
            "@id": f"{BASE}/roster.html#webpage",
            "url": f"{BASE}/roster.html",
            "name": "국가·도시별 현지 통역사 현황",
            "inLanguage": "ko",
            "isPartOf": {"@id": f"{BASE}/#website"},
            "about": {"@id": f"{BASE}/#service"},
            "datePublished": TODAY,
            "dateModified": TODAY,
        },
        {
            "@type": "Service",
            "@id": f"{BASE}/#service",
            "name": "국가·도시별 현지 통역사 매칭",
            "serviceType": "해외 현지 통역사 섭외·매칭",
            "provider": {"@id": f"{BASE}/#org"},
            "description": "미국 뉴욕·달라스, 일본 도쿄, 베트남 호치민, 대만 타이베이·타오위안, 아랍에미리트 두바이, 스페인 마드리드, 필리핀 마닐라, 한국 서울·부산·대구에서 전시회·바이어 미팅·공장 실사·기술 통역을 수행하는 현지 통역사를 연결합니다.",
            "areaServed": area_served,
            "availableLanguage": sorted({l for p in PEOPLE for l in p["langs"] if l != "언어 확인 중"}),
            "offers": {
                "@type": "Offer",
                "description": "지역별 현지 시세를 반영한 기업 맞춤 견적",
                "priceCurrency": "KRW",
                "availability": "https://schema.org/InStock",
                "url": f"{BASE}/index.html#request",
            },
        },
        {
            "@type": "ItemList",
            "@id": f"{BASE}/roster.html#interpreters",
            "name": "LOCAL INTERP 현지 통역사 목록",
            "description": "국가·도시·언어·전문 분야별 현지 통역사 목록. 개인정보 보호를 위해 이름은 마스킹해 표기합니다.",
            "numberOfItems": total,
            "itemListOrder": "https://schema.org/ItemListUnordered",
            "itemListElement": item_list,
        },
        {
            "@type": "BreadcrumbList",
            "@id": f"{BASE}/roster.html#breadcrumb",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "홈", "item": f"{BASE}/"},
                {"@type": "ListItem", "position": 2, "name": "통역사 현황", "item": f"{BASE}/roster.html"},
            ],
        },
        {
            "@type": "FAQPage",
            "@id": f"{BASE}/roster.html#faq",
            "mainEntity": faq_json,
        },
    ],
}

# ---------- dynamic guide payload for JS ----------
guide_payload = {}
for g in GUIDES:
    guide_payload[g["name"]] = {
        "ko": {"name": g["name"], "title": g["title"], "intro": g["intro"], "key": g["key"]},
        "en": {"name": g["name_en"], "title": g["title_en"], "intro": g["intro_en"], "key": g["key"]},
    }

nav_items = [
    ("index.html#services", "nav.services", "서비스"),
    ("index.html#coverage", "nav.coverage", "거점 도시"),
    ("roster.html", "nav.roster", "통역사 현황"),
    ("index.html#process", "nav.process", "진행 방식"),
    ("index.html#pricing", "nav.pricing", "요금"),
    ("blog/", "nav.blog", "블로그"),
    ("index.html#faq", "nav.faq", "FAQ"),
    ("register.html", "nav.register", "통역사 등록"),
]
nav_html = "\n".join(
    f'      <a href="{href}" data-i18n="{key}"{" aria-current=\"page\"" if href == "roster.html" else ""}>{label}</a>'
    for href, key, label in nav_items
)
footer_nav_html = "\n".join(
    f'        <a href="{href}" data-i18n="{key}">{label}</a>' for href, key, label in nav_items
)

head_title = "국가·도시별 현지 통역사 현황 | 로컬인터프 LOCAL INTERP"
head_desc = (
    "미국 뉴욕·달라스, 일본 도쿄, 베트남 호치민, 대만 타이베이·타오위안, UAE 두바이, "
    "스페인 마드리드, 필리핀 마닐라, 한국 서울·부산·대구에서 활동하는 현지 통역사 36명의 "
    "국가·도시·언어·전문 분야·경력 현황. 전시회 부스, 바이어 미팅, 공장 실사, 기술·국제회의 통역을 "
    "지역 시세로 견적합니다. 연락처는 비공개, 견적·매칭은 로컬인터프로 문의하세요."
)

html = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(head_title)}</title>
<meta name="description" content="{esc(head_desc)}">
<meta name="keywords" content="현지 통역사, 국가별 통역사, 도시별 통역사, 뉴욕 통역, 달라스 통역, 도쿄 통역, 호치민 통역, 타이베이 통역, 타오위안 통역, 두바이 통역, 마드리드 통역, 마닐라 통역, 서울 통역, 부산 통역, 대구 통역, 전시회 통역, 공장 실사 통역, 바이어 미팅 통역">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="author" content="글로벌씨엔에스">
<link rel="canonical" href="{BASE}/roster.html">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:site_name" content="LOCAL INTERP 로컬인터프">
<meta property="og:url" content="{BASE}/roster.html">
<meta property="og:title" content="{esc(head_title)}">
<meta property="og:description" content="국가·도시·언어·전문 분야별 현지 통역사 {total}명 현황. 전시회 부스·바이어 미팅·공장 실사·기술 통역. 연락처 비공개, 견적·매칭 문의.">
<meta property="og:image" content="{BASE}/assets/img/og-localinterp.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="국가·도시별 현지 통역사 현황 — LOCAL INTERP">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="국가·도시별 현지 통역사 현황 | LOCAL INTERP">
<meta name="twitter:description" content="뉴욕·달라스·도쿄·호치민·타이베이·두바이·마드리드·마닐라·서울·부산 현지 통역사 {total}명 현황.">
<meta name="twitter:image" content="{BASE}/assets/img/og-localinterp.jpg">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/favicon.svg">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="assets/styles.css?v=20261213r">
<script>document.documentElement.classList.add('js');</script>
<script type="application/ld+json">
{json.dumps(jsonld, ensure_ascii=False, indent=1)}
</script>
</head>
<body>
<a class="skip" href="#main" data-i18n="skip">본문으로 건너뛰기</a>

<header class="site-header" id="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="./" aria-label="LOCAL INTERP 로컬인터프 홈">
      <img class="brand-partner" src="assets/img/globaltrans-logo.png" srcset="assets/img/globaltrans-logo@2x.png 2x, assets/img/globaltrans-logo@3x.png 3x" width="112" height="26" alt="글로벌번역 Global Translation" decoding="async">
      <span class="brand-sep" aria-hidden="true"></span>
      <span class="brand-text">LOCAL INTERP<small>로컬인터프</small></span>
    </a>
    <nav class="nav" id="primary-nav" aria-label="주 메뉴" data-i18n-aria="nav.aria">
{nav_html}
    </nav>
    <div class="header-tools">
      <div class="lang-toggle" role="group" aria-label="언어 선택 / Language">
        <button type="button" data-lang-btn="ko" aria-pressed="true">KO</button>
        <button type="button" data-lang-btn="en" aria-pressed="false">EN</button>
      </div>
      <a class="header-cta" href="index.html#request" data-i18n="header.request">통역 의뢰</a>
      <button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="primary-nav" id="menu-toggle" data-i18n-aria="menu.aria"><span aria-hidden="true"></span></button>
    </div>
  </div>
</header>

<main id="main">
  <section class="page-hero page-hero--roster">
    <div class="wrap">
      <p class="crumbs"><a href="./" data-i18n="crumb.home">홈</a> <span aria-hidden="true">/</span> <span data-i18n="crumb.roster">통역사 현황</span></p>
      <p class="kicker" data-i18n="roster.kicker">Interpreter roster</p>
      <h1><span data-i18n="roster.h1a">국가·도시별</span><br><em data-i18n="roster.h1b">현지 통역사 현황</em></h1>
      <p class="hero-lead" data-i18n="roster.lead">전시회 부스, 바이어 미팅, 공장 실사, 기술·국제회의까지. 활동 국가와 도시, 가능한 언어, 전문 분야와 경력을 먼저 확인하고 의뢰하세요. 개인정보 보호를 위해 이름은 마스킹하고 연락처는 공개하지 않습니다.</p>
      <div class="roster-stats">
        <div class="roster-stat"><b>{total}<span data-i18n="roster.unit.people">명</span></b><span data-i18n="roster.stat.people">등록·검증 인력</span></div>
        <div class="roster-stat"><b>{len(country_order)}<span data-i18n="roster.unit.countries">개국</span></b><span data-i18n="roster.stat.countries">활동 국가</span></div>
        <div class="roster-stat"><b>{len(city_counts)}<span data-i18n="roster.unit.cities">개 지역</span></b><span data-i18n="roster.stat.cities">활동 도시</span></div>
        <div class="roster-stat"><b>{len([l for l in lang_counts if l != "언어 확인 중"])}<span data-i18n="roster.unit.langs">개 언어</span></b><span data-i18n="roster.stat.langs">대응 언어</span></div>
      </div>
      <p class="roster-updated" data-i18n="roster.updated">2026년 12월 13일 기준 · 등록 완료 {done_count}명 · 이력서 확인 {verified_count}명</p>
    </div>
  </section>

  <section class="section" id="roster">
    <div class="wrap">
      <div class="roster-toolbar">
        <div class="country-tabs" role="tablist" aria-label="국가 선택" data-i18n-aria="roster.tabs.aria">
          {''.join(tabs)}
        </div>
        <div class="roster-filters">
          <div class="field">
            <label for="roster-search" data-i18n="roster.search.label">이력·분야 검색</label>
            <input id="roster-search" type="search" autocomplete="off" placeholder="예: 반도체, 공장 실사, 도쿄, 스페인어">
          </div>
          <div class="field">
            <label for="city-filter" data-i18n="roster.city.label">도시</label>
            <select id="city-filter">{''.join(city_options)}</select>
          </div>
          <div class="field">
            <label for="lang-filter" data-i18n="roster.lang.label">언어</label>
            <select id="lang-filter">{''.join(lang_options)}</select>
          </div>
          <label class="check roster-check">
            <input type="checkbox" id="verified-only">
            <span data-i18n="roster.verified">이력서 확인 인력만</span>
          </label>
        </div>
        <div class="roster-meta">
          <p class="roster-count" id="roster-count" role="status" aria-live="polite">전체 {total}명</p>
          <button class="roster-reset" type="button" id="roster-reset" data-i18n="roster.reset">필터 초기화</button>
        </div>
      </div>

      <div class="roster-guide-live" id="guide-live" hidden>
        <h3 id="guide-live-title"></h3>
        <p id="guide-live-intro"></p>
        <a id="guide-live-link" href="#guides" data-i18n="guide.more">국가별 상세 안내 보기</a>
      </div>

      <div class="roster-grid" id="roster-grid">{''.join(cards)}
      </div>
      <p class="roster-empty" id="roster-empty" hidden data-i18n="roster.empty">조건에 맞는 통역사가 없습니다. 검색어나 필터를 바꾸거나, 아래 의뢰서에 원하시는 도시와 언어를 적어 주세요.</p>
      <p class="roster-note" data-i18n="roster.note">표시된 이름은 개인정보 보호를 위해 마스킹한 것이며, 연락처·이메일·메신저 ID·생년월일은 공개하지 않습니다. 매칭이 확정되면 담당자가 일정과 조건을 확인해 연결합니다. 경력 요약은 등록 시 제출한 자료를 공개 가능한 범위로 정리한 것입니다.</p>
    </div>
  </section>

  <section class="section section--paper" id="guides">
    <div class="wrap">
      <div class="section-head reveal">
        <p class="kicker-dark" data-i18n="guides.kicker">Country &amp; city guide</p>
        <h2 data-i18n="guides.h2">어느 도시에서, 어떤 통역이 필요한가</h2>
        <p class="sub" data-i18n="guides.sub">국가마다 주로 요청되는 통역 유형과 현지 인력을 쓰는 이유가 다릅니다. 현지 전시·비즈니스 거점과 함께 정리했습니다. 국가 탭을 고르면 해당 안내가 목록 위에 나타납니다.</p>
      </div>
      <div class="guide-grid">{''.join(guide_blocks)}
      </div>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="wrap">
      <div class="section-head reveal">
        <p class="kicker-dark" data-i18n="faq.kicker">FAQ</p>
        <h2 data-i18n="rosterfaq.h2">통역사 현황과 매칭에 대해</h2>
      </div>
      <div class="faq">{''.join(faq_html)}
      </div>
      <p class="coverage-foot reveal" data-i18n-html="rosterfaq.foot"><strong>목록에 없는 도시도 의뢰할 수 있습니다.</strong> 의뢰서에 도시와 일정을 적어 주시면 현지 확보 가능 여부를 확인해 회신합니다.</p>
    </div>
  </section>

  <section class="band">
    <div class="wrap band-inner">
      <div>
        <h2 data-i18n="rosterband.h2">조건이 정해지지 않았어도 괜찮습니다.</h2>
        <p data-i18n="rosterband.p">도시와 날짜, 필요한 언어만 알려 주세요. 후보 통역사와 견적을 함께 회신합니다. 통역사라면 무료로 등록하고 현황 페이지에 프로필을 올릴 수 있습니다.</p>
      </div>
      <div class="band-side">
        <a class="btn btn-primary" href="index.html#request" data-i18n="band.cta2">기업 의뢰하기</a>
        <a class="btn btn-ghost" href="register.html" data-i18n="band.cta1">통역사 무료 등록</a>
        <small data-i18n="rosterband.note">영업일 1일 이내 회신 · 등록 수수료 없음</small>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand footer-brand" href="./" aria-label="LOCAL INTERP 홈">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.9 3.9 9S14.6 18.3 12 21c-2.6-2.7-3.9-5.9-3.9-9S9.4 5.7 12 3z"/></svg>
          </span>
          <span class="brand-text">LOCAL INTERP<small>로컬인터프</small></span>
        </a>
        <span class="footer-partner">
          <img src="assets/img/globaltrans-logo.png" srcset="assets/img/globaltrans-logo@2x.png 2x" width="78" height="18" alt="글로벌번역 Global Translation" loading="lazy" decoding="async">
          <span>GLOBAL TRANSLATION</span>
        </span>
      </div>
      <nav class="footer-nav" aria-label="바로가기" data-i18n-aria="footer.nav.aria">
{footer_nav_html}
      </nav>
    </div>
    <nav class="footer-links" aria-label="정책 및 안내" data-i18n-aria="footer.links.aria">
      <a href="privacy.html" data-i18n="footer.privacy">개인정보처리방침</a>
      <a href="terms.html" data-i18n="footer.terms">이용약관</a>
      <a href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=2110802448" target="_blank" rel="noopener" data-i18n="footer.biz">사업자정보 확인</a>
      <a href="mailto:info@localinterp.com" data-i18n="footer.mail">이메일 문의</a>
    </nav>
    <p class="biz-info">
      <span data-i18n="biz.name">글로벌씨엔에스</span>
      <span data-i18n="biz.ceo">대표 정주필</span>
      <span data-i18n="biz.reg">사업자등록번호 211-08-02448</span>
      <span data-i18n="biz.mail-order">통신판매업신고 제 2012-서울서초-1425호</span>
      <span data-i18n="biz.addr">서울시 서초구 강남대로 365, 1709호</span>
      <span>Tel <a href="tel:+82234450599">02-3445-0599</a></span>
      <span>E-mail <a href="mailto:info@localinterp.com">info@localinterp.com</a></span>
    </p>
    <p class="copyright">© 2026 글로벌씨엔에스 (Global CNS Co., Ltd.). LOCAL INTERP is a service of Global CNS. All rights reserved.</p>
  </div>
</footer>

<script type="application/json" id="roster-guides">{json.dumps(guide_payload, ensure_ascii=False)}</script>
<script src="assets/roster.js?v=20261213r" defer></script>
<script src="assets/i18n.js?v=20261213r" defer></script>
<script src="assets/main.js?v=20261213r" defer></script>
</body>
</html>
'''

with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

print(f"wrote {OUT} ({len(html)} chars) — {total} people, "
      f"{len(country_order)} countries, {len(city_counts)} cities, "
      f"{len(lang_counts)} languages (verified {verified_count}, done {done_count})")
