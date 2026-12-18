import os
import re
import numpy as np
import fitz
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(BASE_DIR, "public")
ASSETS_DIR = os.path.join(BASE_DIR, "src", "assets")
BRAND_MARK_JS = os.path.join(BASE_DIR, "src", "constants", "brandMark.js")
HERO_IMG_PATH = os.path.join(ASSETS_DIR, "hero_smile.webp")

os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(ASSETS_DIR, exist_ok=True)


def read_crest_path() -> str:
    with open(BRAND_MARK_JS, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(r'"(M[^"]+Z)"', text)
    if not m:
        raise RuntimeError(f"Could not extract AURA_SMILE_CREST_PATH from {BRAND_MARK_JS}")
    return m.group(1)


def read_tile_color() -> tuple:
    with open(BRAND_MARK_JS, "r", encoding="utf-8") as f:
        m = re.search(r'AURA_SMILE_TILE_COLOR = "#([0-9A-Fa-f]{6})"', f.read())
    hexv = m.group(1) if m else "4A8B83"
    return tuple(int(hexv[i : i + 2], 16) for i in (0, 2, 4))


def load_font(size: int, bold: bool = False, rounded: bool = False):
    if rounded:
        for path in [r"C:\Windows\Fonts\ARLRDBD.TTF", r"C:\Windows\Fonts\segoeuib.ttf"]:
            if os.path.exists(path):
                return ImageFont.truetype(path, size)
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def make_diagonal_gradient(size: int, c_start: tuple, c_mid: tuple, c_end: tuple) -> Image.Image:
    xs = np.linspace(0.0, 1.0, size, dtype=np.float32)[None, :]
    ys = np.linspace(0.0, 1.0, size, dtype=np.float32)[:, None]
    t = 0.55 * xs + 0.45 * ys

    mask1 = t <= 0.5
    w1 = (t / 0.5)[..., None]
    w2 = ((t - 0.5) / 0.5)[..., None]

    s = np.array(c_start, dtype=np.float32)
    m = np.array(c_mid, dtype=np.float32)
    e = np.array(c_end, dtype=np.float32)

    rgb = np.where(mask1[..., None], s * (1.0 - w1) + m * w1, m * (1.0 - w2) + e * w2)
    alpha = np.full((size, size, 1), 255, dtype=np.uint8)
    rgba = np.concatenate([np.clip(rgb, 0, 255).astype(np.uint8), alpha], axis=-1)
    return Image.fromarray(rgba, mode="RGBA")


def make_clinic_teal_fg(size: int) -> Image.Image:
    """Official Aura Smile deep clinic teal gradient (#3E817F -> #478D8B -> #539A97)."""
    return make_diagonal_gradient(size, (62, 129, 127), (71, 141, 139), (83, 154, 151))


def render_crest_alpha(crest_d: str, size: int = 512, scale: float = 1.12) -> Image.Image:
    offset_vb = 50.0 * (1.0 - scale)
    mask_svg = (
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>"
        f"<g transform='translate({offset_vb:.2f}, {offset_vb:.2f}) scale({scale:.3f})'>"
        f"<path fill-rule='evenodd' d='{crest_d}' fill='#FFFFFF'/>"
        "</g>"
        "</svg>"
    ).encode("utf-8")
    doc = fitz.open(stream=mask_svg, filetype="svg")
    pix = doc[0].get_pixmap(matrix=fitz.Matrix(size / 100.0, size / 100.0), alpha=True)
    return Image.frombytes("RGBA", (pix.width, pix.height), pix.samples).split()[3]


def render_crest_rgba(crest_d: str, size: int = 512, scale: float = 1.12) -> Image.Image:
    """
    Renders ONLY the free-floating Aura Smile tooth-and-profile silhouette on transparent
    background (zero square frame), centered cleanly at the specified SVG scale.
    """
    alpha = render_crest_alpha(crest_d, size, scale)
    out = Image.new("RGBA", alpha.size, (0, 0, 0, 0))
    out.paste(make_clinic_teal_fg(alpha.width), (0, 0), alpha)
    return out


def make_tile(crest_d: str, size: int = 512, scale: float = 1.12, rounded: bool = True) -> Image.Image:
    """The brand tile: white tooth on the logo's teal. Rounded for browser icons, square for platforms."""
    teal = read_tile_color()
    ss = 4 if rounded else 1
    big = size * ss
    tile = Image.new("RGBA", (big, big), teal + (255,))
    alpha = render_crest_alpha(crest_d, size=big, scale=scale)
    tile.paste((255, 255, 255, 255), (0, 0), alpha)
    if rounded:
        m = Image.new("L", (big, big), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, big - 1, big - 1], radius=int(big * 0.2), fill=255)
        tile.putalpha(m)
    return tile.resize((size, size), Image.Resampling.LANCZOS) if ss > 1 else tile


