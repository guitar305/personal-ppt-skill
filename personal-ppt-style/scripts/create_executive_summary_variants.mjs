import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const outDir = process.argv[2];
if (!outDir) throw new Error("Pass an output directory.");

const C = {
  red: "#D7000F",
  black: "#111111",
  darkGray: "#414141",
  midGray: "#737373",
  gray: "#DCDCDC",
  lightGray: "#F5F5F5",
  paleRed: "#FFF5F5",
  white: "#FFFFFF",
};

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
  text(slide, "code", code, 44, 17, 260, 16, 10, C.white, true);
  text(slide, "title", title, 44, 40, 830, 28, 22, C.white, true);
}

function footer(slide, usage, number) {
  text(slide, "usage", usage, 44, 500, 640, 14, 9, C.midGray);
  box(slide, "footer-rule", 815, 508, 38, 2, C.red);
  text(slide, "number", `E${String(number).padStart(2, "0")}`, 866, 499, 48, 15, 9, C.midGray, false, "right");
}

function summaryRow(slide, index, titleValue, body, y, emphasize = false) {
  text(slide, `row-${index}-no`, index, 64, y + 2, 34, 18, 11, C.red, true);
  text(slide, `row-${index}-title`, titleValue, 118, y, 250, 20, 15, emphasize ? C.red : C.black, true);
  text(slide, `row-${index}-body`, body, 118, y + 28, 520, 18, 11, C.midGray);
  box(slide, `row-${index}-rule`, 118, y + 56, 520, 1, C.gray);
}

const deck = Presentation.create({ slideSize: { width: 960, height: 540 } });

// E01: conclusion plus three executive takeaways
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "项目已具备规模推广条件，当前重点转向协同与质量", "E01 / CONCLUSION FIRST");
  text(slide, "eyebrow", "一句话结论", 64, 138, 110, 17, 11, C.red, true);
  text(slide, "main-conclusion", "先把已经验证的路径\n复制到高价值场景", 64, 171, 350, 74, 29, C.black, true);
  box(slide, "main-rule", 64, 266, 48, 3, C.red);
  summaryRow(slide, "01", "阶段成果明确", "核心能力已完成试点验证，关键链路运行稳定。", 315, true);
  summaryRow(slide, "02", "主要约束可控", "跨团队资源与数据口径需要同步收敛。", 385);
  box(slide, "decision-surface", 650, 138, 232, 302, C.lightGray, C.gray);
  text(slide, "decision-label", "需要决策", 678, 172, 120, 18, 12, C.red, true);
  text(slide, "decision-title", "确认下一阶段\n推广范围与资源", 678, 214, 164, 58, 20, C.black, true);
  box(slide, "decision-rule", 678, 293, 42, 3, C.red);
  text(slide, "decision-body", "优先覆盖高频业务场景，并指定跨团队负责人和复盘机制。", 678, 325, 164, 54, 11, C.darkGray);
  footer(slide, "适合项目汇报开场、管理层同步、方案结论页。", 1);
}

// E02: results, issue, next action
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "当前进展符合预期，下一阶段聚焦推广效率与体验稳定性", "E02 / PROGRESS + ACTION");
  const columns = [
    ["阶段成果", "试点上线", "核心场景已完成验证，具备复制基础。", C.black],
    ["当前关注", "协同效率", "资源排期与数据口径仍需持续对齐。", C.red],
    ["下一步", "规模推广", "按优先级推进场景覆盖与效果复盘。", C.black],
  ];
  columns.forEach(([label, headline, body, color], i) => {
    const x = 64 + i * 294;
    text(slide, `col-${i}-label`, label, x, 164, 160, 18, 11, color, true);
    box(slide, `col-${i}-rule`, x, 195, 42, 3, color);
    text(slide, `col-${i}-headline`, headline, x, 227, 190, 32, 23, C.black, true);
    text(slide, `col-${i}-body`, body, x, 278, 214, 48, 12, C.midGray);
    if (i < 2) box(slide, `col-${i}-divider`, x + 244, 160, 1, 192, C.gray);
  });
  box(slide, "bottom-summary", 64, 390, 832, 58, C.paleRed, C.paleRed);
  text(slide, "bottom-label", "汇报重点", 92, 407, 84, 17, 11, C.red, true);
  text(slide, "bottom-text", "本阶段不缺方向，关键是用统一节奏把有效做法真正落到规模。", 92, 431, 740, 16, 14, C.black, true);
  footer(slide, "适合项目周报、运营复盘、产品方案的开场总结。", 2);
}

