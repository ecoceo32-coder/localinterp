#!/usr/bin/env python3
"""Static checks for the LOCAL INTERP site before deployment."""
import json, re, sys, pathlib
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]
HTML_FILES = ["index.html", "register.html", "thanks.html", "privacy.html", "terms.html",
              "blog/index.html", "blog/overseas-exhibition-interpreter-guide.html",
              "blog/local-vs-business-trip-interpreter-cost.html", "blog/ces-europe-asia-b2b-meeting-tips.html"]

problems = []
notes = []


class Collector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.i18n = []
        self.links = []
        self.ids = set()
        self.forms = []
        self.jsonld = []
        self._in_ld = False
        self._ld_buf = []
        self.text_chunks = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        for key in ("data-i18n", "data-i18n-html", "data-i18n-aria", "data-i18n-ph"):
            if key in a:
                self.i18n.append((key, a[key]))
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "form":
            self.forms.append(a)
        if tag == "script" and a.get("type") == "application/ld+json":
            self._in_ld = True
            self._ld_buf = []
        if tag in ("title", "h1", "h2", "h3", "p", "summary", "label", "button", "span", "li", "td", "th", "b", "strong"):
            self.text_chunks.append("")

    def handle_endtag(self, tag):
        if tag == "script" and self._in_ld:
            self._in_ld = False
            self.jsonld.append("".join(self._ld_buf))

    def handle_data(self, data):
        if self._in_ld:
            self._ld_buf.append(data)
        elif self.text_chunks:
            self.text_chunks[-1] += data


pages = {}
for name in HTML_FILES:
    p = ROOT / name
    if not p.exists():
        problems.append(f"missing file {name}")
        continue
    raw = p.read_text(encoding="utf-8")
    c = Collector()
    c.feed(raw)
    pages[name] = (raw, c)

# ---- i18n key coverage ----
i18n_js = (ROOT / "assets" / "i18n.js").read_text(encoding="utf-8")
en_block = i18n_js.split("var EN = {", 1)[1].split("\n  };", 1)[0]
en_keys = set(re.findall(r"'([a-zA-Z0-9_.-]+)':", en_block))
used_keys = set()
for name, (raw, c) in pages.items():
    for kind, key in c.i18n:
        used_keys.add(key)
        if key not in en_keys:
            problems.append(f"{name}: key '{key}' missing in EN dictionary")
extra = en_keys - used_keys
if extra:
    notes.append(f"EN keys not used in HTML: {sorted(extra)}")

# ---- JSON-LD ----
for name, (raw, c) in pages.items():
    for i, blob in enumerate(c.jsonld):
        try:
            data = json.loads(blob)
        except Exception as e:
            problems.append(f"{name}: JSON-LD block {i} invalid: {e}")
            continue
        graph = data.get("@graph", [])
        types = [g.get("@type") for g in graph]
        notes.append(f"{name}: JSON-LD types {types}")
        for g in graph:
            if g.get("@type") == "FAQPage":
                qs = g.get("mainEntity", [])
                summary_q = re.findall(r'<summary[^>]*>(.*?)</summary>', raw, re.S)
                if len(qs) != len(summary_q):
                    problems.append(f"{name}: FAQPage has {len(qs)} questions but page shows {len(summary_q)}")
                for q in qs:
                    plain = re.sub(r"<[^>]+>", "", q["name"]).strip()
                    if plain[:12] not in re.sub(r"<[^>]+>", "", " ".join(summary_q)):
                        problems.append(f"{name}: FAQ question not visible on page: {plain}")

# ---- internal links ----
def page_relative(name, path):
    """Resolve an href relative to the page's own directory, as a repo-relative path."""
    base = (ROOT / name).parent
    target = (base / path).resolve()
    try:
        return target.relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return None

for name, (raw, c) in pages.items():
    for href in c.links:
        if href.startswith(("http://", "https://", "mailto:", "tel:")):
            continue
        if href.startswith("#"):
            target = href[1:]
            if target and target not in c.ids:
                problems.append(f"{name}: anchor #{target} not found")
            continue
        path, _, frag = href.partition("#")
        rel = None
        if path:
            candidate = path[:-1] if path.endswith("/") else path
            rel = page_relative(name, candidate)
            if rel is None or not (ROOT / rel).exists():
                problems.append(f"{name}: link target {path} missing")
                continue
        if frag:
            other = rel if rel else name
            if other in pages and frag not in pages[other][1].ids:
                problems.append(f"{name}: link {href} anchor missing in {other}")

