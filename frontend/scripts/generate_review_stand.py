"""A4 / A5 review stand for Aura Smile: Google and Yandex review QR codes.

Run from the frontend folder:  python scripts/generate_review_stand.py
Writes public/qr/aurasmile_review_stand_A4.{png,pdf} and _A5.{png,pdf}.
"""
import math
import os

import qrcode
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(BASE_DIR, "public", "qr")
LOGO_PATH = os.path.join(BASE_DIR, "public", "logo_emblem.png")
os.makedirs(OUT_DIR, exist_ok=True)

GOOGLE_URL = "https://g.page/r/CcqT4LRepNIsEBM/review"
YANDEX_URL = "https://yandex.uz/maps/org/aura_smile/157173425288/reviews/"
GOOGLE_RATING = "5.0 / 5.0"  # update when the rating changes

TEAL = "#3E817F"
TEAL_DARK = "#24504F"
TEAL_LIGHT = "#EEF7F6"
TEAL_LINE = "#CFE5E3"
INK = "#1F2D2C"
MUTED = "#5F7270"
GOOGLE_BLUE = "#1A73E8"
YANDEX_RED = "#E03A2F"
STAR = "#F5A623"
STAR_EDGE = "#D98A0B"


def font(size, bold=False):
    names = ["segoeuib.ttf", "arialbd.ttf"] if bold else ["segoeui.ttf", "arial.ttf"]
    for name in names:
        path = os.path.join("C:/Windows/Fonts", name)
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def star(draw, cx, cy, r, fill=STAR, outline=STAR_EDGE):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        d = r if i % 2 == 0 else r * 0.382
        pts.append((cx + d * math.cos(a), cy + d * math.sin(a)))
    draw.polygon(pts, fill=fill, outline=outline, width=2)


def star_row(draw, cx, cy, r, gap, fill=STAR, outline=STAR_EDGE):
    first = cx - 2 * gap
    for i in range(5):
        star(draw, first + i * gap, cy, r, fill, outline)