// E03: management decision frame
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "本次汇报聚焦三件事：成果判断、关键风险与待决事项", "E03 / MANAGEMENT DECISION");
  text(slide, "lead", "先说结论，再请管理层确认资源与优先级。", 64, 130, 650, 20, 14, C.black, true);
  const rows = [
    ["成果判断", "试点结果已验证核心方案可行", "进入推广准备"],
    ["关键风险", "跨团队投入与数据标准尚未完全统一", "需要明确责任人"],
    ["待决事项", "确认推广范围、资源投入与阶段验收机制", "本次请决策"],
  ];
  rows.forEach(([label, detail, action], i) => {
    const y = 190 + i * 78;
    text(slide, `mgmt-${i}-label`, label, 64, y + 9, 122, 18, 13, i === 2 ? C.red : C.black, true);
    box(slide, `mgmt-${i}-rule`, 204, y, 2, 51, i === 2 ? C.red : C.gray);
    text(slide, `mgmt-${i}-detail`, detail, 230, y + 7, 398, 22, 14, C.black, true);
    text(slide, `mgmt-${i}-action`, action, 680, y + 9, 160, 18, 12, i === 2 ? C.red : C.midGray, true, "right");
    box(slide, `mgmt-${i}-line`, 64, y + 64, 776, 1, C.gray);
  });
  box(slide, "ask", 64, 437, 776, 30, C.red, C.red);
  text(slide, "ask-text", "本次需要确认：下一阶段的推广优先级与跨团队资源投入。", 86, 445, 700, 14, 11, C.white, true);
  footer(slide, "适合管理层例会、专项请示、阶段决策汇报。", 3);
}

// E04: four-part executive snapshot
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "本阶段已形成清晰结论，后续按风险与行动节奏推进", "E04 / EXECUTIVE SNAPSHOT");
  const blocks = [
    ["已完成", "核心试点上线", "关键流程已跑通", C.black, C.white],
    ["正在推进", "高价值场景覆盖", "按业务优先级扩展", C.red, C.paleRed],
    ["主要风险", "协同节奏不一致", "需要统一口径与负责人", C.black, C.white],
    ["下一节点", "完成推广复盘", "确认规模化验收标准", C.black, C.white],
  ];
  blocks.forEach(([label, headline, body, color, fill], i) => {
    const x = i % 2 === 0 ? 64 : 490;
    const y = i < 2 ? 150 : 314;
    box(slide, `snapshot-${i}`, x, y, 366, 122, fill, i === 1 ? C.red : C.gray);
    text(slide, `snapshot-${i}-label`, label, x + 24, y + 20, 130, 16, 11, color, true);
    text(slide, `snapshot-${i}-headline`, headline, x + 24, y + 49, 260, 22, 17, C.black, true);
    text(slide, `snapshot-${i}-body`, body, x + 24, y + 82, 282, 16, 11, C.midGray);
  });
  footer(slide, "适合运营摘要、项目总览、短篇管理汇报。", 4);
}

await fs.mkdir(outDir, { recursive: true });
for (const [index, slide] of deck.slides.items.entries()) {
  await writeBlob(path.join(outDir, `executive-summary-variant-${index + 1}.png`), await deck.export({ slide, format: "png", scale: 2 }));
  await fs.writeFile(path.join(outDir, `executive-summary-variant-${index + 1}.layout.json`), await (await slide.export({ format: "layout" })).text());
}
await writeBlob(path.join(outDir, "executive-summary-candidates.webp"), await deck.export({ format: "webp", montage: true, scale: 1 }));
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(path.join(outDir, "executive-summary-variants.pptx"));
