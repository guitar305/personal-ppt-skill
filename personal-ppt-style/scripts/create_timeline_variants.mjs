import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const outDir = process.argv[2];
if (!outDir) throw new Error("Pass an output directory as the first argument.");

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

function box(slide, name, left, top, width, height, fill, line = fill, radius = false) {
  return slide.shapes.add({
    geometry: radius ? "roundRect" : "rect",
    name,
    position: { left, top, width, height },
    fill,
    line: { style: "solid", fill: line, width: line === "none" ? 0 : 1 },
    ...(radius ? { borderRadius: "rounded-md" } : {}),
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
  shape.text.style = {
    fontFace: "Microsoft YaHei",
    fontSize: size,
    color,
    bold,
    alignment: align,
  };
  return shape;
}

function line(slide, name, left, top, width, height, color, weight = 2) {
  return slide.shapes.add({
    geometry: "line",
    name,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: color, width: weight },
  });
}

function header(slide, title, code) {
  box(slide, "header", 0, 0, 960, 82, C.red);
  text(slide, "code", code, 44, 17, 220, 16, 10, C.white, true);
  text(slide, "title", title, 44, 40, 830, 28, 22, C.white, true);
}

function footer(slide, usage, number) {
  text(slide, "usage", usage, 44, 500, 630, 14, 9, C.midGray);
  box(slide, "footer-rule", 815, 508, 38, 2, C.red);
  text(slide, "number", `R${String(number).padStart(2, "0")}`, 866, 499, 48, 15, 9, C.midGray, false, "right");
}

function dot(slide, name, centerX, centerY, active, label) {
  box(slide, name, centerX - 13, centerY - 13, 26, 26, active ? C.red : C.white, active ? C.red : C.black, true);
  text(slide, `${name}-label`, label, centerX - 15, centerY - 8, 30, 16, 10, active ? C.white : C.black, true, "center");
}

function note(slide, name, left, top, index, titleValue, body, active = false) {
  text(slide, `${name}-index`, index, left, top, 28, 16, 11, C.red, true);
  text(slide, `${name}-title`, titleValue, left + 34, top, 160, 18, 13, active ? C.red : C.black, true);
  text(slide, `${name}-body`, body, left + 34, top + 23, 172, 36, 10, C.midGray);
}

const deck = Presentation.create({ slideSize: { width: 960, height: 540 } });

// R01: horizontal roadmap
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "年度路线图要先说清阶段目标，再展开每项动作", "R01 / HORIZONTAL ROADMAP");
  line(slide, "road-line", 122, 275, 680, 0, C.gray, 3);
  const stages = [
    ["01", "问题收敛", "统一需求与口径", 154, false],
    ["02", "方案验证", "完成试点与评估", 350, false],
    ["03", "规模推广", "复制有效路径", 546, true],
    ["04", "持续优化", "沉淀指标与机制", 742, false],
  ];
  stages.forEach(([idx, titleValue, body, x, active], i) => {
    dot(slide, `stage-${i}`, x, 275, active, idx);
    text(slide, `stage-${i}-quarter`, `Q${i + 1}`, x - 32, 180, 64, 18, 12, active ? C.red : C.midGray, true, "center");
    text(slide, `stage-${i}-title`, titleValue, x - 67, 320, 134, 20, 13, active ? C.red : C.black, true, "center");
    text(slide, `stage-${i}-body`, body, x - 76, 348, 152, 30, 10, C.midGray, false, "center");
  });
  box(slide, "takeaway", 108, 420, 744, 38, C.paleRed, C.paleRed);
  text(slide, "takeaway-text", "当前重心在规模推广：优先复制已验证的高价值场景。", 132, 431, 690, 16, 12, C.red, true);
  footer(slide, "适合年度规划、产品路线图、业务推进节奏。", 1);
}

