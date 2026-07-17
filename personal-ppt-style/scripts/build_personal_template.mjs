import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, Presentation, PresentationFile } from "@oai/artifact-tool";

const root = process.argv[2];
const outPath = process.argv[3];
const previewDir = process.argv[4];
if (!root || !outPath || !previewDir) {
  throw new Error("Pass project root, PPTX output path, and preview directory.");
}

const source = (...parts) => path.join(root, ...parts);

const sources = [
  { path: source("assets", "examples", "好买零售交易系统简介.pptx"), slides: [0] },
  { path: source("work", "agenda-variants-no-underlines", "agenda-variants-no-underlines.pptx"), slides: [0, 1] },
  { path: source("work", "section-agenda-highlight-both-styles", "section-agenda-highlight-both-styles.pptx"), slides: [0, 1] },
  { path: source("work", "executive-summary-variants", "executive-summary-variants.pptx"), slides: [0, 1, 2, 3] },
  { path: source("work", "basic-content-variants", "basic-content-variants.pptx"), slides: [0, 1, 2, 3] },
  { path: source("work", "basic-content-variants-icons", "basic-content-variants-icons-revised.pptx"), slides: [0, 1] },
  { path: source("work", "big-image-variants", "big-image-variants.pptx"), slides: [0, 1, 2] },
  { path: source("work", "timeline-variants", "timeline-variants.pptx"), slides: [0, 1, 2, 3, 4] },
  { path: source("work", "data-chart-variants", "data-chart-variants.pptx"), slides: [0, 1, 2, 3, 4, 5] },
  { path: source("assets", "examples", "公募基金基础交易业务介绍.pptx"), slides: [4, 17, 7, 8, 13, 14, 15, 6, 10, 11, 12, 16] },
  { path: source("assets", "examples", "好买自有投顾系统建设规划.pptx"), slides: [8, 9, 10] },
  { path: source("assets", "examples", "好买零售交易系统简介.pptx"), slides: [2, 6, 7, 8] },
];

function appendUnique(target, incoming) {
  const seen = new Set(target.map((item) => item?.id).filter(Boolean));
  for (const item of incoming) {
    if (!item?.id || !seen.has(item.id)) {
      target.push(item);
      if (item?.id) seen.add(item.id);
    }
  }
}

function normalizeBounds(value) {
  if (!value || typeof value !== "object") return;
  if (value.bbox && typeof value.bbox === "object") {
    const box = value.bbox;
    if (typeof box.widthEmu === "number" && box.widthEmu < 0) {
      box.xEmu += box.widthEmu;
      box.widthEmu = Math.abs(box.widthEmu);
    }
    if (typeof box.heightEmu === "number" && box.heightEmu < 0) {
      box.yEmu += box.heightEmu;
      box.heightEmu = Math.abs(box.heightEmu);
    }
  }
  for (const child of Object.values(value)) normalizeBounds(child);
}

let merged;
for (const entry of sources) {
  const imported = await PresentationFile.importPptx(await FileBlob.load(entry.path));
  const proto = imported.toProto();
  if (!merged) {
    merged = structuredClone(proto);
    merged.slides = [];
    for (const key of ["layouts", "charts", "images", "contentReferences", "fonts", "textStyles", "people", "threads"]) {
      merged[key] = [];
    }
  }

  for (const slideIndex of entry.slides) {
    const slide = proto.slides[slideIndex];
    if (!slide) throw new Error(`Slide ${slideIndex + 1} is missing from ${entry.path}`);
    const clonedSlide = structuredClone(slide);
    normalizeBounds(clonedSlide.elements);
    merged.slides.push(clonedSlide);
  }

  for (const key of ["layouts", "charts", "images", "contentReferences", "fonts", "textStyles", "people", "threads"]) {
    appendUnique(merged[key], proto[key] ?? []);
  }
}

const closingSource = await PresentationFile.importPptx(
  await FileBlob.load(source("assets", "examples", "好买零售交易系统简介.pptx")),
);
const closingProto = closingSource.toProto();
const closingSlide = structuredClone(closingProto.slides[9]);
normalizeBounds(closingSlide.elements);
merged.slides.push(closingSlide);
for (const key of ["layouts", "charts", "images", "contentReferences", "fonts", "textStyles", "people", "threads"]) {
  appendUnique(merged[key], closingProto[key] ?? []);
}

merged.id = "personal-ppt-style-template";
merged.slides.forEach((slide, index) => {
  slide.index = index;
});

const deck = Presentation.load(merged);
await fs.mkdir(previewDir, { recursive: true });
for (const [index, slide] of deck.slides.items.entries()) {
  const preview = await deck.export({ slide, format: "png", scale: 1 });
  await fs.writeFile(path.join(previewDir, `slide-${String(index + 1).padStart(2, "0")}.png`), new Uint8Array(await preview.arrayBuffer()));
}
const montage = await deck.export({ format: "webp", montage: true, scale: 1 });
await fs.writeFile(path.join(previewDir, "template-montage.webp"), new Uint8Array(await montage.arrayBuffer()));
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(outPath);
console.log(JSON.stringify({ slideCount: deck.slides.items.length, outPath, previewDir }));
