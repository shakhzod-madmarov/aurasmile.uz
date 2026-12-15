import os
import qrcode
from PIL import Image, ImageDraw, ImageFont
import fitz

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EMBLEM_PATH = os.path.join(BASE_DIR, "src", "assets", "logo_emblem.webp")
QR_DIR = os.path.join(BASE_DIR, "public", "qr")
os.makedirs(QR_DIR, exist_ok=True)


def load_font(size: int, bold: bool = False, serif_italic: bool = False):
    if serif_italic:
        for path in [r"C:\Windows\Fonts\georgiai.ttf", r"C:\Windows\Fonts\timesi.ttf"]:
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


def build_qr_png(url: str, out_path: str, fill_color="#17120D", back_color="#FFFFFF", size=640):
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=14,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color=fill_color, back_color=back_color).convert("RGBA")
    img = img.resize((size, size), Image.Resampling.NEAREST)

    if os.path.exists(EMBLEM_PATH):
        emblem = Image.open(EMBLEM_PATH).convert("RGBA")
        logo_size = int(size * 0.22)
        emblem = emblem.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
        bg_pad = 12
        badge_box = logo_size + bg_pad * 2
        bx = (size - badge_box) // 2
        draw = ImageDraw.Draw(img)
        draw.rounded_rectangle(
            [(bx, bx), (bx + badge_box, bx + badge_box)],
            radius=20,
            fill=(255, 255, 255, 255),
            outline=(71, 141, 139, 255),
            width=4,
        )
        img.paste(emblem, (bx + bg_pad, bx + bg_pad), emblem)

    img.convert("RGB").save(out_path, "PNG")


def build_stand_poster():
    # A5 300 DPI classic-modern 4-swatch Aura Smile desk stand
    W, H = 1748, 2480
    card = Image.new("RGB", (W, H), "#FFFCF4")
    draw = ImageDraw.Draw(card)

    # Dark coastal teal header matching Logo variant="dark" + 5-swatch stripe
    draw.rectangle([(0, 0), (W, 424)], fill="#132929")
    swatches = ["#478D8B", "#ABE0F0", "#FFEE91", "#F5C857", "#E2852E"]
    seg = W // len(swatches)
    for i, col in enumerate(swatches):
        draw.rectangle([(i * seg, 424), ((i + 1) * seg if i < len(swatches) - 1 else W, 442)], fill=col)

    f_brand = load_font(74, bold=True)
    if os.path.exists(r"C:\Windows\Fonts\ARLRDBD.TTF"):
        f_brand = ImageFont.truetype(r"C:\Windows\Fonts\ARLRDBD.TTF", 74)
    f_sub = load_font(30, bold=True)
    f_title = load_font(66, bold=True)
    f_accent = load_font(66, bold=True)
    f_body = load_font(38, bold=False)
    f_small = load_font(32, bold=True)
    f_cta = load_font(42, bold=True)

    if os.path.exists(EMBLEM_PATH):
        emb = Image.open(EMBLEM_PATH).convert("RGBA").resize((164, 164), Image.Resampling.LANCZOS)
        # Tint free-floating tooth emblem into bright aqua-mist (#A7D7D5) over #132929 header
        alpha = emb.split()[3]
        tinted = Image.new("RGBA", emb.size, (167, 215, 213, 255))
        emb_light = Image.new("RGBA", emb.size, (0, 0, 0, 0))
        emb_light.paste(tinted, (0, 0), alpha)
        card.paste(emb_light, (126, 130), emb_light)

    draw.text((330, 146), "AURA SMILE", font=f_brand, fill="#A7D7D5")
    draw.text((332, 240), "STOMATOLOGIYA KLINIKASI • JIZZAX 24/7", font=f_sub, fill="#E2EFEF")

    # Unified geometric headline
    draw.text((130, 540), "Fikringiz va bahoingiz", font=f_title, fill="#231A12")
    draw.text((130, 625), "biz uchun qadrli", font=f_accent, fill="#C56816")
    draw.text((130, 735), "Yandex Xaritada sharh qoldiring yoki 24/7 onlayn qabulga yoziling:", font=f_body, fill="#5D5043")

    qr_left = Image.open(os.path.join(QR_DIR, "qr_feedback.png")).resize((580, 580))
    qr_right = Image.open(os.path.join(QR_DIR, "qr_booking.png")).resize((580, 580))

    draw.rounded_rectangle([(130, 880), (835, 1745)], radius=32, fill="#FFFFFF", outline="#E2852E", width=4)
    card.paste(qr_left, (192, 935))
    draw.text((248, 1565), "YANDEX SHARH", font=f_cta, fill="#231A12")
    draw.text((262, 1626), "aura-smile.uz/baho", font=f_small, fill="#C56816")

    draw.rounded_rectangle([(913, 880), (1618, 1745)], radius=32, fill="#FFFFFF", outline="#ABE0F0", width=4)
    card.paste(qr_right, (975, 935))
    draw.text((1045, 1565), "24/7 QABUL", font=f_cta, fill="#231A12")
    draw.text((1048, 1626), "aura-smile.uz/qabul", font=f_small, fill="#C56816")

    draw.rounded_rectangle([(130, 1875), (1618, 2320)], radius=32, fill="#FFF8D8", outline="#F5C857", width=4)
    draw.text((190, 1940), "+998 (95) 338-99-88   •   +998 (97) 646-93-03", font=f_cta, fill="#231A12")
    draw.text((190, 2028), "Jizzax sh., Toshloq MFY, Gavhar ko'chasi, 85-uy", font=f_body, fill="#5D5043")
    draw.text((190, 2110), "Telegram: @Jizzaxstoma   •   Instagram: @aura_smile.uz", font=f_small, fill="#C56816")
    draw.text((190, 2195), "Har kuni 24/7 (tunu-kun xizmat)", font=f_sub, fill="#231A12")

    a5_png = os.path.join(QR_DIR, "aurasmile_stand_a5.png")
    card.save(a5_png, "PNG")

    pdf_path = os.path.join(QR_DIR, "aurasmile_stand_a4.pdf")
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    page.insert_image(fitz.Rect(24, 24, 571, 818), filename=a5_png, keep_proportion=True)
    doc.save(pdf_path)
    doc.close()


def main():
    targets = {
        "qr_website.png": "https://aura-smile.uz/",
        "qr_booking.png": "https://aura-smile.uz/qabul/",
        "qr_feedback.png": "https://aura-smile.uz/baho/",
        "qr_telegram.png": "https://t.me/Jizzaxstoma",
        "qr_instagram.png": "https://www.instagram.com/aura_smile.uz/",
        "qr_yandex_reviews.png": "https://yandex.uz/maps/org/aura_smile/157173425288/reviews/",
    }
    for fname, url in targets.items():
        build_qr_png(url, os.path.join(QR_DIR, fname))

    build_stand_poster()
    print("Generated classic-modern Aura Smile QR stands in public/qr/.")


if __name__ == "__main__":
    main()
