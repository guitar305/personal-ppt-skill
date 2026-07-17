import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT_DIR = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : path.resolve("personal-ppt-style/work/data-chart-variants");

const W = 1280;
const H = 720;
const RED = "#D7000F";
const BLACK = "#111111";
const DARK = "#2B2B2B";
const MID = "#6B7280";
const LIGHT = "#E5E7EB";
const SOFT = "#F5F5F5";

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

function addText(slide, text, x, y, w, h, style = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    position: { left: x, top: y, width: w, height: h },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = text;
  shape.text.style = {
    fontSize: style.fontSize ?? 20,
    bold: style.bold ?? false,
    color: style.color ?? BLACK,
    alignment: style.alignment ?? "left",
  };
  return shape;
}

function addBox(slide, x, y, w, h, fill = "white", line = LIGHT, radius = "rounded-sm") {
  return slide.shapes.add({
    geometry: "roundRect",
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: "solid", fill: line, width: 1 },
    borderRadius: radius,
  });
}

function addRule(slide, x, y, w, h = 3, fill = RED) {
  slide.shapes.add({
    geometry: "rect",
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { style: "solid", fill, width: 0 },
  });
}

function addHeader(slide, title, code) {
  slide.background.fill = "white";
  addText(slide, code, 64, 38, 150, 26, { fontSize: 15, bold: true, color: MID });
  addText(slide, title, 64, 72, 850, 54, { fontSize: 34, bold: true, color: RED });
  addRule(slide, 64, 132, 92, 4, RED);
}

function addFooter(slide, page) {
  addText(slide, `DATA CHART / ${String(page).padStart(2, "0")}`, 64, 660, 280, 24, {
    fontSize: 12,
    color: "#9CA3AF",
  });
  addRule(slide, 1098, 671, 58, 2, RED);
  addText(slide, "个人PPT风格样张", 1166, 660, 70, 24, { fontSize: 12, color: "#9CA3AF", alignment: "right" });
}

function addKpiCard(slide, x, y, w, h, label, value, delta, active = false) {
  addBox(slide, x, y, w, h, active ? "#FFF5F5" : "white", active ? RED : LIGHT);
  addText(slide, label, x + 22, y + 20, w - 44, 24, { fontSize: 16, bold: true, color: active ? RED : DARK });
  addText(slide, value, x + 22, y + 58, w - 44, 44, { fontSize: 34, bold: true, color: BLACK });
  addText(slide, delta, x + 22, y + 110, w - 44, 24, { fontSize: 15, color: active ? RED : MID });
}

function addMiniBar(slide, x, y, label, value, max) {
  addText(slide, label, x, y, 110, 22, { fontSize: 14, color: DARK });
  slide.shapes.add({
    geometry: "rect",
    position: { left: x + 118, top: y + 5, width: 170, height: 10 },
    fill: "#F0F0F0",
    line: { style: "solid", fill: "#F0F0F0", width: 0 },
  });
  slide.shapes.add({
    geometry: "rect",
    position: { left: x + 118, top: y + 5, width: 170 * (value / max), height: 10 },
    fill: RED,
    line: { style: "solid", fill: RED, width: 0 },
  });
  addText(slide, `${value}%`, x + 300, y - 2, 60, 24, { fontSize: 14, bold: true, color: BLACK });
}

function addNote(slide, x, y, index, title, body) {
  addText(slide, String(index).padStart(2, "0"), x, y, 42, 24, { fontSize: 16, bold: true, color: RED });
  addText(slide, title, x + 52, y, 280, 24, { fontSize: 17, bold: true, color: BLACK });
  addText(slide, body, x + 52, y + 30, 350, 48, { fontSize: 14, color: MID });
}

function slide01(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "核心指标先看结论，再看构成", "D01 / KPI OVERVIEW");
  addKpiCard(slide, 70, 182, 250, 154, "本期交易额", "2.48亿", "较上月 +18.6%", true);
  addKpiCard(slide, 345, 182, 250, 154, "有效客户数", "18.7万", "净增 2.1万", false);
  addKpiCard(slide, 620, 182, 250, 154, "订单成功率", "96.8%", "高于目标 1.8pt", false);
  addKpiCard(slide, 895, 182, 250, 154, "客单价", "1,326元", "环比 +7.4%", false);
  addText(slide, "指标含义", 80, 392, 180, 32, { fontSize: 23, bold: true, color: BLACK });
  addRule(slide, 80, 430, 58, 3, RED);
  addNote(slide, 80, 466, 1, "交易规模增长最明显", "本期增长主要由高净值客户和复购客户贡献，交易额增幅高于客户数增幅。");
  addNote(slide, 490, 466, 2, "转化效率保持稳定", "订单成功率持续高于目标线，说明流程、风控和支付链路未形成明显瓶颈。");
  addNote(slide, 900, 466, 3, "后续关注结构变化", "下一页进一步拆解来源、产品和渠道结构，判断增长是否可持续。");
  addFooter(slide, 1);
}

