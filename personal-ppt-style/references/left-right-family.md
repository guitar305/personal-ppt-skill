# Left-Right Split Family

Use this file when building slides that combine explanation with visual evidence, diagrams, screenshots, process fragments, or structured lists.

The selected examples L03, L06, L08, and L09 are evidence of preferred structure. They are not fixed templates. For each future deck, choose the structure that best fits the outline, content, available screenshots, icons, and source materials.

## Fixed Style

- Keep the macro style consistent with the deck: red title bar, white canvas, black primary text, red emphasis.
- Use strong alignment and a clear vertical split.
- Prefer clean evidence and short notes over dense paragraphs.
- Keep one main message per slide.
- Do not force a left-right layout when the content is only a list of points; use `basic-content-family.md` instead.

## Source Evidence

Current selected references:

- `L03`: public-fund slide 05. Left definition or rule card plus right process. Best evidence for definition, protocol, policy, or rule explanation.
- `L06`: public-fund slide 18. Left icon/category rail plus right capability list. Best evidence for product capability, system capability, module list, or service scope.
- `L08`: self-advisor slide 09. Left system diagram with red marks plus right improvement content, goals, and timeline. Best evidence for screenshot or architecture plus notes.
- `L09`: retail-trading slide 03. Left relationship diagram plus right concise bullets. Best evidence for business structure or stakeholder relationship explanation.

Candidate sheet:

- `work/left-right-candidates/left-right-candidates.png`
- `work/left-right-candidates/candidate-map.txt`

## Template Family

### 1. Definition Plus Flow

Use when the slide explains a rule, protocol, business definition, data exchange agreement, or operating mechanism.

Structure:

- Left: definition/rule card with a short label and one concise paragraph.
- Right: simple 2-5 step flow, preferably horizontal.
- Use red only for the key party, risk, or current focus.
- Avoid long legal-style text; summarize into audience-facing language.

Reference: L03.

### 2. Capability List With Icon Rail

Use when the slide lists product, system, transaction, account, clearing, data, or service capabilities.

Structure:

- Left: stacked icon/category rail or colored category markers.
- Right: aligned capability rows with short labels and descriptions.
- Use one icon per row when it improves scanning.
- Keep row text parallel and concise.
- Prefer this layout over plain bullets when there are 4-7 capabilities.

Reference: L06.

### 3. Visual Evidence Plus Notes

Use when the slide has a screenshot, architecture diagram, system diagram, table screenshot, or process screenshot as the main evidence.
Read `screenshot-family.md` first when the visual evidence is a screenshot, UI mockup, or generated screenshot-style asset.

Structure:

- Left: evidence image or diagram, large enough to inspect.
- Right: 3-part note block such as current problem, improvement target, expected timing.
- Use red callouts, checks, boxes, or arrows sparingly on the visual.
- Do not make the note side dense; shorten before shrinking text.
- If the screenshot is too detailed, crop to the relevant area and explain the rest verbally.

Reference: L08.

### 4. Relationship Diagram Plus Explanation

Use when the slide explains stakeholders, business lines, system relationships, parties, or core object relationships.

Structure:

- Left: simple relationship diagram, triangle, hub-spoke, or node-link visual.
- Right: 2-4 short bullets explaining what the relationship means.
- Use red for important external parties or emphasized business lines; use blue or neutral for the central platform/system when appropriate.
- Keep relationship diagrams simple enough to read in 5 seconds.

Reference: L09.

### 5. Reversible Split

Use when the visual should lead the story or when the text is the setup.

Rules:

- Use left visual + right notes when the screenshot, architecture, or diagram is the evidence.
- Use left notes + right visual when the text defines context before showing the flow or object.
- Do not alternate left/right randomly across consecutive slides; keep a small sequence consistent unless the content meaning changes.

## Selection Rules

- If the content contains a definition and process, use Definition Plus Flow.
- If the content is a capability/module/service list, use Capability List With Icon Rail.
- If the content includes screenshots, architecture, or annotated diagrams, use Visual Evidence Plus Notes.
- If the content explains business/system relationships, use Relationship Diagram Plus Explanation.
- If the slide has only 3-5 parallel points and no necessary visual evidence, use a basic content slide.
- If the slide is mostly sequence or lifecycle, consider a process/timeline slide before using left-right split.

## Visual Asset Rules

- Follow `screenshot-family.md` for screenshot source priority, real screenshot vs mockup boundaries, and screenshot annotations.
- Read `icon-library.md` before choosing icons or deciding to source/generate visuals.
- Use SVG icons for semantic row markers, capability categories, and small concept markers.
- Use screenshots, product images, generated images, or cropped diagrams only when they carry real evidence or make the story easier to understand.
- For generated images, keep them business-like, minimal, non-cartoon, and aligned with the red/white/black visual system.
- Prefer real system screenshots over generic generated visuals for product or system explanation.

## Density Rules

- Keep the explanation side to 3-5 bullets or 3 short blocks.
- Use a clear heading for each note block.
- Keep body text to one sentence per block when possible.
- Avoid two dense columns of text.
- Preserve enough white space around the central evidence.
