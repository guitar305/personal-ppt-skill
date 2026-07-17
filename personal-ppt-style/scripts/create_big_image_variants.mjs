import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const outDir = process.argv[2];
const assetDir = process.argv[3];
if (!outDir || !assetDir) throw new Error("Pass output and asset directories.");

const C = {
  red: "#D7000F",
  black: "#111111",
  darkGray: "#414141",
  midGray: "#737373",
  gray: "#DCDCDC",
  lightGray: "#F5F5F5",
  white: "#FFFFFF",
};

async function imageBytes(name) {
  const bytes = await fs.readFile(path.join(assetDir, name));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

function box(slide, name, left, top, width, height, fill, line = fill) {
  return slide.shapes.add({
    geometry: "rect",
    name,
    position: { left, top, width, height },
    fill,
    line: { style: "solid", fill: line, width: line === "none" ? 0 : 1 },
  });
}

function text(slide, name, value, left, top, width, height, size = 18, color = C.black, bold = false, align = "left") {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = { fontFace: "Microsoft YaHei", fontSize: size, color, bold, alignment: align };
  return shape;
}

function header(slide, title, code) {
  box(slide, "header", 0, 0, 960, 82, C.red);
  text(slide, "code", code, 44, 17, 250, 16, 10, C.white, true);
  text(slide, "title", title, 44, 40, 830, 28, 22, C.white, true);
}

function footer(slide, usage, number) {
  text(slide, "usage", usage, 44, 500, 610, 14, 9, C.midGray);
  box(slide, "footer-rule", 815, 508, 38, 2, C.red);
  text(slide, "number", `I${String(number).padStart(2, "0")}`, 866, 499, 48, 15, 9, C.midGray, false, "right");
}

const [workshop, product, service] = await Promise.all([
  imageBytes("big-image-workshop-v1.png"),
  imageBytes("big-image-digital-product-v1.png"),
  imageBytes("big-image-service-v1.png"),
]);

const deck = Presentation.create({ slideSize: { width: 960, height: 540 } });

// I01: left insight, right evidence image
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "统一目标与数据口径，协同才能从讨论走向落地", "I01 / INSIGHT + IMAGE");
  text(slide, "eyebrow", "核心观点", 60, 142, 110, 18, 11, C.red, true);
  text(slide, "statement", "用同一套数据\n推动团队做出同一套动作", 60, 178, 370, 82, 30, C.black, true);
  box(slide, "statement-rule", 60, 280, 44, 3, C.red);
  const bullets = [
    ["01", "先对齐关键目标", "明确优先级与取舍标准"],
    ["02", "再复用有效机制", "让方案能从试点走向规模"],
    ["03", "用数据持续校准", "把阶段复盘变成行动闭环"],
  ];
  bullets.forEach(([index, title, body], i) => {
    const y = 320 + i * 47;
    text(slide, `bullet-${i}-index`, index, 58, y, 32, 16, 10, C.red, true, "center");
    text(slide, `bullet-${i}-title`, title, 100, y - 1, 180, 18, 12, C.black, true);
    text(slide, `bullet-${i}-body`, body, 100, y + 19, 260, 15, 10, C.midGray);
  });
  slide.images.add({
    blob: workshop,
    contentType: "image/png",
    alt: "团队围绕数据看板讨论项目推进",
    fit: "cover",
    crop: { left: 0.12, top: 0, right: 0, bottom: 0 },
    position: { left: 488, top: 112, width: 420, height: 350 },
  });
  footer(slide, "适合方案开场、项目推进理念、团队协同主题。", 1);
}

// I02: image-led page with a concise takeaway band
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "把业务动作沉淀为可观测、可复用的数字化能力", "I02 / IMAGE-LED TAKEAWAY");
  slide.images.add({
    blob: product,
    contentType: "image/png",
    alt: "使用数字化业务看板进行分析",
    fit: "cover",
    position: { left: 44, top: 106, width: 872, height: 274 },
  });
  box(slide, "takeaway-band", 44, 400, 872, 66, C.lightGray, C.lightGray);
  text(slide, "takeaway-label", "关键判断", 70, 418, 90, 17, 11, C.red, true);
  text(slide, "takeaway-statement", "不是增加一个系统入口，而是让每一步业务动作都可以被看见、被衡量、被优化。", 70, 444, 800, 18, 15, C.black, true);
  footer(slide, "适合产品价值、数字化能力、成果展示、培训关键概念。", 2);
}

// I03: bold red statement with editorial service image
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "服务体验的价值，最终取决于客户是否感到清晰与安心", "I03 / RED STATEMENT + IMAGE");
  slide.images.add({
    blob: service,
    contentType: "image/png",
    alt: "客户与服务人员共同查看数字化服务内容",
    fit: "cover",
    crop: { left: 0.18, top: 0, right: 0, bottom: 0 },
    position: { left: 44, top: 112, width: 452, height: 350 },
  });
  box(slide, "statement-panel", 530, 112, 386, 350, C.red, C.red);
  text(slide, "panel-kicker", "用户视角", 564, 154, 110, 17, 11, C.white, true);
  text(slide, "panel-statement", "复杂流程\n也要让客户\n一眼看懂", 564, 197, 290, 116, 31, C.white, true);
  box(slide, "panel-rule", 564, 334, 44, 3, C.white);
  text(slide, "panel-body", "用清晰的引导、可解释的结果和及时反馈，把专业能力转化为可信赖的服务体验。", 564, 360, 286, 48, 12, C.white);
  footer(slide, "适合客户价值、服务理念、培训开场、体验升级主题。", 3);
}

await fs.mkdir(outDir, { recursive: true });
for (const [index, slide] of deck.slides.items.entries()) {
  await writeBlob(path.join(outDir, `big-image-variant-${index + 1}.png`), await deck.export({ slide, format: "png", scale: 2 }));
  await fs.writeFile(path.join(outDir, `big-image-variant-${index + 1}.layout.json`), await (await slide.export({ format: "layout" })).text());
}
await writeBlob(path.join(outDir, "big-image-candidates.webp"), await deck.export({ format: "webp", montage: true, scale: 1 }));
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(path.join(outDir, "big-image-variants.pptx"));
