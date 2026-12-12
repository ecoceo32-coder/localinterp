#!/usr/bin/env python3
"""Local preview screenshots for LOCAL INTERP (dev tool, not deployed).

Usage: python3 _tools/shoot.py [output-dir]
Needs Playwright chromium; in this environment set
  LD_LIBRARY_PATH=/workspace/scratch/chromelibs/usr/lib/x86_64-linux-gnu
"""
import http.server
import socketserver
import threading
import functools
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "shots")
OUT.mkdir(parents=True, exist_ok=True)
PORT = 0


def serve(httpd):
    httpd.serve_forever()


handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
PORT = httpd.server_address[1]
threading.Thread(target=serve, args=(httpd,), daemon=True).start()

shots = [
    # name, path, width, height, full_page, scroll_y
    ("desk-hero", "/", 1440, 900, False, 0),
    ("desk-scenes", "/", 1440, 900, False, 900),
    ("desk-services", "/", 1440, 900, False, 0, "#services"),
    ("desk-pricing", "/", 1440, 900, False, 0, "#pricing"),
    ("desk-blogteaser", "/", 1440, 900, False, 0, "#blog"),
    ("desk-form", "/", 1440, 900, False, 0, "#request"),
    ("desk-faq", "/", 1440, 900, False, 0, "#faq"),
    ("desk-footer", "/", 1440, 900, False, 0, "footer"),
    ("desk-register", "/register.html", 1440, 900, False, 0),
    ("desk-register-mid", "/register.html", 1440, 900, False, 700),
    ("desk-blog", "/blog/", 1440, 900, False, 0),
    ("desk-blog-list", "/blog/", 1440, 900, False, 430),
    ("desk-post", "/blog/overseas-exhibition-interpreter-guide.html", 1440, 900, False, 0),
    ("desk-post-cost", "/blog/local-vs-business-trip-interpreter-cost.html", 1440, 900, False, 1450),
    ("desk-en-hero", "/?lang=en", 1440, 900, False, 0),
    ("mob-hero", "/", 390, 844, False, 0),
    ("mob-hero-lower", "/", 390, 844, False, 430),
    ("mob-scenes", "/", 390, 844, False, 1200),
    ("mob-blog", "/blog/", 390, 844, False, 0),
    ("mob-post", "/blog/overseas-exhibition-interpreter-guide.html", 390, 844, False, 0),
    ("mob-register", "/register.html", 390, 844, False, 0),
]

errors = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    for item in shots:
        name, path, w, h = item[0], item[1], item[2], item[3]
        full = item[4]
        y = item[5]
        anchor = item[6] if len(item) > 6 else None
        ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
        page = ctx.new_page()
        page.on("console", lambda m: errors.append(f"{name}: console {m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(f"{name}: pageerror {e}"))
        page.goto(f"http://127.0.0.1:{PORT}{path}", wait_until="networkidle")
        page.add_style_tag(content=".js .reveal{opacity:1 !important;transform:none !important;transition:none !important}html{scroll-behavior:auto !important}")
        page.wait_for_timeout(700)
        if anchor:
            page.evaluate("document.querySelector(arguments[0]).scrollIntoView()".replace("arguments[0]", repr(anchor)))
            page.wait_for_timeout(700)
        elif y:
            page.evaluate(f"window.scrollTo(0, {y})")
            page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / f"{name}.png"), full_page=full)
        ctx.close()
    browser.close()

print("\n".join(errors) if errors else "no console errors")
print("saved to", OUT)