// R02: vertical milestones
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "关键里程碑按时间推进，重点标出已完成与下一节点", "R02 / VERTICAL MILESTONES");
  line(slide, "spine", 248, 140, 0, 292, C.gray, 3);
  const milestones = [
    ["3月", "需求评审完成", "明确范围、优先级与验收标准", 155, true, "已完成"],
    ["5月", "试点上线完成", "首批团队使用并收集反馈", 230, true, "已完成"],
    ["7月", "核心能力推广", "覆盖关键场景并稳定运行", 305, false, "当前"],
    ["9月", "效果复盘迭代", "基于指标优化流程与体验", 380, false, "下一步"],
  ];
  milestones.forEach(([month, titleValue, body, y, done, tag], i) => {
    dot(slide, `milestone-${i}`, 248, y + 18, done, String(i + 1));
    text(slide, `milestone-${i}-month`, month, 120, y + 6, 76, 18, 13, done ? C.red : C.midGray, true, "right");
    box(slide, `milestone-${i}-tag`, 304, y, 54, 20, done ? C.paleRed : C.lightGray, done ? C.paleRed : C.lightGray, true);
    text(slide, `milestone-${i}-tag-text`, tag, 307, y + 4, 48, 13, 9, done ? C.red : C.midGray, true, "center");
    text(slide, `milestone-${i}-title`, titleValue, 378, y, 330, 19, 14, C.black, true);
    text(slide, `milestone-${i}-body`, body, 378, y + 27, 380, 17, 10, C.midGray);
  });
  box(slide, "milestone-insight", 750, 160, 136, 194, C.lightGray, C.gray, true);
  text(slide, "milestone-insight-title", "汇报重点", 774, 189, 90, 18, 15, C.black, true);
  box(slide, "milestone-insight-rule", 774, 218, 34, 2, C.red);
  text(slide, "milestone-insight-text", "用一条时间轴讲清进度、当前卡点与下一次决策。", 774, 245, 88, 66, 11, C.darkGray);
  footer(slide, "适合项目复盘、实施进度、阶段性成果汇报。", 2);
}

// R03: current phase emphasis
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "当前阶段已进入推广期，下一步聚焦规模与质量", "R03 / CURRENT PHASE");
  const phases = [
    ["准备", "需求梳理", false],
    ["验证", "小范围试点", false],
    ["推广", "规模复制", true],
    ["优化", "指标闭环", false],
  ];
  phases.forEach(([name, desc, active], i) => {
    const x = 73 + i * 210;
    box(slide, `phase-${i}`, x, 165, 174, 150, active ? C.paleRed : C.white, active ? C.red : C.gray, true);
    text(slide, `phase-${i}-num`, `0${i + 1}`, x + 19, 189, 32, 18, 11, active ? C.red : C.midGray, true);
    text(slide, `phase-${i}-name`, name, x + 19, 230, 120, 25, 19, active ? C.red : C.black, true);
    text(slide, `phase-${i}-desc`, desc, x + 19, 269, 128, 17, 11, C.midGray);
    if (i < phases.length - 1) {
      line(slide, `phase-arrow-${i}`, x + 174, 240, 36, 0, C.gray, 2);
    }
  });
  box(slide, "focus", 73, 365, 814, 76, C.lightGray, C.lightGray);
  text(slide, "focus-label", "当前要做", 101, 388, 85, 18, 12, C.red, true);
  text(slide, "focus-content", "优先覆盖高频场景；同步跟踪使用率、成功率与反馈闭环。", 101, 413, 680, 17, 14, C.black, true);
  footer(slide, "适合阶段汇报、路线图更新、管理层同步。", 3);
}