def make_solid_platform_badge(crest_d: str, size: int = 512, scale: float = 0.90) -> Image.Image:
    """iOS/Android platform icon requiring opaque canvas without rounded/black corners."""
    return make_tile(crest_d, size=size, scale=scale, rounded=False)


def build_schema_brand_logo(crest_d: str):
    """512x512 transparent tooth crest + AURA SMILE wordmark lockup matching clinic catalog posters."""
    W, H = 512, 512
    card = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    crest_size = 368
    crest = make_tile(crest_d, size=crest_size, scale=1.12, rounded=True)
    card.paste(crest, ((W - crest_size) // 2, 16), crest)

    draw = ImageDraw.Draw(card)
    f_title = load_font(68, rounded=True)
    title_text = "AURA SMILE"
    tw = draw.textlength(title_text, font=f_title)
    draw.text(((W - tw) / 2, 404), title_text, font=f_title, fill=(69, 139, 137, 255))

    card.save(os.path.join(PUBLIC_DIR, "logo.png"), "PNG")
    card.save(os.path.join(PUBLIC_DIR, "logo.webp"), "WEBP", quality=92, method=6)

    teal_hex = "#%02X%02X%02X" % read_tile_color()
    svg_logo = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="crestFg" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="#3E817F" />
      <stop offset="55%" stop-color="#478D8B" />
      <stop offset="100%" stop-color="#539A97" />
    </linearGradient>
  </defs>
  <svg x="72" y="16" width="368" height="368" viewBox="0 0 100 100">
    <rect width="100" height="100" rx="20" fill="{teal_hex}" />
    <g transform="translate(-6, -6) scale(1.12)">
      <path fill-rule="evenodd" d="{crest_d}" fill="#FFFFFF" />
    </g>
  </svg>
  <text x="256" y="462" text-anchor="middle" font-family="'Arial Rounded MT Bold', Outfit, 'Segoe UI', sans-serif" font-weight="800" font-size="66" fill="#458B89" letter-spacing="1.5">AURA SMILE</text>
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(svg_logo)


def build_og_card(crest_d: str):
    """Regenerates public/aurasmile_og.jpg (1200x630) with the free-floating teal tooth emblem."""
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), "#FFFCF4")
    draw = ImageDraw.Draw(card)

    swatches = ["#478D8B", "#ABE0F0", "#FFEE91", "#F5C857", "#E2852E"]
    seg = W // len(swatches)
    for i, col in enumerate(swatches):
        draw.rectangle([(i * seg, 0), ((i + 1) * seg if i < len(swatches) - 1 else W, 10)], fill=col)

    for x in range(600, W):
        t = (x - 600) / (W - 600)
        r = int(255 * (1 - t) + 236 * t)
        g = int(252 * (1 - t) + 247 * t)
        b = int(244 * (1 - t) + 247 * t)
        draw.line([(x, 10), (x, H)], fill=(r, g, b))

    tooth = make_tile(crest_d, size=86, scale=1.12, rounded=True)
    card.paste(tooth, (56, 50), tooth)

    f_logo = load_font(34, rounded=True)
    f_sub = load_font(16, bold=True)
    f_kicker = load_font(18, bold=True)
    f_h1 = load_font(54, bold=True)
    f_desc = load_font(22, bold=False)
    f_services = load_font(21, bold=True)
    f_pill = load_font(20, bold=True)

    draw.text((156, 56), "AURA SMILE", font=f_logo, fill="#428684")
    draw.text((157, 98), "STOMATOLOGIYA KLINIKASI • JIZZAX", font=f_sub, fill="#5D5043")

    draw.text((58, 178), "JIZZAX • GAVHAR 85 • 24/7", font=f_kicker, fill="#377270")
    draw.text((58, 224), "Aniq tashxis va", font=f_h1, fill="#231A12")
    draw.text((58, 286), "sifatli tish davolash", font=f_h1, fill="#2E6A68")
    draw.text((58, 368), "yuridik shartnoma kafolati bilan", font=f_desc, fill="#5D5043")
    draw.text((58, 434), "Implant • Breket • Vinirlar • Sirkon • Oqartirish", font=f_services, fill="#231A12")

    draw.rounded_rectangle([(58, 502), (538, 566)], radius=32, fill="#C56816")
    draw.text((92, 522), "+998 (95) 338-99-88   •   aura-smile.uz", font=f_pill, fill="#FFFFFF")

    if os.path.exists(HERO_IMG_PATH):
        px, py, pw, ph = 594, 54, 552, 522
        draw.rounded_rectangle([(px - 6, py - 6), (px + pw + 6, py + ph + 6)], radius=32, fill="#FFFFFF", outline="#8BBFBD", width=4)
        hero = Image.open(HERO_IMG_PATH).convert("RGB")
        src_ratio = hero.width / hero.height
        dst_ratio = pw / ph
        if src_ratio > dst_ratio:
            nh = ph
            nw = int(nh * src_ratio)
        else:
            nw = pw
            nh = int(nw / src_ratio)
        hero_r = hero.resize((nw, nh), Image.Resampling.LANCZOS)
        cx, cy = (nw - pw) // 2, (nh - ph) // 2
        hero_c = hero_r.crop((cx, cy, cx + pw, cy + ph))

        mask_svg = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {pw} {ph}'><rect width='{pw}' height='{ph}' rx='28' fill='#FFF'/></svg>".encode()
        mpix = fitz.open(stream=mask_svg, filetype="svg")[0].get_pixmap(alpha=True)
        malpha = Image.frombytes("RGBA", (pw, ph), mpix.samples).split()[3]
        card.paste(hero_c, (px, py), malpha)

    card.save(os.path.join(PUBLIC_DIR, "aurasmile_og.jpg"), "JPEG", quality=92, optimize=True)


