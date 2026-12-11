#!/usr/bin/env python3
"""Generate LOCAL INTERP OG image (1200x630) and favicon SVG."""
from PIL import Image, ImageDraw, ImageFont
import math, pathlib

W, H = 1200, 630
OUT = pathlib.Path(__file__).resolve().parents[1] / "assets"
OUT.mkdir(parents=True, exist_ok=True)

SANS = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"
SANS_B = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf"
import os
if not os.path.exists(SANS_B):
    SANS_B = SANS

img = Image.new("RGB", (W, H), (6, 17, 31))
d = ImageDraw.Draw(img, "RGBA")

# vertical gradient
for y in range(H):
    t = y / (H - 1)
    r = int(6 + (13 - 6) * t)
    g = int(17 + (36 - 17) * t)
    b = int(31 + (64 - 31) * t)
    d.line([(0, y), (W, y)], fill=(r, g, b, 255))

# blue radial glow top-right
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
cx, cy, rad = 1010, 40, 620
for i in range(rad, 0, -6):
    a = int(46 * (1 - i / rad) ** 1.5)
    gd.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(47, 111, 237, a))
img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
d = ImageDraw.Draw(img, "RGBA")

# gold glow bottom-left
glow2 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd2 = ImageDraw.Draw(glow2)
cx, cy, rad = 120, 600, 420
for i in range(rad, 0, -6):
    a = int(26 * (1 - i / rad) ** 1.6)
    gd2.ellipse([cx - i, cy - i, cx + i, cy + i], fill=(193, 154, 76, a))
img = Image.alpha_composite(img.convert("RGBA"), glow2).convert("RGB")
d = ImageDraw.Draw(img, "RGBA")

# grid
for x in range(0, W, 60):
    d.line([(x, 0), (x, H)], fill=(255, 255, 255, 10))
for y in range(0, H, 60):
    d.line([(0, y), (W, y)], fill=(255, 255, 255, 10))

def font(path, size):
    return ImageFont.truetype(path, size)

# gold rule + label
d.line([(80, 150), (128, 150)], fill=(193, 154, 76, 255), width=3)
d.text((144, 132), "해외 현지 통역 매칭 플랫폼", font=font(SANS, 26), fill=(243, 232, 207, 235))

# wordmark
d.text((78, 190), "LOCAL INTERP", font=font(SANS_B, 96), fill=(255, 255, 255, 255))
d.text((82, 300), "로컬인터프", font=font(SANS, 34), fill=(169, 196, 255, 240))

# slogan
d.text((80, 384), "해외 현지 통역, 한 번에 연결하다.", font=font(SANS_B, 48), fill=(255, 255, 255, 255))
d.text((80, 452), "Your Local Interpreter, Anywhere.", font=font(SANS, 30), fill=(160, 180, 205, 235))

# cities line
d.line([(80, 522), (1120, 522)], fill=(255, 255, 255, 38), width=1)
d.text((80, 542), "뉴욕 · 로스앤젤레스 · 라스베이거스 · 바르셀로나 · 베를린 · 파리 · 런던 · 도쿄 · 싱가포르 · 두바이",
       font=font(SANS, 22), fill=(150, 168, 190, 220))

# globe mark
gx, gy, gr = 1010, 330, 150
d.ellipse([gx - gr, gy - gr, gx + gr, gy + gr], outline=(255, 255, 255, 70), width=3)
d.ellipse([gx - gr * 0.55, gy - gr, gx + gr * 0.55, gy + gr], outline=(255, 255, 255, 55), width=2)
d.line([(gx - gr, gy), (gx + gr, gy)], fill=(255, 255, 255, 55), width=2)
d.line([(gx - gr * 0.82, gy - gr * 0.6), (gx + gr * 0.82, gy - gr * 0.6)], fill=(255, 255, 255, 40), width=2)
d.line([(gx - gr * 0.82, gy + gr * 0.6), (gx + gr * 0.82, gy + gr * 0.6)], fill=(255, 255, 255, 40), width=2)
# gold marker dots
for (px, py, rr) in [(gx - 40, gy - 52, 9), (gx + 62, gy + 18, 7), (gx - 10, gy + 78, 6)]:
    d.ellipse([px - rr, py - rr, px + rr, py + rr], fill=(193, 154, 76, 240))

img.save(OUT / "og-image.png", "PNG", optimize=True)
print("wrote", OUT / "og-image.png", img.size)

svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="LOCAL INTERP">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2f6fed"/>
      <stop offset="0.6" stop-color="#6f9bff"/>
      <stop offset="1" stop-color="#c19a4c"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="#06111f"/>
  <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#g)" opacity="0.16"/>
  <circle cx="32" cy="32" r="17" fill="none" stroke="#ffffff" stroke-width="2.6"/>
  <path d="M15 32h34M32 15c4.9 5.1 7.3 11.2 7.3 17S36.9 43.9 32 49c-4.9-5.1-7.3-11.2-7.3-17S27.1 20.1 32 15z" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="32" cy="32" r="4.4" fill="#c19a4c"/>
</svg>
'''
(OUT / "favicon.svg").write_text(svg, encoding="utf-8")
print("wrote", OUT / "favicon.svg")
