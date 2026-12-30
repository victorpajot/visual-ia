"""Dessine les images de l'accueil (public/home/*.webp) : des champs de pixels, comme les images des leçons.

    pip install numpy pillow fonttools brotli
    python tools/home-images/draw.py public/home

 - banniere : du bruit à gauche, Ball et Crate qui s'en dégagent à droite ;
 - partie-1 : Ball en 8 x 8 pixels, le pixel que lit la règle de la leçon 2 est entouré ;
 - partie-2 : une légende découpée en tokens, et le token suivant à prédire ;
 - partie-3 : la même image, de moins en moins bruitée ;
 - quiz : la courbe de l'oubli, relevée par chaque rappel.
"""

import io
import sys
from pathlib import Path

import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
INK, INK_2, INK_3 = (14, 16, 32), (21, 26, 48), (29, 35, 64)
TEXT, GOLD, SKY, TURQUOISE, MUTED = (242, 236, 216), (242, 201, 76), (143, 211, 255), (79, 216, 207), (169, 172, 200)
SCALE = 2


def mix(a, b, t):
    return tuple(round(x + (y - x) * float(np.clip(t, 0, 1))) for x, y in zip(a, b))


def font(size, name="lato-latin-700.woff2"):
    data = TTFont(ROOT / "public" / "fonts" / name)
    data.flavor = None
    buffer = io.BytesIO()
    data.save(buffer)
    buffer.seek(0)
    return ImageFont.truetype(buffer, size)


def canvas(width, height, color=INK):
    image = Image.new("RGB", (width * SCALE, height * SCALE), color)
    return image, ImageDraw.Draw(image)


def cell(draw, x, y, size, color, gap=1.5, radius=3):
    box = [(x + gap) * SCALE, (y + gap) * SCALE, (x + size - gap) * SCALE, (y + size - gap) * SCALE]
    draw.rounded_rectangle(box, radius * SCALE, fill=color)


def save(image, name, out):
    small = image.resize((image.width // SCALE, image.height // SCALE), Image.LANCZOS)
    small.save(out / f"{name}.webp", quality=88, method=6)


def ball(x, y, cx, cy, radius):
    """L'éclairement d'une sphère vue de face (Lambert), et ce qu'elle couvre."""
    dx, dy = (x - cx) / radius, (y - cy) / radius
    inside = np.clip((1 - np.hypot(dx, dy)) * radius + 0.5, 0, 1)
    dz = np.sqrt(np.clip(1 - dx**2 - dy**2, 0, 1))
    return 0.18 + 0.82 * np.clip(-0.5 * dx - 0.62 * dy + 0.6 * dz, 0, 1), inside


def banner(out):
    image, draw = canvas(1920, 800)
    rng = np.random.default_rng(4)
    size = 32
    rows, columns = 25, 60
    y, x = np.mgrid[:rows, :columns] + 0.5
    noise = rng.random((rows, columns))
    calm = np.clip((x - 22) / 17, 0, 1) ** 1.3
    light, inside = ball(x, y, 41, 12.5, 7.2)
    crate = (abs(x - 53) < 4.5) & (abs(y - 14.7) < 4.5)
    for r in range(rows):
        for c in range(columns):
            clean = mix(INK, INK_3, 0.35)
            if inside[r, c] > 0:
                clean = mix(clean, mix((60, 38, 10), GOLD, light[r, c]), inside[r, c])
            if crate[r, c]:
                edge = 0.62 if r + c < 62 else 0.42
                clean = mix((16, 40, 66), SKY, edge + 0.06 * ((r + c) % 2))
            grain = mix(INK, mix(SKY, GOLD, rng.random()), 0.05 + 0.62 * noise[r, c] ** 2)
            cell(draw, c * size, r * size, size, mix(grain, clean, calm[r, c]))
    save(image, "banniere", out)


def pixels(draw, values, x0, y0, size, gap=1.5):
    for (r, c), v in np.ndenumerate(values):
        cell(draw, x0 + c * size, y0 + r * size, size, mix(INK_2, TEXT, v), gap, 3)


BALL = np.array([[0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 5, 9, 9, 5, 0, 0], [0, 5, 9, 9, 9, 9, 5, 0], [0, 9, 9, 9, 9, 9, 9, 0]])
BALL = np.vstack([BALL, BALL[::-1]]) / 9


def part_1(out):
    image, draw = canvas(640, 400)
    size, x0, y0 = 45, 140, 20
    pixels(draw, BALL, x0, y0, size)
    x, y = x0 + size, y0 + size
    draw.rounded_rectangle([x * SCALE, y * SCALE, (x + size) * SCALE, (y + size) * SCALE], 5 * SCALE, outline=SKY, width=5 * SCALE)
    save(image, "partie-1", out)


def part_2(out):
    image, draw = canvas(640, 400)
    face = font(46 * SCALE)
    lines = [["a", "dark", "ball"], ["on", "a", "light", None]]
    for k, words in enumerate(lines):
        widths = [120 if w is None else draw.textlength(w, font=face) / SCALE + 44 for w in words]
        x = (640 - sum(widths) - 14 * (len(words) - 1)) / 2
        y = 96 + k * 112
        for word, width in zip(words, widths):
            box = [x * SCALE, y * SCALE, (x + width) * SCALE, (y + 84) * SCALE]
            if word is None:
                draw.rounded_rectangle(box, 14 * SCALE, outline=GOLD, width=4 * SCALE)
                draw.text(((x + width / 2) * SCALE, (y + 42) * SCALE), "?", font=face, fill=GOLD, anchor="mm")
            else:
                draw.rounded_rectangle(box, 14 * SCALE, fill=mix(INK, TURQUOISE, 0.22), outline=mix(INK, TURQUOISE, 0.75), width=2 * SCALE)
                draw.text(((x + width / 2) * SCALE, (y + 42) * SCALE), word, font=face, fill=TURQUOISE, anchor="mm")
            x += width + 14
    save(image, "partie-2", out)


def part_3(out):
    image, draw = canvas(640, 400)
    noise = np.random.default_rng(11).random((8, 8))
    size = 23
    for k, keep in enumerate([0, 0.35, 0.7, 1]):
        x0 = 118 + (k % 2) * (8 * size + 36)
        y0 = 8 + (k // 2) * (8 * size + 16)
        pixels(draw, BALL * keep + noise * (1 - keep), x0, y0, size, 1)
    save(image, "partie-3", out)


def quiz(out):
    image, draw = canvas(640, 400)
    draw.line([(60 * SCALE, 60 * SCALE), (60 * SCALE, 330 * SCALE), (590 * SCALE, 330 * SCALE)], fill=MUTED, width=2 * SCALE)
    stops = [70, 130, 225, 370, 585]
    decay = [2.0, 1.25, 0.85, 0.5]
    for (a, b), speed in zip(zip(stops, stops[1:]), decay):
        t = np.linspace(0, 1, 60)
        points = [((a + (b - a) * u) * SCALE, (330 - 250 * np.exp(-speed * 0.55 * u)) * SCALE) for u in t]
        draw.line(points, fill=GOLD, width=6 * SCALE, joint="curve")
        if b != stops[-1]:
            draw.line([points[-1], (b * SCALE, 80 * SCALE)], fill=mix(INK, SKY, 0.6), width=3 * SCALE)
        draw.ellipse([(a - 10) * SCALE, 70 * SCALE, (a + 10) * SCALE, 90 * SCALE], fill=SKY)
    save(image, "quiz", out)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    for draw_image in (banner, part_1, part_2, part_3, quiz):
        draw_image(folder)