function slide02(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "交易额连续三个月抬升，六月达到阶段高点", "D02 / TREND");
  addText(slide, "单位：亿元", 960, 124, 180, 22, { fontSize: 13, color: MID, alignment: "right" });
  slide.charts.add("line", {
    position: { left: 92, top: 178, width: 780, height: 360 },
    categories: ["1月", "2月", "3月", "4月", "5月", "6月"],
    series: [
      {
        name: "交易额",
        values: [1.32, 1.46, 1.51, 1.88, 2.09, 2.48],
        line: { style: "solid", fill: RED, width: 4 },
        marker: { symbol: "circle", size: 7 },
      },
    ],
    hasLegend: false,
    yAxis: {
      min: 1,
      max: 2.7,
      majorUnit: 0.4,
      textStyle: { fill: MID, fontSize: 12 },
      majorGridlines: { style: "solid", fill: "#EEEEEE", width: 1 },
    },
    xAxis: { textStyle: { fill: MID, fontSize: 12 }, line: { style: "solid", fill: LIGHT, width: 1 } },
    dataLabels: { showValue: true, position: "outEnd", textStyle: { fill: BLACK, fontSize: 12, bold: true } },
  });
  addBox(slide, 930, 192, 260, 290, "#FAFAFA", LIGHT);
  addText(slide, "读图结论", 960, 222, 180, 30, { fontSize: 23, bold: true, color: BLACK });
  addRule(slide, 960, 260, 48, 3, RED);
  addText(slide, "增长不是单月孤点，而是从 4 月开始形成连续抬升。后续汇报应解释驱动因素，而不是只展示曲线。", 960, 300, 200, 120, { fontSize: 17, color: DARK });
  addText(slide, "+18.6%", 960, 438, 160, 42, { fontSize: 34, bold: true, color: RED });
  addText(slide, "六月环比增长", 960, 482, 160, 24, { fontSize: 14, color: MID });
  addFooter(slide, 2);
}

function slide03(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "目标达成页要突出差距，而不是堆满指标", "D03 / TARGET");
  addBox(slide, 80, 190, 510, 350, "white", LIGHT);
  addText(slide, "年度目标达成", 118, 224, 240, 32, { fontSize: 24, bold: true, color: BLACK });
  addText(slide, "76%", 118, 284, 180, 66, { fontSize: 54, bold: true, color: RED });
  addText(slide, "已完成 7.6 亿 / 年度目标 10 亿", 118, 354, 300, 28, { fontSize: 16, color: MID });
  addRule(slide, 118, 422, 410, 16, "#EEEEEE");
  addRule(slide, 118, 422, 312, 16, RED);
  addText(slide, "剩余缺口 2.4 亿", 118, 462, 220, 28, { fontSize: 18, bold: true, color: BLACK });
  addText(slide, "若保持当前月均增速，预计 11 月可完成年度目标。", 118, 498, 350, 28, { fontSize: 15, color: MID });
  slide.charts.add("bar", {
    position: { left: 670, top: 205, width: 460, height: 300 },
    categories: ["Q1", "Q2", "Q3E", "Q4E"],
    series: [
      { name: "完成额", values: [1.8, 2.4, 2.2, 1.2], fill: RED },
      { name: "目标额", values: [2.0, 2.3, 2.7, 3.0], fill: "#D1D5DB" },
    ],
    barOptions: { direction: "column", grouping: "clustered", gapWidth: 55 },
    legend: { position: "bottom", overlay: false, textStyle: { fill: MID, fontSize: 12 } },
    yAxis: { majorGridlines: { style: "solid", fill: "#EEEEEE", width: 1 }, textStyle: { fill: MID, fontSize: 12 } },
    xAxis: { textStyle: { fill: MID, fontSize: 12 } },
  });
  addFooter(slide, 3);
}

function slide04(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "横向对比页适合解释排名、差异和优先级", "D04 / BAR COMPARISON");
  slide.charts.add("bar", {
    position: { left: 82, top: 170, width: 720, height: 390 },
    categories: ["交易系统", "基金投顾", "现金宝", "会员运营", "渠道合作"],
    series: [{ name: "贡献占比", values: [42, 27, 18, 9, 4], fill: RED }],
    barOptions: { direction: "bar", grouping: "clustered", gapWidth: 42 },
    hasLegend: false,
    xAxis: { visible: false, majorGridlines: null },
    yAxis: { textStyle: { fill: DARK, fontSize: 14 }, line: { style: "solid", fill: LIGHT, width: 1 } },
    dataLabels: { showValue: true, position: "outEnd", textStyle: { fill: BLACK, fontSize: 13, bold: true } },
  });
  addBox(slide, 885, 190, 285, 310, "#FAFAFA", LIGHT);
  addText(slide, "呈现规则", 920, 224, 180, 30, { fontSize: 23, bold: true, color: BLACK });
  addRule(slide, 920, 262, 48, 3, RED);
  addText(slide, "优先使用横向条形图呈现业务线、渠道、部门、产品之间的差异。最大项用红色，其他项可转为浅灰。", 920, 304, 210, 110, { fontSize: 17, color: DARK });
  addText(slide, "适用：排名、Top N、贡献度、资源优先级。", 920, 442, 210, 54, { fontSize: 15, color: MID });
  addFooter(slide, 4);
}