// R04: swimlane roadmap
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "跨团队计划要看清责任边界与关键协同点", "R04 / SWIMLANE ROADMAP");
  const lanes = [
    ["业务", "需求确认", "场景试点", "运营推广"],
    ["产品", "方案设计", "能力开发", "体验优化"],
    ["技术", "架构评审", "联调上线", "稳定性治理"],
  ];
  ["4月", "5月", "6月", "7月"].forEach((month, i) => {
    text(slide, `lane-month-${i}`, month, 253 + i * 146, 132, 112, 18, 11, C.midGray, true, "center");
    line(slide, `lane-guide-${i}`, 309 + i * 146, 158, 0, 246, C.gray, 1);
  });
  lanes.forEach(([lane, a, b, c], i) => {
    const y = 175 + i * 82;
    box(slide, `lane-bg-${i}`, 64, y, 812, 58, i === 1 ? C.lightGray : C.white, C.gray);
    text(slide, `lane-name-${i}`, lane, 84, y + 20, 95, 18, 13, C.black, true);
    const items = [[a, 205, 100], [b, 333, 130], [c, 505, 150]];
    items.forEach(([label, x, width], j) => {
      const active = i === 1 && j === 1;
      box(slide, `lane-${i}-item-${j}`, x, y + 13, width, 31, active ? C.red : C.white, active ? C.red : C.darkGray, true);
      text(slide, `lane-${i}-item-${j}-text`, label, x + 8, y + 22, width - 16, 14, 10, active ? C.white : C.darkGray, true, "center");
    });
  });
  text(slide, "lane-takeaway", "关键协同：产品开发完成后，再进入业务场景试点。", 64, 439, 650, 18, 13, C.red, true);
  footer(slide, "适合跨部门项目、并行计划、上线协同排期。", 4);
}

// R05: staged cycle
{
  const slide = deck.slides.add();
  slide.background.fill = C.white;
  header(slide, "持续运营不是线性结束，而是按阶段形成反馈闭环", "R05 / STAGED CYCLE");
  const steps = [
    ["01", "洞察", "识别问题与机会", 154, 190],
    ["02", "设计", "形成可执行方案", 420, 150],
    ["03", "落地", "试点并规模推广", 688, 190],
    ["04", "复盘", "依据数据持续优化", 420, 340],
  ];
  line(slide, "cycle-1", 235, 228, 138, -42, C.gray, 2);
  line(slide, "cycle-2", 502, 186, 138, 42, C.gray, 2);
  line(slide, "cycle-3", 688, 253, -138, 79, C.gray, 2);
  line(slide, "cycle-4", 373, 332, -138, -79, C.gray, 2);
  steps.forEach(([num, titleValue, body, x, y], i) => {
    const active = i === 2;
    box(slide, `cycle-${i}`, x - 81, y, 162, 88, active ? C.paleRed : C.white, active ? C.red : C.gray, true);
    text(slide, `cycle-${i}-num`, num, x - 61, y + 18, 36, 15, 11, active ? C.red : C.midGray, true, "center");
    text(slide, `cycle-${i}-title`, titleValue, x - 22, y + 16, 68, 20, 16, active ? C.red : C.black, true);
    text(slide, `cycle-${i}-body`, body, x - 59, y + 49, 118, 16, 10, C.midGray, false, "center");
  });
  box(slide, "cycle-center", 374, 239, 92, 48, C.red, C.red, true);
  text(slide, "cycle-center-text", "数据反馈", 382, 255, 76, 16, 12, C.white, true, "center");
  footer(slide, "适合运营闭环、迭代机制、培训复盘、长期治理。", 5);
}

await fs.mkdir(outDir, { recursive: true });
for (const [index, slide] of deck.slides.items.entries()) {
  await writeBlob(path.join(outDir, `timeline-variant-${index + 1}.png`), await deck.export({ slide, format: "png", scale: 2 }));
  await fs.writeFile(path.join(outDir, `timeline-variant-${index + 1}.layout.json`), await (await slide.export({ format: "layout" })).text());
}
await writeBlob(path.join(outDir, "timeline-candidates.webp"), await deck.export({ format: "webp", montage: true, scale: 1 }));
const pptx = await PresentationFile.exportPptx(deck);
await pptx.save(path.join(outDir, "timeline-variants.pptx"));
