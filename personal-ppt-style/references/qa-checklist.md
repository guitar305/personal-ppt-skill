# PPT Quality Checklist

Run this checklist after the PPT is generated and before it is delivered.

## Layout Safety

- For the 960 x 540 working canvas, keep normal body content within `x: 48-912` and `y: 96-492`.
- Full-bleed cover backgrounds, top headers, section bands, and footers may intentionally sit outside that body safe zone, but no ordinary card, text box, line, table, icon, or diagram node may run outside the slide canvas.
- Check every element's bounding box: `x >= 0`, `y >= 0`, `x + width <= 960`, and `y + height <= 540`.
- Review diagrams and process pages especially carefully: repeated cards and connector lines are common sources of off-canvas overflow.
- Keep at least 16 px between adjacent text containers unless a table or tightly controlled comparison grid intentionally uses smaller gutters.
- Do not let a connector pass through body text. Create connectors before nodes and labels when building diagrams.

## Text And Tables

- Render every slide at full size and inspect titles, labels, body copy, and footnotes for clipping, unplanned wrapping, or collisions.
- Keep one-line titles on one line. Shorten the title or widen the title area instead of reducing it until it becomes weak.
- In tables, shorten language and split reference tables across pages before shrinking body text below the deck's readable baseline.
- Keep footer notes and source statements visibly separate from body content.

## Reference Deck Fidelity

- When the user names a demo or reference deck, record the source deck and slide numbers used for every copied fixed page.
- Compare the rendered cover and closing slides against the selected source slides at full size. Confirm that the background split, logo, placement, and visual hierarchy were preserved.
- Confirm the cover title is a single line unless the source or the user explicitly calls for a multi-line title. Reject manual line breaks and automatic wrapping introduced only to make a title fit.
- Confirm a requested closing slide was copied from the source rather than replaced by a newly designed summary or thank-you page.

## Diagram Integrity

- Individually inspect every flow, state-transition, swimlane, sequence, and architecture slide at full size.
- Confirm that no connector crosses or touches a node, label, legend, stage header, or explanatory text.
- Confirm ordinary process and state connectors are horizontal or vertical, with no unexplained diagonal lines.
- Confirm a state diagram has a visually dominant main chain, clearly separated confirmation/return paths, and an exception branch placed in a dedicated clear area.
- Confirm connector colors are meaningfully distinct and explained by a compact legend when multiple path types appear.
- Confirm swimlane role or phase labels use a dedicated narrow outer lane rather than occupying the workflow space.

## Content And Evidence

- Confirm every slide advances the approved blueprint and has one primary learning, decision, or explanation job.
- Preserve source facts. Do not convert incomplete examples into claimed current facts.
- For changing facts such as bank limits, partner lists, rates, contracts, SOP time windows, or service availability, state that the information is reference material and that the current system configuration or agreement prevails.
- Clearly distinguish real screenshots and evidence from generated illustrations or conceptual mockups.

## Final Verification

- Reopen or re-import the exported PPTX and verify the expected slide count.
- Run available geometry or overflow checks. If a checker fails because of tooling, inspect every rendered slide individually and document the fallback.
- Verify that the fixed cover and closing page remain present when the personal template is used, and that any user-named source slides were used exactly where requested.
- Confirm the user-requested file name and destination before delivery.
