import argparse
import collections
import json
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

from pptx import Presentation

NS = {
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
}


def clean_text(value):
    return re.sub(r"\s+", " ", value or "").strip()


def iter_text_runs(shape):
    if not getattr(shape, "has_text_frame", False):
        return
    for paragraph in shape.text_frame.paragraphs:
        for run in paragraph.runs:
            text = clean_text(run.text)
            if text:
                yield text, run.font


def theme_info(path):
    colors = []
    fonts = []
    with zipfile.ZipFile(path) as zf:
        theme_names = [n for n in zf.namelist() if n.startswith("ppt/theme/theme") and n.endswith(".xml")]
        for name in theme_names:
            root = ET.fromstring(zf.read(name))
            for node in root.findall(".//a:srgbClr", NS):
                val = node.attrib.get("val")
                if val:
                    colors.append("#" + val.upper())
            for node in root.findall(".//a:latin", NS):
                typeface = node.attrib.get("typeface")
                if typeface:
                    fonts.append(typeface)
            for node in root.findall(".//a:ea", NS):
                typeface = node.attrib.get("typeface")
                if typeface:
                    fonts.append(typeface)
    return {
        "theme_colors": list(dict.fromkeys(colors))[:24],
        "theme_fonts": list(dict.fromkeys(fonts))[:16],
    }


def color_to_hex(color):
    try:
        rgb = color.rgb
    except Exception:
        rgb = None
    return f"#{rgb}" if rgb else None


def analyze_deck(path):
    prs = Presentation(path)
    width = prs.slide_width / 914400
    height = prs.slide_height / 914400
    text_lengths = []
    fonts = collections.Counter()
    font_sizes = collections.Counter()
    font_colors = collections.Counter()
    fill_colors = collections.Counter()
    sample_titles = []
    slides_with_pictures = 0
    slides_with_tables = 0
    shapes_per_slide = []

    for slide in prs.slides:
        text_on_slide = []
        picture_count = 0
        table_count = 0
        shapes_per_slide.append(len(slide.shapes))
        for shape in slide.shapes:
            if getattr(shape, "shape_type", None) == 13:
                picture_count += 1
            if getattr(shape, "has_table", False):
                table_count += 1
            try:
                fill = shape.fill
                if fill and fill.fore_color:
                    hex_color = color_to_hex(fill.fore_color)
                    if hex_color:
                        fill_colors[hex_color] += 1
            except Exception:
                pass
            for text, font in iter_text_runs(shape):
                text_on_slide.append(text)
                if font.name:
                    fonts[font.name] += 1
                if font.size:
                    font_sizes[int(font.size.pt)] += 1
                hex_color = color_to_hex(font.color)
                if hex_color:
                    font_colors[hex_color] += 1
        merged = clean_text(" ".join(text_on_slide))
        text_lengths.append(len(merged))
        if picture_count:
            slides_with_pictures += 1
        if table_count:
            slides_with_tables += 1
        if text_on_slide:
            sample_titles.append(text_on_slide[0][:80])

    theme = theme_info(path)
    return {
        "file": str(path),
        "slide_count": len(prs.slides),
        "size_inches": [round(width, 2), round(height, 2)],
        "aspect_ratio": round(width / height, 3) if height else None,
        "theme_fonts": theme["theme_fonts"],
        "theme_colors": theme["theme_colors"],
        "top_run_fonts": fonts.most_common(12),
        "top_font_sizes_pt": font_sizes.most_common(12),
        "top_font_colors": font_colors.most_common(12),
        "top_fill_colors": fill_colors.most_common(12),
        "avg_text_chars_per_slide": round(sum(text_lengths) / len(text_lengths), 1) if text_lengths else 0,
        "max_text_chars_on_slide": max(text_lengths) if text_lengths else 0,
        "avg_shapes_per_slide": round(sum(shapes_per_slide) / len(shapes_per_slide), 1) if shapes_per_slide else 0,
        "slides_with_pictures": slides_with_pictures,
        "slides_with_tables": slides_with_tables,
        "sample_first_text": sample_titles[:12],
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("examples_dir", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()

    decks = sorted(args.examples_dir.glob("*.pptx"))
    result = {
        "examples_dir": str(args.examples_dir),
        "deck_count": len(decks),
        "decks": [analyze_deck(path) for path in decks],
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {args.out}")


if __name__ == "__main__":
    main()
