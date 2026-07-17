import argparse
import json
from pathlib import Path

from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE


def clean(value):
    return " ".join((value or "").split())


def read_shape(shape, values):
    if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
        for child in shape.shapes:
            read_shape(child, values)
        return

    if getattr(shape, "has_text_frame", False):
        text = clean(shape.text)
        if text:
            values.append(text)

    if getattr(shape, "has_table", False):
        for row in shape.table.rows:
            cells = [clean(cell.text) for cell in row.cells]
            if any(cells):
                values.append(" | ".join(cells))


def extract(path):
    presentation = Presentation(path)
    slides = []
    for index, slide in enumerate(presentation.slides, start=1):
        values = []
        for shape in slide.shapes:
            read_shape(shape, values)
        slides.append({"slide": index, "text": values})
    return {"file": str(path), "slide_count": len(slides), "slides": slides}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("inputs", nargs="+", type=Path)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args()

    result = {"decks": [extract(path) for path in args.inputs]}
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {args.out}")


if __name__ == "__main__":
    main()
