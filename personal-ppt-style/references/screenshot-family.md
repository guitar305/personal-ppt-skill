# Screenshot Explanation Family

Use this file when building slides that explain product screenshots, system screenshots, UI evidence, screenshot-like diagrams, exported process views, or generated mockups.

The selected examples S03-S09 are evidence of preferred screenshot treatment. They are not fixed templates. Choose the layout and asset source from the actual outline, screenshot aspect ratio, audience, and evidence available.

## Fixed Style

- Keep the deck style consistent: red title bar, white canvas, black primary text, red emphasis.
- Make the screenshot or visual evidence easy to inspect.
- Use short explanation blocks, not long paragraphs.
- Use red annotations sparingly and consistently.
- Preserve one main message per slide.

## Source Evidence

Current selected references:

- `S03`: system diagram plus right-side improvement content, target, and timeline.
- `S04`: system diagram with multiple red checks plus concise right-side notes.
- `S05`: final-stage system diagram with multiple red checks plus right-side notes.
- `S06`: full-page app business matrix, useful for system/page structure overview.
- `S07`: full-page system architecture overview.
- `S08`: table-like process/screenshot view with bottom warning or takeaway strip.
- `S09`: table-like process/screenshot view with compact legend and bottom notes.

Candidate sheet:

- `work/screenshot-candidates/screenshot-candidates.png`
- `work/screenshot-candidates/candidate-map.txt`

## Screenshot Source Priority

Use this order when selecting screenshot assets:

1. **PPT maker provides screenshots**: Use supplied screenshots directly when they are accurate, recent, and safe to show.
2. **Extract from source materials**: Crop screenshots from provided PPT, PDF, Word, image files, or exported system documents when the user provides them.
3. **Capture from a real accessible system**: If the user provides a local app, prototype, URL, or browser state and grants access, capture screenshots from the real rendered page.
4. **Render from owned source files**: If the workspace contains HTML, frontend code, dashboards, diagrams, or prototypes, render them and screenshot the output.
5. **Create a schematic or mockup**: If no real screenshot exists, create a clean schematic, wireframe, or conceptual mockup from the outline.
6. **Use image generation**: Use image generation only for conceptual scenes, product mockups, abstract system visuals, or presentation-style images, not as evidence of a real system.

## Real Screenshot Vs Mockup Boundary

- Do not fabricate a real product screenshot from the outline and present it as if it came from the actual system.
- If the slide needs factual product/system evidence and no screenshot is available, ask for screenshots or state that the page will use a schematic/mockup.
- Generated or reconstructed UI visuals must be treated as `schematic`, `mockup`, `concept visual`, or `illustrative view`.
- Use generated images for business scenes, cover visuals, conceptual mockups, or abstract technology visuals.
- Use native diagrams or clean recreated wireframes for system logic, page structure, or module relationships when real screenshots are missing.
- Prefer real screenshots for project reports, product方案, implementation reviews, and training pages that discuss actual systems.

## Asset Recording

- Save reusable screenshot assets under `assets/screenshots/` when they are meant to be reused.
- Record source, date, and treatment in `assets/screenshots/source-notes.txt`.
- Mark whether each asset is `real screenshot`, `extracted screenshot`, `captured screenshot`, `rendered prototype`, `schematic`, `mockup`, or `generated visual`.
- Blur, crop, or mask sensitive information before inserting screenshots into the final deck.

## Layout Family

### 1. Left Image, Right Notes

Use as the default when the screenshot is roughly square or 4:3 and needs explanation.

Structure:

- Left: large screenshot or system visual.
- Right: 3-4 short note blocks such as problem, change, target, timing.
- Use red boxes, checkmarks, or callout numbers on the screenshot only for key areas.

Reference: S03-S05.

### 2. Top Image, Bottom Notes

Use when the screenshot is wide, table-like, or needs full-width readability.

Structure:

- Top: full-width screenshot, table view, process view, or architecture screenshot.
- Bottom: one concise takeaway strip or 2-3 short notes.
- Keep the bottom notes shallow so the screenshot remains dominant.

Reference: S08-S09.

### 3. Full Visual Overview

Use when the screenshot or architecture view is the main content and text would only repeat it.

Structure:

- Large visual centered or nearly full-width.
- Minimal notes, legend, or 1-2 callouts.
- Use for system overview pages, app structure, architecture overview, or page map.

Reference: S06-S07.

### 4. Before And After Screens

Use when comparing current state vs target state, old process vs new process, or before/after UI.

Structure:

- Two matched screenshots or schematic views.
- Clear labels: current / target, before / after, old / new.
- One bottom conclusion strip.
- Use red only to mark the changed or problematic area.

### 5. Step Screenshot

Use for training pages or operation steps.

Structure:

- One screenshot per slide when possible.
- Use numbered red callouts for 2-4 actions.
- Put short step notes beside or below the screenshot.
- Avoid cramming many steps into one screenshot page.

## Annotation Rules

- Use red rectangles, red checkmarks, thin arrows, or numbered red dots.
- Limit annotations to 1-5 per slide.
- Use callout numbers when text labels would clutter the screenshot.
- Keep annotation strokes thin and professional.
- Avoid large decorative shapes, heavy shadows, or too many colors.
- If the screenshot is dense, crop to the relevant region before annotating.

## Selection Rules

- If the image is narrow or square and needs explanation, use left image/right notes.
- If the image is wide or table-like, use top image/bottom notes.
- If the whole point is the visual overview, use full visual overview.
- If the message is change, migration, or improvement, use before/after or left image/right notes.
- If the page teaches operation steps, use step screenshot.
- If there is no real screenshot and factual evidence matters, ask for screenshots or use a clearly labeled schematic.
