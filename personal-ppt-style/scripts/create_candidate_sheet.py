"""Create a labeled contact sheet from exported slide PNGs.

Usage:
  python create_candidate_sheet.py --out out.png --item L01=path/to/slide.png --item L02=...
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def parse_item(raw: str) -> tuple[str, Path]:
    if "=" not in raw:
        raise ValueError(f"Item must use LABEL=PATH format: {raw}")
    label, path = raw.split("=", 1)
    return label.strip(), Path(path)


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\msyh.ttc",
        r"C:\Windows\Fonts\arial.ttf",
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def fit_image(img: Image.Image, width: int, height: int) -> Image.Image:
    img = img.convert("RGB")
    ratio = min(width / img.width, height / img.height)
    new_size = (round(img.width * ratio), round(img.height * ratio))
    resized = img.resize(new_size, Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (width, height), "white")
    x = (width - resized.width) // 2
    y = (height - resized.height) // 2
    canvas.paste(resized, (x, y))
    return canvas


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", required=True)
    parser.add_argument("--cols", type=int, default=2)
    parser.add_argument("--thumb-width", type=int, default=720)
    parser.add_argument("--thumb-height", type=int, default=405)
    parser.add_argument("--item", action="append", required=True)
    args = parser.parse_args()

    items = [parse_item(raw) for raw in args.item]
    label_font = load_font(32)
    note_font = load_font(18)

    label_h = 56
    pad = 24
    cell_w = args.thumb_width + pad * 2
    cell_h = args.thumb_height + label_h + pad * 2
    rows = (len(items) + args.cols - 1) // args.cols
    sheet = Image.new("RGB", (cell_w * args.cols, cell_h * rows), (245, 245, 245))
    draw = ImageDraw.Draw(sheet)

    for index, (label, path) in enumerate(items):
        if not path.exists():
            raise FileNotFoundError(path)
        row, col = divmod(index, args.cols)
        x0 = col * cell_w
        y0 = row * cell_h
        slide = fit_image(Image.open(path), args.thumb_width, args.thumb_height)
        sheet.paste(slide, (x0 + pad, y0 + pad + label_h))

        badge_x = x0 + pad
        badge_y = y0 + pad
        draw.rounded_rectangle(
            [badge_x, badge_y, badge_x + 90, badge_y + 38],
            radius=8,
            fill=(192, 0, 0),
        )
        draw.text((badge_x + 16, badge_y + 2), label, font=label_font, fill="white")
        draw.text((badge_x + 108, badge_y + 8), path.parent.name, font=note_font, fill=(40, 40, 40))

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)


if __name__ == "__main__":
    main()
