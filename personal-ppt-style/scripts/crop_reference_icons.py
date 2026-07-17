from pathlib import Path

from PIL import Image


ROOT = Path("D:/MyAiProject/Codex/myPPTSkill/personal-ppt-style")
OUT = ROOT / "work/basic-content-variants-icons"

SOURCES = [
    (
        "B03",
        ROOT / "work/content-candidates/B03.png",
        [(445, 222), (645, 222), (845, 222), (1045, 222)],
    ),
    (
        "B09",
        ROOT / "work/content-candidates/B09.png",
        [(216, 238), (428, 238), (640, 238), (852, 238), (1064, 238)],
    ),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for prefix, path, centers in SOURCES:
        img = Image.open(path).convert("RGBA")
        for index, (cx, cy) in enumerate(centers, 1):
            crop = img.crop((cx - 52, cy - 52, cx + 52, cy + 52))
            crop.save(OUT / f"{prefix}-icon-{index}.png")
    print(f"Saved icons to {OUT}")


if __name__ == "__main__":
    main()
