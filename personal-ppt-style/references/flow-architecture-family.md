# Flow And Architecture Family

Use this file when building business flows, transaction flows, asset/fund flows, swimlane diagrams, sequence diagrams, state transitions, department structures, business structures, system structures, architecture maps, and module interaction diagrams.

The selected examples F05, F06, F07, F08, F11, and F12 are evidence of preferred structure. They are not fixed templates. Choose the diagram type and rendering method from the outline, level of precision, available source materials, and final editing needs.

## Fixed Style

- Keep the deck style consistent: red title bar, white canvas, black primary text, red emphasis.
- Make the diagram readable before making it decorative.
- Prefer clean lines, short labels, consistent spacing, and clear direction.
- Use red for the current focus, exception, risk, or key action.
- Use blue/green/orange sparingly when colors encode swimlanes, roles, systems, or states.
- Avoid crowded labels, crossing connectors, excessive shadows, and rainbow palettes.
- Draw connectors behind nodes. Never let a connector pass through a node, label, legend, or explanatory sentence.
- Use orthogonal horizontal/vertical connectors for ordinary process and state diagrams. Use diagonal connectors only when the topology genuinely requires them and no clear orthogonal route exists.

## Source Evidence

Current selected references:

- `F05`:上下双流程对照. Use for comparing two processes or two transaction modes.
- `F06`:横向步骤流程. Use for 4-6 step process explanation.
- `F07`:泳道流程. Use for cross-role, cross-system, or cross-stage business processes.
- `F08`:状态流转图. Use for order, transaction, approval, exception, or lifecycle states.
- `F11`:部门/组织结构图. Use for department, role, ownership, or front-middle-back-office structure.
- `F12`:系统结构图. Use for system, module, channel, product, account, risk, clearing, and external integration overview.
- `T09` / `D08`:业务结构图. Use for business stages, product lines, service chains, and business-module relationships.
- `T10` / `D09`:系统结构图. Treat as system architecture, not a table/comparison page.

Candidate sheet:

- `work/flow-architecture-candidates/flow-architecture-candidates.png`
- `work/flow-architecture-candidates/candidate-map.txt`

## Diagram Type Selection

- Use a **horizontal process** when the content is a simple sequence with 3-6 steps.
- Use a **dual process comparison** when the slide contrasts old/new, fund/stock, online/offline, or standard/exception flows.
- Use a **swimlane flow** when actions cross roles, departments, systems, channels, or lifecycle stages.
- Use a **sequence diagram** when the key point is message order between systems or participants.
- Use a **state-transition diagram** when explaining statuses, lifecycle, approvals, exceptions, callbacks, or retries.
- Use a **department structure** when explaining ownership, collaboration, org boundaries, or front/middle/back-office relationships.
- Use a **system structure** when explaining channels, applications, services, data, integrations, risk, clearing, or external parties.
- Use a **business structure** when explaining product lines, users, business parties, responsibilities, or operating model.
- Use a **transaction/asset/fund flow** when the path of money, shares, orders, confirmations, clearing, or settlement is the message.

## Rendering Method Selection

Use professional deterministic drawing methods for precise diagrams:

1. **Editable PPT shapes**: default for most business flows, architecture maps, swimlanes, state diagrams, and org/system structures. Use when the slide must remain editable.
2. **Diagram source rendering**: use Mermaid, PlantUML, Graphviz, or another available diagram renderer when the diagram has many nodes, precise direction, sequence syntax, or state-machine logic. Save the source and rendered asset under `assets/diagrams/` when reusable.
3. **Rendered prototype or HTML/CSS/SVG**: use when a clean custom diagram is easier to build as code and screenshot or export as SVG/PNG.
4. **Image generation**: use only for conceptual visuals, abstract technology scenes, high-level illustrative infographics, or presentation background imagery. Do not use image generation for precise text-heavy swimlanes, state diagrams, sequence diagrams, system maps, or architecture diagrams where labels and connectors must be accurate.
5. **Manual reconstruction from examples**: use when following a selected reference style from examples, but rebuild the diagram using the current content.