# ---- emoji check ----
emoji = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u2B00-\u2BFF]")
for name, (raw, c) in pages.items():
    for m in emoji.finditer(raw):
        line = raw[: m.start()].count("\n") + 1
        problems.append(f"{name}: possible emoji/pictograph {m.group()!r} at line {line}")

# ---- blog coverage ----
sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
for slug in ("blog/", "blog/overseas-exhibition-interpreter-guide.html",
             "blog/local-vs-business-trip-interpreter-cost.html",
             "blog/ces-europe-asia-b2b-meeting-tips.html"):
    if f"https://localinterp.com/{slug}" not in sitemap:
        problems.append(f"sitemap.xml missing https://localinterp.com/{slug}")
    if f"https://localinterp.com/{slug}" not in (ROOT / "llms.txt").read_text(encoding="utf-8"):
        problems.append(f"llms.txt missing https://localinterp.com/{slug}")
blog_index = pages["blog/index.html"][0]
if "Blog" not in blog_index or "ItemList" not in blog_index:
    problems.append("blog/index.html missing Blog/ItemList JSON-LD")
for name in pages:
    if name.startswith("blog/") and name != "blog/index.html":
        raw, c = pages[name]
        types = []
        for blob in c.jsonld:
            try:
                data = json.loads(blob)
            except Exception:
                continue
            types += [g.get("@type") for g in data.get("@graph", [])]
        for need in ("BlogPosting", "FAQPage", "BreadcrumbList"):
            if need not in types:
                problems.append(f"{name}: missing {need} JSON-LD")

# ---- required SEO files ----
for f in ("sitemap.xml", "robots.txt", "llms.txt", ".nojekyll", "assets/og-image.png", "assets/favicon.svg", "assets/styles.css", "assets/main.js", "assets/i18n.js"):
    if not (ROOT / f).exists():
        problems.append(f"missing {f}")

# ---- forms wired ----
js = (ROOT / "assets" / "main.js").read_text(encoding="utf-8")
for ep in ("https://formsubmit.co/ecoceo32@gmail.com", "https://formsubmit.co/ajax/ecoceo32@gmail.com"):
    if ep not in js:
        problems.append(f"endpoint {ep} not present in main.js")
if "mailto:" in js:
    problems.append("main.js still contains a mailto fallback")
for name in ("index.html", "register.html"):
    raw, c = pages[name]
    if not c.forms:
        problems.append(f"{name}: no form found")

# ---- required content ----
index_raw = pages["index.html"][0]
for token in ("Organization", "Service", "FAQPage", "BreadcrumbList",
              "localinterp.com", "211-08-02448", "info@localinterp.com",
              "정주필", "2012-서울서초-1425호", "18,000", "190,000", "1,200,000", "200명"):
    if token not in index_raw and token not in (ROOT / "llms.txt").read_text(encoding="utf-8"):
        problems.append(f"required content missing: {token}")

# ---- no phone contact anywhere (2026-12-13 정주필 님 지시) ----
PHONE_RE = re.compile(r"02[\s-]?\d{3,4}[\s-]?\d{4}|tel:")
scan = [ROOT / "llms.txt", ROOT / "assets" / "main.js", ROOT / "assets" / "i18n.js",
        ROOT / "assets" / "roster.js"]
scan += sorted(ROOT.glob("*.html")) + sorted((ROOT / "blog").glob("*.html"))
for p in scan:
    if not p.exists():
        continue
    txt = p.read_text(encoding="utf-8")
    for m in PHONE_RE.finditer(txt):
        problems.append(f"{p.relative_to(ROOT)}: phone contact must be removed ({m.group()!r})")

# ---- html sanity ----
for name, (raw, c) in pages.items():
    if raw.count("<html") != 1 or "</html>" not in raw:
        problems.append(f"{name}: html element not closed properly")
    if 'lang="ko"' not in raw:
        problems.append(f"{name}: missing default lang attribute")
    if "이모지" in raw:
        notes.append(f"{name}: contains the word 이모지")

print("\n".join(notes))
print("\n---")
if problems:
    print("PROBLEMS:")
    for p in problems:
        print(" -", p)
    sys.exit(1)
print("ALL STATIC CHECKS PASSED")