def write_vector_svgs(crest_d: str):
    """Writes transparent, theme-adaptive SVG tooth favicon (no enclosing square)."""
    teal = "#%02X%02X%02X" % read_tile_color()
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="{teal}" />
  <g transform="translate(-6, -6) scale(1.12)">
    <path fill-rule="evenodd" d="{crest_d}" fill="#FFFFFF" />
  </g>
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(svg)

    safari_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <g transform="translate(-6, -6) scale(1.12)">
    <path fill-rule="evenodd" d="{crest_d}" fill="#000000" />
  </g>
</svg>
"""
    with open(os.path.join(PUBLIC_DIR, "safari-pinned-tab.svg"), "w", encoding="utf-8") as f:
        f.write(safari_svg)


def main():
    crest_d = read_crest_path()

    # Pure transparent tooth emblem assets (zero square background)
    tooth_512 = make_tile(crest_d, size=512, scale=1.12, rounded=True)
    tooth_512.save(os.path.join(ASSETS_DIR, "logo_emblem.webp"), "WEBP", quality=92, method=6)
    tooth_512.save(os.path.join(PUBLIC_DIR, "logo_emblem.png"), "PNG")

    # Opaque platform touch/maskable icons (iOS black-fill prevention & Android maskable zone)
    apple_512 = make_solid_platform_badge(crest_d, size=512, scale=0.92)
    maskable_512 = make_solid_platform_badge(crest_d, size=512, scale=0.70)

    tile_512 = make_tile(crest_d, size=512, scale=1.12, rounded=True)
    tile_sq_512 = make_tile(crest_d, size=512, scale=1.0, rounded=False)

    sizes = {
        "icon-512x512.png": (tile_512, 512),
        "icon-192x192.png": (tile_512, 192),
        "favicon-144x144.png": (tile_512, 144),
        "favicon-120x120.png": (tile_512, 120),
        "favicon-96x96.png": (tile_512, 96),
        "favicon-48x48.png": (tile_512, 48),
        "favicon-32x32.png": (tile_512, 32),
        "favicon-16x16.png": (tile_512, 16),
        "mstile-150x150.png": (tile_sq_512, 150),
        "apple-touch-icon.png": (apple_512, 180),
        "icon-maskable-512x512.png": (maskable_512, 512),
    }

    for fname, (src_img, dim) in sizes.items():
        resized = src_img if dim == src_img.width else src_img.resize((dim, dim), Image.Resampling.LANCZOS)
        resized.save(os.path.join(PUBLIC_DIR, fname), "PNG")

    tile_512.save(
        os.path.join(PUBLIC_DIR, "favicon.ico"),
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )

    write_vector_svgs(crest_d)
    build_schema_brand_logo(crest_d)
    build_og_card(crest_d)
    print("Generated free-floating transparent tooth Aura Smile logos, favicons, and OG card in public/.")


if __name__ == "__main__":
    main()
