# Icon And Visual Asset Library

Use this file when choosing, creating, sourcing, or adding icons and other reusable visual assets for the user's PPT style.

## Fixed Style

- Keep the deck's macro style unchanged: red title bar, white content canvas, black primary text, red emphasis.
- Use icons as semantic markers, not decoration.
- Prefer one consistent icon source and style within a deck.
- Prefer line icons or simple filled icons that still read clearly at small sizes.
- Place icons in circular containers when using B03/B09-style concept or step cards.
- Avoid mixing cartoon, 3D, gradient, emoji, or stock illustration icons.

## Color Rules

Default icon colors:

- Primary red: `#C00000` or nearby.
- Deep red: `#D80012` when stronger emphasis is needed.
- Business blue: `#4472C4` for platform, system, data, and technology concepts.
- Green: use sparingly for institution, confirmation, success, or compliance.
- Neutral gray/black: use for secondary icons.

Per-slide limits:

- Use one accent family for most icons.
- Use up to three icon colors only when color encodes categories.
- Do not use rainbow icon sets.

## Sourcing Rules

Preferred open-source icon families:

- Lucide: first choice for clean line icons and concept cards.
- Tabler Icons: second choice when Lucide lacks a specific business/system concept.
- Remix Icon: third choice when a slightly heavier UI/business icon is needed.

Use this order for new small semantic icons:

1. Reuse an existing icon from `assets/icons/` if it matches the meaning and style.
2. Source a new SVG from Lucide, Tabler Icons, or Remix Icon.
3. Normalize the SVG to the deck style and save it under `assets/icons/<category>/`.
4. Record the source, license, and retrieval date in `assets/icons/source-notes.txt`.
5. Only use generated bitmap art when the required asset is not a simple semantic icon.

When adding icons from external sources:

- Prefer SVG originals.
- Keep license metadata in `assets/icons/source-notes.txt`.
- Normalize stroke weight, size, and color before using them in a deck.
- Export PNG only when PowerPoint rendering requires it; keep SVG when possible.
- Do not mix icon libraries on one slide unless the icons have been normalized enough to look like one family.

Recommended normalization:

- Use a 24 x 24 viewBox for line icons when possible.
- Use round line caps and joins when the source supports them.
- Keep stroke weight visually close to 1.8-2.2 px at 24 px.
- Remove gradients, shadows, multicolor fills, and decorative backgrounds.
- Use the slide container, not the SVG itself, for red circles or light card backgrounds.

## Image Generation Rules

Use image generation for raster visual assets that are not well served by vector icons:

- Cover or closing hero images.
- Large presentation-style visual pages.
- Product, system, or scenario mockups.
- Abstract technology or business backgrounds when a real screenshot is unavailable.
- Transparent cutouts or illustrative objects used as a dominant page visual.

Do not use image generation as the default for small B03/B06/B09-style semantic icons. Prefer SVG icon libraries because they stay crisp, consistent, editable, and easier to recolor.

If using image generation for a PPT visual:

- Follow the image generation skill's default built-in workflow.
- Save final project-bound assets into `assets/images/` or another clearly named asset folder, not only a temporary generated-image folder.
- Keep the style business-like, minimal, clean, red/white/black aligned, and non-cartoon.
- Avoid flashy gradients, stock-photo cliches, dense text inside images, cartoon illustration, and excessive colors.
- For transparent assets, use a flat chroma-key background plus local background removal unless true transparency is explicitly required.

Suggested prompt constraints for generated PPT visuals:

```text
Chinese business PowerPoint visual asset, clean minimal corporate style, white/red/black palette, light technology feel, no cartoon, no flashy gradient, no watermark, no text unless explicitly requested, strong empty space for slide composition.
```

## Folder Structure

Store curated icons under `assets/icons/` by semantic category:

- `business/`: goals, value, strategy, team, organization, product.
- `transaction/`: trade, order, buy, sell, redeem, subscribe, confirm.
- `finance/`: fund, account, holding, asset, money, payment, clearing.
- `system/`: platform, server, API, database, module, integration, workflow.
- `data/`: chart, report, dashboard, calculation, metric, analysis.
- `risk/`: warning, shield, compliance, check, exception, audit.
- `time/`: timeline, clock, calendar, milestone, roadmap.
- `user/`: user, customer, operator, role, permission.
- `process/`: step, arrow, loop, branch, handoff, lifecycle.
- `status/`: success, failure, pending, complete, in-progress.

## Naming

Use stable lowercase filenames:

`<category>-<meaning>-<style>.<ext>`

Examples:

- `transaction-order-line.svg`
- `finance-asset-line.svg`
- `system-platform-line.svg`
- `risk-shield-line.svg`

## Usage Rules

- For concept cards, use one icon per card.
- For step cards, use one icon per step and keep icon size consistent.
- For title-only or text-heavy pages, omit icons unless they materially improve scanning.
- For screenshots, use small red annotation markers instead of large decorative icons.
- For architecture pages, icons may represent layers or systems, but labels matter more than icons.
- For B03/B06/B09-style ordinary content pages, icons should help users scan the point categories; they should not become decoration.

## Minimum Starter Set

Build or source at least these icons before treating the library as usable:

- user
- system/platform
- order
- transaction
- fund
- money/payment
- holding/asset
- confirmation/check
- clock/time
- calendar
- database
- API/interface
- chart/report
- shield/risk
- warning/exception
- process/flow
- team/organization
- goal/target
- document/rule
- module/component
