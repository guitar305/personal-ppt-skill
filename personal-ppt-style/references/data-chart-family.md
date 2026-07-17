# Data Chart Family

Use this file when building KPI summaries, trend charts, target progress, ranking comparisons, composition charts, funnel conversion pages, operational dashboards, and metric-driven data-story slides.

The selected examples D01-D06 are evidence of preferred structure. They are not fixed templates. Choose the chart structure from the data task, the intended conclusion, and the audience decision.

## Fixed Style

- Use the red title bar by default: red background, white title text, white body canvas.
- Keep one primary message per chart page.
- Write conclusion-first Chinese titles when creating final decks.
- Use black and dark gray for most text; use red for the main metric, key trend, focus item, target gap, or final funnel step.
- Use light gray gridlines, light borders, and minimal legends.
- Prefer direct labels over separate legends when the chart remains readable.
- Keep chart pages clean and readable; avoid decorative gradients, rainbow palettes, dense dashboards, and chart junk.
- If several charts are needed, split them across slides or use a single KPI overview page before detailed chart pages.

## Source Evidence

Current selected references:

- `D01`: KPI overview. Best for opening a data section, operational recap, milestone report, or dashboard-like summary.
- `D02`: trend chart. Best for monthly trends, adoption growth, transaction volume, conversion rate, or phased project effect.
- `D03`: target progress. Best for goal completion, milestone progress, budget usage, SLA health, or implementation progress.
- `D04`: ranking comparison. Best for channel, product, department, region, user group, or solution contribution comparison.
- `D05`: composition. Best for product mix, customer mix, source mix, cost structure, or business share.
- `D06`: funnel conversion. Best for user conversion, sales funnel, training completion, project advancement, or process loss analysis.

Candidate artifact:

- `work/data-chart-variants/data-chart-variants.pptx`
- `work/data-chart-variants/data-chart-candidates.png`

## Template Family

### 1. KPI Overview

Use when the audience needs a quick metric snapshot before details.

Structure:

- 3-4 KPI cards across the top or center.
- Highlight only the most important KPI with red border or light red background.
- Add short interpretation notes below the KPI row.
- Use concise units and deltas; do not overload cards with explanations.

Reference: D01.

### 2. Trend Chart

Use when the message depends on change over time.

Structure:

- One line chart or column chart as the main visual.
- Mark the turning point, peak, trough, or latest value.
- Add one side note or direct annotation explaining what the trend means.
- Keep axis labels light; remove gridlines that do not help reading.

Reference: D02.

### 3. Target Progress

Use when comparing actual progress with a target, plan, threshold, or deadline.

Structure:

- One large completion number or progress bar.
- One supporting chart showing actual versus target by phase.
- Call out the remaining gap and whether it is controllable.
- Use red for the current completion, gap, warning, or over-target state.

Reference: D03.

### 4. Ranking Comparison

Use when the audience needs to understand relative contribution, priority, or difference.

Structure:

- Horizontal bar chart sorted from high to low.
- Use red for the leading or focus item.
- Use black and grays for other items unless color encodes categories.
- Add a small rule box or conclusion note only when it clarifies the decision.

Reference: D04.

### 5. Composition

Use when the message is about share, mix, or structure.

Structure:

- Use stacked bar for clean business pages and doughnut only when visual emphasis matters.
- Label the major share directly.
- Separate the largest item from the long tail through color and ordering.
- Use a short conclusion explaining what the structure implies.

Reference: D05.

### 6. Funnel Conversion

Use when explaining conversion loss, step-by-step leakage, or completion rate.

Structure:

- Show stages top to bottom in decreasing width.
- Use red for the final target, success step, or key loss point.
- Add one side note identifying the largest loss and the action implication.
- Do not use funnel pages when the process order or responsibility handoff matters more than conversion rate; use `flow-architecture-family.md` instead.

Reference: D06.

## Selection Rules

- If the slide answers "what changed over time?", use Trend Chart.
- If it answers "where are we against target?", use Target Progress.
- If it answers "which item contributes most?", use Ranking Comparison.
- If it answers "what is the mix?", use Composition.
- If it answers "where do users/orders/tasks drop off?", use Funnel Conversion.
- If it answers "what are the headline numbers?", use KPI Overview.
- If the data is mostly categories and qualitative criteria, read `table-comparison-family.md` before using a chart.
- If the data describes stages, handoffs, systems, or responsibilities, read `flow-architecture-family.md` before using a chart.

## Data Integrity Rules

- Never invent data. Use user-provided numbers, source documents, or clearly marked sample placeholders.
- Preserve units, time windows, and calculation meaning.
- If the source only provides rough direction, state assumptions or create a schematic chart rather than pretending it is measured data.
- Keep chart labels in Chinese for final user-facing decks unless the user requests English.
- Check that chart titles, labels, legends, and callouts match the numbers shown.
