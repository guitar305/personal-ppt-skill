# Style Guide

## Personal Style Profile

Use this profile as the default unless the user gives a stronger style direction for a specific deck.

- Primary use cases: project reports, product proposals, and course or business training.
- Preferred output language: Chinese PPT.
- Preferred feel: minimal business, light technology, presentation-friendly large-image pages, and operational review pages.
- Style philosophy: flexible and taste-led, but still consistent. Prefer a deck that feels clean, structured, and useful over one that follows a rigid brand system.
- Example deck evidence: existing samples are 16:9, mostly Chinese, business-system oriented, and often use real screenshots, architecture/process pages, agenda pages, and practical training pages.

## Overall Feel

- Professional, clean, structured, and modern.
- Prefer calm confidence over decorative visual noise.
- Make the deck feel intentional, not template-heavy.
- Let the technology feel come from structure, screenshots, diagrams, clean typography, and controlled accent color instead of glowing gradients.

## Layout

- Use strong alignment, clear grids, and consistent margins.
- For a 16:9 960 x 540 working canvas, keep body elements inside a 48 px left/right safe margin and a 96 px to 492 px vertical safe zone. Full-bleed cover, header, background, and footer elements are the only exceptions.
- Check `x + width` and `y + height` for every body element. A partially clipped card, line, label, or table is a defect even when the visible crop looks minor.
- Prefer one main message per slide.
- Use enough whitespace for clarity, but do not make pages feel empty.
- Use two-column layouts for comparison, explanation, and before-after structures.
- Avoid dense slides with more than five bullet lines unless the user explicitly asks for a reference-heavy page.
- Prefer practical business layouts: cover, agenda, section divider, status summary, process, system architecture, comparison, timeline, issue-action, and training steps.
- Use screenshots as real evidence when explaining systems or operations. Frame and annotate them cleanly rather than decorating them heavily.

## Typography

- Use Microsoft YaHei or Microsoft YaHei UI for Chinese decks when available.
- Use SimHei only for heavier title emphasis when it matches the surrounding deck.
- Use short, conclusion-oriented titles.
- Keep body text compact and readable.
- Avoid decorative fonts.
- Typical title sizes can sit around 32-40 pt for content slides, with larger cover titles.
- Typical body text can sit around 14-18 pt when the page is information-heavy, but shorten text before shrinking further.

## Fixed Cover And Closing

- When a user names a demo or reference deck, copy any requested cover or closing slide from that deck instead of reconstructing it from a similar red-and-white style.
- Preserve the original background split, logo, placement, margins, and visual hierarchy of copied fixed pages. Do not add substitute decoration or a recap page.
- Keep a replacement cover title on one line by default. Do not insert manual line breaks merely to fit it.
- Fit a long title by using the inherited title area first, then by widening within the source layout and reducing the font size modestly. If it still cannot remain readable on one line, ask the user to approve a shorter title or an intentional multi-line treatment.
- Use a multi-line cover title only when the source cover itself is multi-line or the user explicitly requests it.

## Color

- Prefer neutral foundations such as white, charcoal, deep navy, and light gray.
- Use one or two clear accent colors sparingly.
- Suitable accent colors based on current examples: deep red (`#C00000` or nearby), bright red (`#D80012`), business blue (`#4472C4`), and cyan (`#00A0E7`).
- Avoid rainbow palettes, large purple gradients, beige-heavy themes, and decorative color effects unless a user sample proves otherwise.
- Use red to mark warnings, key actions, emphasis, or brand-like highlights; use blue/cyan for technology, structure, links, or system concepts.

## Charts And Data

- Highlight the key number or trend.
- Use direct labels where possible.
- Reduce gridlines, borders, and legends that do not support comprehension.
- Keep chart colors consistent with the deck palette.

## Visuals

- Use icons, diagrams, tables, and images to clarify the point.
- Avoid generic stock imagery and purely decorative illustrations.
- Prefer simple system diagrams, process flows, matrices, timelines, and comparison tables.
- Prefer real product screenshots, system screenshots, architecture diagrams, and workflow visuals over abstract illustration.
- For large-image presentation pages, use one strong full-bleed or large-crop image with very little text, not a decorative background behind dense copy.
- For process, state, swimlane, sequence, and architecture diagrams, use deterministic editable shapes or diagram rendering. Do not use image generation to draw text-heavy operational logic.

## Do Not Use

- Overcrowded pages.
- Long paragraph blocks.
- Decorative gradients without purpose.
- Clip art or cartoon imagery unless specifically requested.
- Inconsistent icon styles.
- Too many colors on one page.
- Pages that are so sparse they feel unfinished.