Prefer editability over decorative polish for project reports, product方案, and training decks.

## Diagram Asset Rules

- Save reusable diagram sources under `assets/diagrams/`.
- Record source type, tool, and date in `assets/diagrams/source-notes.txt`.
- If a diagram is rendered to PNG/SVG, keep the source text or editable file alongside it when possible.
- Use generated bitmap diagrams only when the diagram is conceptual and does not require exact labels or future editing.
- Never let image generation invent business logic, system names, status names, or transaction paths. The outline or source material must define the logic.

## Layout Family

### 1. Horizontal Process

Use for simple stage explanations.

Structure:

- 3-6 steps across the page.
- One short label per step.
- Optional icon or number per step.
- One bottom takeaway strip only when needed.

Reference: F06.

### 2. Dual Process Comparison

Use for comparing two similar flows.

Structure:

- Two horizontal rows.
- Matched step widths and aligned stages.
- Use color to encode the two processes.
- Add a short conclusion or difference note.

Reference: F05.

### 3. Swimlane Flow

Use for cross-party or cross-system workflows.

Structure:

- Columns or rows represent roles, systems, departments, or phases.
- Put role or phase names in a dedicated narrow label lane on the far left or top. Do not place long stage labels inside the working area of a swimlane.
- Steps sit inside the responsible lane.
- Connectors show handoff direction.
- Keep step labels short; move detail to notes or speaker talk track.

Reference: F07.

### 4. State Transition

Use for order status, transaction status, approval state, exception handling, and lifecycle logic.

Structure:

- Put the primary success path in one uninterrupted horizontal row, with evenly sized nodes and one arrow direction.
- Put exception and failure states in a separate lower branch band with sufficient vertical clearance from the main path. Give the band its own short label outside the connector route.
- Keep exception labels off the connector route. Never place a sentence or a callout across an arrow, even when it is brought to the foreground.
- Use visibly different connector treatments: red for the primary path, blue or dark gray for confirmation/return, and orange for exception/branch. Include a compact legend whenever more than one connector type appears.
- Route every branch with right-angle connectors and clear arrowheads. Do not cross a node or another connector; split the slide when this cannot be achieved cleanly.

Reference: F08.

### 5. Department Or Business Structure

Use for org, ownership, department, product-line, or operating-model explanation.

Structure:

- Layered bands or grouped modules.
- Show departments/roles as clear blocks.
- Add concise notes below only if needed.
- Avoid making the page look like a dense org chart unless the content requires it.

Reference: F11.

### 6. System Structure Or Architecture

Use for system overview, module map, channel/application/service/data layering, and integration view.

Structure:

- Group modules by layer or domain.
- Keep external systems visually distinct.
- Use consistent module sizes and restrained colors.
- Use callouts for the current focus instead of coloring everything.

Reference: F12.

### 7. Business Structure

Use for business-stage maps, product-line structures, service-chain relationships, and operating model overviews.

Structure:

- Group by business stage, business line, product line, or service chain.
- Use columns or bands only when they clarify business ownership or sequence.
- Keep module labels short and grouped by meaning.
- Add explanatory notes outside the structure, not inside every block.

Reference: T09 / D08.

### 8. Sequence Diagram

Use for API calls, system interactions, event callbacks, or message order.

Structure:

- Participants across the top.
- Messages flow vertically in time order.
- Use activation bars or numbered messages only when needed.
- Keep message text compact and technically accurate.

### 9. Transaction Or Asset Flow

Use for money movement, share movement, order movement, clearing, settlement, confirmation, or payment.

Structure:

- Show parties as nodes.
- Show direction with arrows.
- Label what moves: order, money, share, confirmation, data, or notification.
- Use red only for current focus, exception, or final confirmation.

## Density Rules

- Limit a single diagram to one main story.
- Split across slides when a flow has more than 8-10 meaningful steps or many exception branches.
- Use section builds across multiple slides for complex architecture: overview first, then focused layers.
- Keep labels short enough to read at presentation distance.
- Prefer notes/callouts over packing every explanation into the diagram.
