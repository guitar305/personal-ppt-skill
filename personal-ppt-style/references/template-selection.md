# Template Selection

Use this file to record the user's page-by-page choices while building the personal PPT master template.

## Selection Workflow

1. Review contact sheets under `work/powerpoint-export/`.
2. Select pages by source deck name and slide number.
3. Record why the page is liked and what should be reused: layout, color, title style, diagram style, screenshot treatment, or page rhythm.
4. Rebuild the selected pages into `assets/template.pptx` after enough page types are chosen.
5. Update `style-guide.md`, `slide-patterns.md`, and `writing-rules.md` when a choice reveals a reusable preference.

## Page Types To Decide

- Cover
- Agenda
- Section divider
- Executive summary
- Project progress/status
- Product/system introduction
- System architecture
- Business/process flow
- Timeline/roadmap
- Comparison/table
- Screenshot explanation
- Training step
- Operational review
- Data/chart page
- Closing

## Confirmed Choices

- Cover: `assets/examples/好买零售交易系统简介.pptx`, slide 1. Fixed as the first slide of the personal template.
- Closing: `assets/examples/好买零售交易系统简介.pptx`, slide 10. Fixed as the last slide of the personal template.

## Reference Override

- When the user explicitly names another demo or reference deck, that named deck overrides this catalog for the requested cover, closing, or named page. Copy the selected slide itself and preserve its visual chrome; do not recreate it as an approximation.

## Candidate Notes