function slide05(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "结构占比页要让最大项和长尾一眼分开", "D05 / COMPOSITION");
  slide.charts.add("doughnut", {
    position: { left: 94, top: 175, width: 460, height: 380 },
    categories: ["公募基金", "现金管理", "组合投顾", "其他"],
    series: [{ name: "产品结构", values: [51, 24, 17, 8], points: [{ idx: 0, fill: RED }, { idx: 1, fill: "#111111" }, { idx: 2, fill: "#9CA3AF" }, { idx: 3, fill: "#E5E7EB" }] }],
    doughnutOptions: { holeSize: 62 },
    legend: { position: "right", overlay: false, textStyle: { fill: DARK, fontSize: 13 } },
    dataLabels: { showPercent: true, position: "outEnd", textStyle: { fill: DARK, fontSize: 12, bold: true } },
  });
  addText(slide, "51%", 246, 320, 150, 52, { fontSize: 46, bold: true, color: RED, alignment: "center" });
  addText(slide, "公募基金", 260, 374, 120, 26, { fontSize: 16, bold: true, color: BLACK, alignment: "center" });
  addBox(slide, 690, 200, 400, 300, "white", LIGHT);
  addText(slide, "结构判断", 730, 238, 220, 30, { fontSize: 24, bold: true, color: BLACK });
  addRule(slide, 730, 276, 54, 3, RED);
  addMiniBar(slide, 730, 330, "核心产品", 51, 60);
  addMiniBar(slide, 730, 378, "现金管理", 24, 60);
  addMiniBar(slide, 730, 426, "投顾组合", 17, 60);
  addText(slide, "当占比结构是重点时，用环图或 100% 条形图；当变化趋势更重要时，改用堆叠柱图。", 730, 482, 300, 52, { fontSize: 15, color: MID });
  addFooter(slide, 5);
}

function slide06(presentation) {
  const slide = presentation.slides.add();
  addHeader(slide, "漏斗页适合定位转化损耗，而不是只报最终结果", "D06 / FUNNEL");
  const steps = [
    ["访问用户", 100, "28.6万"],
    ["开户意向", 64, "18.3万"],
    ["风险测评", 49, "14.0万"],
    ["下单提交", 36, "10.3万"],
    ["交易成功", 31, "8.9万"],
  ];
  const x = 130;
  const y0 = 185;
  for (let i = 0; i < steps.length; i++) {
    const [label, pct, value] = steps[i];
    const w = 760 * (pct / 100);
    const y = y0 + i * 76;
    const left = x + (760 - w) / 2;
    slide.shapes.add({
      geometry: "roundRect",
      position: { left, top: y, width: w, height: 52 },
      fill: i === 0 ? BLACK : i === steps.length - 1 ? RED : "#F1F1F1",
      line: { style: "solid", fill: i === steps.length - 1 ? RED : "#F1F1F1", width: 1 },
      borderRadius: "rounded-sm",
    });
    addText(slide, label, left + 20, y + 12, 180, 26, { fontSize: 17, bold: true, color: i === 0 || i === steps.length - 1 ? "white" : BLACK });
    addText(slide, value, left + w - 145, y + 12, 120, 26, { fontSize: 17, bold: true, color: i === 0 || i === steps.length - 1 ? "white" : BLACK, alignment: "right" });
  }
  addBox(slide, 945, 205, 230, 270, "#FAFAFA", LIGHT);
  addText(slide, "关键损耗点", 975, 238, 160, 30, { fontSize: 23, bold: true, color: BLACK });
  addRule(slide, 975, 276, 48, 3, RED);
  addText(slide, "访问到开户意向流失最大，应优先排查入口文案、身份认证和首屏路径。", 975, 316, 160, 88, { fontSize: 16, color: DARK });
  addText(slide, "-36pt", 975, 420, 120, 42, { fontSize: 34, bold: true, color: RED });
  addText(slide, "最大阶段损耗", 975, 464, 120, 24, { fontSize: 14, color: MID });
  addFooter(slide, 6);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const presentation = Presentation.create({ slideSize: { width: W, height: H } });

  slide01(presentation);
  slide02(presentation);
  slide03(presentation);
  slide04(presentation);
  slide05(presentation);
  slide06(presentation);

  for (const [index, slide] of presentation.slides.items.entries()) {
    const stem = `data-chart-variant-${index + 1}`;
    await writeBlob(path.join(OUT_DIR, `${stem}.png`), await presentation.export({ slide, format: "png", scale: 1 }));
    await fs.writeFile(path.join(OUT_DIR, `${stem}.layout.json`), await (await slide.export({ format: "layout" })).text());
  }

  await writeBlob(path.join(OUT_DIR, "data-chart-variants.webp"), await presentation.export({ format: "webp", montage: true, scale: 1 }));
  const pptx = await PresentationFile.exportPptx(presentation);
  await pptx.save(path.join(OUT_DIR, "data-chart-variants.pptx"));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