def qr_with_badge(url, letter, color, size=760):
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=16, border=1)
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color=TEAL_DARK, back_color="#FFFFFF").convert("RGBA")
    img = img.resize((size, size), Image.Resampling.NEAREST)
    d = ImageDraw.Draw(img)
    badge = int(size * 0.21)
    x0 = (size - badge) // 2
    d.ellipse([x0, x0, x0 + badge, x0 + badge], fill="#FFFFFF", outline="#E3E9E8", width=5)
    inner = int(badge * 0.74)
    xi = (size - inner) // 2
    d.ellipse([xi, xi, xi + inner, xi + inner], fill=color)
    d.text((size // 2, size // 2 + 2), letter, fill="#FFFFFF", font=font(int(inner * 0.66), True), anchor="mm")
    return img


def card(img, draw, x, y, w, h, *, title, subtitle, color, tint, url, letter, rating_line, button):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=36, fill="#FFFFFF", outline=color, width=6)
    draw.rounded_rectangle([x + 3, y + 3, x + w - 3, y + 170], radius=34, fill=tint)
    draw.rectangle([x + 3, y + 120, x + w - 3, y + 170], fill=tint)
    cx = x + w // 2
    draw.text((cx, y + 52), title, fill=color, font=font(58, True), anchor="mt")
    draw.text((cx, y + 122), subtitle, fill=MUTED, font=font(32), anchor="mt")

    ry = y + 240
    if rating_line:
        star_row(draw, cx - 120, ry, 24, 52)
        draw.text((cx + 40, ry), rating_line, fill=TEAL_DARK, font=font(44, True), anchor="lm")
    else:
        star_row(draw, cx, ry - 18, 22, 50, fill="#FFFFFF", outline=STAR)
        draw.text((cx, ry + 36), "Birinchi bo'lib baho bering!", fill=TEAL_DARK, font=font(36, True), anchor="mt")

    qr_size = 760
    qx = x + (w - qr_size) // 2
    qy = y + 350
    draw.rounded_rectangle([qx - 18, qy - 18, qx + qr_size + 18, qy + qr_size + 18], radius=24, outline="#E3E9E8", width=4)
    q = qr_with_badge(url, letter, color, qr_size)
    img.paste(q, (qx, qy), q)

    by = qy + qr_size + 70
    draw.rounded_rectangle([x + 110, by, x + w - 110, by + 120], radius=24, fill=color)
    draw.text((cx, by + 60), button, fill="#FFFFFF", font=font(44, True), anchor="mm")


def build(W=2480, H=3508):
    img = Image.new("RGBA", (W, H), "#FFFFFF")
    d = ImageDraw.Draw(img)

    d.rectangle([0, 0, W, 52], fill=TEAL_DARK)
    d.rectangle([0, 52, W, 66], fill=TEAL)
    d.rectangle([0, H - 52, W, H], fill=TEAL_DARK)
    d.rectangle([0, H - 66, W, H - 52], fill=TEAL)
    m = 80
    d.rounded_rectangle([m, m + 40, W - m, H - m - 40], radius=44, outline=TEAL_LINE, width=4)

    # Header
    y = 170
    if os.path.exists(LOGO_PATH):
        logo = Image.open(LOGO_PATH).convert("RGBA").resize((250, 250), Image.Resampling.LANCZOS)
        img.paste(logo, ((W - 250) // 2, y), logo)
    y += 275
    d.text((W // 2, y), "AURA SMILE", fill=TEAL_DARK, font=font(120, True), anchor="mt")
    y += 150
    d.text((W // 2, y), "STOMATOLOGIYA KLINIKASI  ·  JIZZAX  ·  24/7", fill=TEAL, font=font(46, True), anchor="mt")

    y += 110
    d.line([(W // 2 - 640, y), (W // 2 - 190, y)], fill=TEAL_LINE, width=4)
    d.line([(W // 2 + 190, y), (W // 2 + 640, y)], fill=TEAL_LINE, width=4)
    star_row(d, W // 2, y, 24, 62)

    y += 70
    d.rounded_rectangle([W // 2 - 980, y, W // 2 + 980, y + 230], radius=30, fill=TEAL_LIGHT, outline=TEAL_LINE, width=3)
    d.text((W // 2, y + 50), "Davolash yoqdimi? Fikringiz biz uchun muhim!", fill=TEAL_DARK, font=font(60, True), anchor="mt")
    d.text((W // 2, y + 140), "Понравился приём? Оставьте, пожалуйста, отзыв — это займёт минуту",
           fill=MUTED, font=font(40), anchor="mt")

    # Cards
    cy = y + 300
    cw, ch, gap = 1000, 1420, 100
    lx = (W - (cw * 2 + gap)) // 2
    card(img, d, lx, cy, cw, ch, title="Google Xaritalar", subtitle="Google Maps · Отзывы в Google",
         color=GOOGLE_BLUE, tint="#EEF4FE", url=GOOGLE_URL, letter="G",
         rating_line=GOOGLE_RATING, button="Google'da sharh qoldirish")
    card(img, d, lx + cw + gap, cy, cw, ch, title="Yandex Xaritalar", subtitle="Яндекс Карты · Отзывы",
         color=YANDEX_RED, tint="#FDF0EF", url=YANDEX_URL, letter="Я",
         rating_line=None, button="Yandex'da sharh qoldirish")

    # Three steps
    sy = cy + ch + 90
    d.text((W // 2, sy), "Qanday qilib?  ·  Как оставить отзыв?", fill=TEAL_DARK, font=font(50, True), anchor="mt")
    sy += 100
    steps = [
        ("1", "Telefon kamerasini", "QR-kodga qarating", "Наведите камеру на QR-код"),
        ("2", "Yulduzchalarni", "belgilang", "Выберите оценку"),
        ("3", "Bir-ikki so'z yozib,", "yuboring", "Напишите пару слов"),
    ]
    sw, sgap = 680, 60
    sx = (W - (sw * 3 + sgap * 2)) // 2
    for i, (num, l1, l2, ru) in enumerate(steps):
        x = sx + i * (sw + sgap)
        d.rounded_rectangle([x, sy, x + sw, sy + 300], radius=28, fill=TEAL_LIGHT, outline=TEAL_LINE, width=3)
        d.ellipse([x + 40, sy + 40, x + 140, sy + 140], fill=TEAL)
        d.text((x + 90, sy + 92), num, fill="#FFFFFF", font=font(58, True), anchor="mm")
        d.text((x + 170, sy + 62), l1, fill=INK, font=font(40, True), anchor="lt")
        d.text((x + 170, sy + 114), l2, fill=INK, font=font(40, True), anchor="lt")
        d.text((x + sw // 2, sy + 220), ru, fill=MUTED, font=font(34), anchor="mm")

    # Footer
    fy = sy + 380
    d.text((W // 2, fy), "Bizni tanlaganingiz uchun rahmat!  ·  Спасибо, что выбрали нас!",
           fill=TEAL_DARK, font=font(46, True), anchor="mt")
    fy += 95
    pills = ["Gavhar ko'chasi, 85", "+998 (95) 338-99-88", "aura-smile.uz"]
    pw = [620, 600, 480]
    total = sum(pw) + 2 * 50
    px = (W - total) // 2
    for text, w in zip(pills, pw):
        d.rounded_rectangle([px, fy, px + w, fy + 90], radius=45, fill="#FFFFFF", outline=TEAL_LINE, width=3)
        d.text((px + w // 2, fy + 45), text, fill=INK, font=font(40, True), anchor="mm")
        px += w + 50

    return img.convert("RGB")


def main():
    a4 = build()
    a4.save(os.path.join(OUT_DIR, "aurasmile_review_stand_A4.png"), "PNG", dpi=(300, 300))
    a4.save(os.path.join(OUT_DIR, "aurasmile_review_stand_A4.pdf"), "PDF", resolution=300.0)
    a5 = a4.resize((1748, 2480), Image.Resampling.LANCZOS)
    a5.save(os.path.join(OUT_DIR, "aurasmile_review_stand_A5.png"), "PNG", dpi=(300, 300))
    a5.save(os.path.join(OUT_DIR, "aurasmile_review_stand_A5.pdf"), "PDF", resolution=300.0)
    print("Saved A4 and A5 review stands to", OUT_DIR)


if __name__ == "__main__":
    main()