- Agenda candidates generated in `work/agenda-variants/agenda-variants.pptx`.
- Agenda Variant 1: combines the public-fund slide's numbered card structure with the Haomai red header. Best for course/training decks with subtitles under each section.
- Agenda Variant 2: follows the Haomai retail slide's bold list style with a cleaner red header. Best for short project reports with four strong sections.
- Agenda Variant 3: hybrid rail style with left-side numbered progress markers and concise section descriptions. Best for product proposal or project-report structure.
- Agenda Variant 4: grouped two-by-two blocks using public-fund cards and Haomai red accents. Best for balanced business/training decks.
- Agenda refinement: the user likes Variant 2 and Variant 3, but horizontal underline/separator lines should be removed. Updated candidates are in `work/agenda-variants-no-underlines/agenda-variants-no-underlines.pptx`.
- Agenda decision: keep both no-underline variants. Use Variant 3 as the default agenda style. Use Variant 2 when the deck is a short report, quick introduction, management-facing summary, or when section titles are short and need stronger visual impact.
- Section divider decision: do not use a separate chapter-cover visual system. Use the selected agenda page style as the section divider and highlight the current section in red.
- Section divider artifact: `work/section-agenda-highlight-both-styles/section-agenda-highlight-both-styles.pptx`.
- Section divider behavior: create one agenda-style page per major section; keep the same agenda layout selected for the deck; make only the current section red and keep the other sections black.
- Section divider Variant 2: use the bold-list agenda style and highlight the active P item in red.
- Section divider Variant 3: use the left-rail agenda style and highlight both the active number marker and active section title in red.
- Previous section-divider candidates in `work/section-divider-variants/section-divider-variants.pptx` are deprecated because they introduce an unnecessary second visual language.
- Basic content reference choices: B03, B06, and B09 from `work/content-candidates/`.
- Basic content direction: use the red top title bar, white canvas, light card borders, concise point titles, and a red bottom takeaway strip when the slide needs a closing emphasis.
- Basic content candidates generated in `work/basic-content-variants/basic-content-variants.pptx`.
- Basic Content Variant 1: three-card key-point page, derived from B06. Best for 3 parallel points.
- Basic Content Variant 2: definition plus supporting points, derived from B03. Best for concept or scope explanation.
- Basic Content Variant 3: horizontal step points, derived from B09. Best for explaining a sequence or business logic.
- Basic Content Variant 4: plain key-point list. Best for text-heavy background, rules, progress, or project notes.
- Basic content refinement: B03 and B09 rely on circular icon treatments. Variant 2 and Variant 3 must keep icons; icon-backed revisions are in `work/basic-content-variants-icons/basic-content-variants-icons-revised.pptx`.
- Left-right split candidate sheet: `work/left-right-candidates/left-right-candidates.png`.
- Left-right split reference choices: L03, L06, L08, and L09.
- Left-right split decision: keep these as flexible reference structures, not fixed templates. Future decks should choose the split layout based on outline content, available screenshots, diagrams, icons, and material evidence.
- L03 direction: use for definition/rule/protocol plus process or flow.
- L06 direction: use for capability/module/service lists with icons or category markers.
- L08 direction: use for screenshot/system diagram/architecture evidence plus improvement notes.
- L09 direction: use for business, stakeholder, or system relationship diagrams plus concise explanation.
- Screenshot explanation candidate sheet: `work/screenshot-candidates/screenshot-candidates.png`.
- Screenshot explanation reference choices: S03, S04, S05, S06, S07, S08, and S09.
- Screenshot explanation decision: keep these as flexible reference structures, not fixed templates. Future decks should choose screenshot layout from screenshot aspect ratio, message type, available evidence, and whether the asset is a real screenshot or a schematic/mockup.
- Screenshot source decision: prefer screenshots provided by the PPT maker or extracted/captured from real materials. If no real screenshot exists, the skill may create a schematic, wireframe, mockup, or generated visual, but it must not present generated visuals as real system screenshots.
- Flow/architecture candidate sheet: `work/flow-architecture-candidates/flow-architecture-candidates.png`.
- Flow/architecture reference choices: F05, F06, F07, F08, F11, F12, and T09/D08. F07 is the swimlane-flow reference, F12/T10/D09 is the system-structure reference, F11 is the department-structure reference, T09/D08 is the business-structure reference, F08 is the state-transition reference, and F05/F06 are process-flow references.
- Flow/architecture decision: keep these as flexible structure evidence, not fixed templates. Future decks should choose the diagram type from content semantics, such as swimlane, sequence diagram, business structure, state transition, horizontal process, department structure, system architecture, transaction flow, or asset flow.
- Diagram rendering decision: use professional deterministic drawing methods for precise diagrams. Prefer editable PPT shapes or diagram-source rendering. Use image generation only for conceptual or presentation-style visuals, not for precise text-heavy flows, architecture maps, swimlanes, state diagrams, or sequence diagrams.
- Table/comparison candidate sheet: `work/table-comparison-candidates/table-comparison-candidates.png`.
- Table/comparison reference choices: T01, T02, T03, T04, T05, and T06.
- Table/comparison decision: keep these as flexible structure evidence, not fixed templates. Future decks should choose the structure based on whether the content is two-way comparison, category grouping, four-scenario matrix, two-card explanation, three-role checklist, or capability matrix.
- Table/comparison style direction: use light borders, clear grouping, restrained colors, and optional bottom conclusion strips. Avoid dense spreadsheet-style pages unless the user explicitly needs a reference table.
- Table/comparison correction: T09 and T10 are not table/comparison pages. T09 is a business-structure diagram and T10 is a system-structure diagram; both belong under flow/architecture rules.
- Data/chart candidate sheet: `work/data-chart-variants/data-chart-candidates.png`.
- Data/chart reference choices: D01, D02, D03, D04, D05, and D06.
- Data/chart decision: keep all six as flexible reference structures, not fixed templates. Future decks should choose the chart layout based on whether the slide is a KPI overview, trend analysis, target progress, ranking comparison, composition breakdown, or funnel conversion.
- Data/chart style direction: use the red top title bar with white title text, white body canvas, black/gray supporting text, and restrained red emphasis for the key metric, focus item, target gap, or final conversion step.
- Data/chart artifact: `work/data-chart-variants/data-chart-variants.pptx`.
- Timeline/roadmap candidate artifact: `work/timeline-variants/timeline-variants.pptx`.
- Timeline/roadmap reference choices: R01, R02, R03, R04, and R05.
- Timeline/roadmap decision: keep all five as flexible structures, not fixed templates. Future decks should choose the layout from the time logic and audience need: R01 for a 3-6 stage roadmap, R02 for dated milestones, R03 for current-stage and next-action updates, R04 for cross-team parallel schedules, and R05 for iterative operating or governance cycles.
- Timeline/roadmap style direction: keep the red top title bar, white body canvas, black/gray normal content, and red only for the current stage, key milestone, focus action, or material dependency. Preserve supplied dates and do not invent a time scale.
- Big-image viewpoint candidate artifact: `work/big-image-variants/big-image-variants.pptx`.
- Big-image viewpoint reference choices: I01, I02, and I03.
- Big-image viewpoint decision: keep all three as flexible structures, not fixed templates. Future decks should use I01 for a viewpoint plus 2-3 supporting points, I02 for image-led product value or concept pages, and I03 for a stronger customer-value or strategic statement.
- Big-image viewpoint style direction: keep the red top title bar and white body canvas; use one large relevant visual and sparse copy. Prefer real screenshots, photos, and approved assets for evidence. Generated imagery may support a concept or scenario but must never masquerade as real product evidence, real customers, or actual project outcomes.
- Executive summary candidate artifact: `work/executive-summary-variants/executive-summary-variants.pptx`.
- Executive summary reference choices: E01, E02, E03, and E04.
- Executive summary decision: keep all four as flexible structures, not fixed templates. Future decks should choose E01 for one conclusion plus an explicit decision request, E02 for balanced progress/focus/action, E03 for management decision or escalation meetings, and E04 for a compact project or operational health snapshot.
- Executive summary style direction: start with a conclusion-first title, keep three or four executive messages, use red for the central decision/focus/risk only, and never invent progress, risk, data, readiness, or approvals.

## Editable Template Catalog

- Catalog file: `assets/template.pptx`, assembled on 2026-07-16 as a 49-page editable starting deck.
- The catalog begins with the fixed cover, includes both agenda and section-highlight styles, executive summary, basic content, big-image, timeline, data/chart, left-right, screenshot, process, architecture, table/comparison reference pages, and ends with the fixed closing page.
- Treat it as a page library: select the pages that fit the requested outline and audience, rewrite their content, and remove all unused pages before delivering a finished deck.
- Keep the template's red-header/white-canvas system. Do not turn every family into a fixed sequence or reuse a reference page merely because it exists in the catalog.
