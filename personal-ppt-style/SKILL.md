---
name: personal-ppt-style
description: Generate, edit, and polish PowerPoint presentations in the user's personal presentation style. Use when the user asks to create PPTs from outlines or documents, revise slide decks, beautify PowerPoint files, convert content into presentations, or make slides match the user's preferred visual, writing, and layout style.
---

# Personal PPT Style

## Overview

Create PowerPoint decks that match the user's personal style rather than generic presentation defaults. Prioritize visual consistency, crisp executive messaging, structured layouts, and reusable slide patterns.

## Deck Assembly

- Treat project reports, product proposals, and training decks as deck-level scenarios, not single slide types.
- Convert every request into a structured deck blueprint before selecting pages or writing slide copy. This applies equally to a one-sentence topic, loose notes, source documents, and an already-written outline.
- Build the narrative first, then choose each slide from the relevant page family: agenda, section divider, executive summary, basic content, left-right split, screenshot explanation, big-image viewpoint, flow/architecture, timeline/roadmap, table/comparison, or data/chart.
- Select layouts from the information task of each slide, not from the deck label alone.
- Keep one visual language across the deck while varying page structures enough to support the story.

## Workflow

1. Identify the deck scenario, audience, language, approximate slide count, delivery setting, and available source material. Infer reasonable defaults from the request; ask only when a missing fact would make the content materially inaccurate.
2. Read `references/outline-planning.md`, then transform the input into a deck blueprint with a narrative arc, section structure, and one planned message per slide. Preserve facts from the input and label any assumptions rather than inventing evidence.
3. Present the full blueprint to the user and wait for explicit confirmation or requested edits. Do not create the PPT before the user confirms the blueprint, unless the user explicitly asks to skip confirmation and proceed directly to a draft deck.
4. Incorporate the user's blueprint edits and restate the revised plan when the edits materially change the narrative, section order, page count, evidence, or slide-family choices.
5. Read `references/style-guide.md` and `references/reference-deck-contract.md` before making design decisions. When a user names a `demo.pptx` or other reference deck, treat the named deck as the visual source of truth for any explicitly requested page or element; do not approximate it from memory, screenshots, or the color palette.
6. Read `references/writing-rules.md` before drafting slide titles, subtitles, bullets, and speaker-facing phrasing.
7. Read `references/slide-patterns.md` when choosing layouts or building a deck from an outline.
8. Read `references/executive-summary-family.md` when building executive summaries, report openings, management updates, project overviews, decision requests, or operating review summaries.
9. Read `references/basic-content-family.md` when building ordinary title-plus-points slides.
10. Read `references/left-right-family.md` when building explanation-plus-evidence, text-plus-visual, screenshot-plus-notes, or diagram-plus-notes slides.
11. Read `references/screenshot-family.md` when building screenshot explanation, product UI evidence, system screenshot, mockup, or generated visual-evidence slides.
12. Read `references/flow-architecture-family.md` when building business flows, swimlanes, sequence diagrams, state transitions, system architecture, department structure, business structure, or transaction/asset flows.
13. Read `references/big-image-viewpoint-family.md` when building a concept-led or image-led body slide for a key viewpoint, product value, project philosophy, service experience, results showcase, or training transition.
14. Read `references/timeline-roadmap-family.md` when building roadmaps, milestones, stage updates, cross-team plans, launch plans, operating cycles, or long-term governance plans.
15. Read `references/table-comparison-family.md` when building comparison tables, matrices, capability lists, checklists, issue tables, progress tables, or structured comparison pages.
16. Read `references/data-chart-family.md` when building KPI summaries, trend charts, target progress, ranking comparisons, composition charts, funnel conversion, operational dashboards, or metric-driven slides.
17. Read `references/icon-library.md` when choosing icons, sourcing new icon assets, or deciding whether to use image generation for visual assets.
18. Review `work/example-analysis.json` if it exists and the task depends on matching the user's example decks.
19. Use `assets/template.pptx` as the starting deck when it exists. It is an editable 49-page template catalog, not a prescribed final-deck sequence: retain the fixed cover and closing, select only pages that fit the outline, then remove unused catalog pages before delivery. When the user supplies or names a specific demo deck, copy its requested cover and closing slides directly before editing content; preserve their page chrome, logo, geometry, and hierarchy.
20. Prefer conclusion-first titles, sparse body text, clear visual hierarchy, and one main message per slide.
21. Read `references/qa-checklist.md` and apply its layout, content, and evidence checks before delivery. Treat cover, closing, flow, state-transition, swimlane, sequence, and architecture pages as high-risk pages requiring an individual visual sign-off.
22. Render every finished slide and inspect it at full size. Do not rely only on a montage, because clipped text, off-canvas shapes, connector collisions, and unintended title wrapping can be hidden there.
23. If the output does not match the user's style, update the relevant reference file so the skill improves for future decks.

## Personalization Inputs

When the user provides examples or preferences, extract reusable rules into these files:

- Put visual identity, colors, typography, spacing, chart styling, and do-not-use rules in `references/style-guide.md`.
- Put reusable slide types, layout recipes, and composition patterns in `references/slide-patterns.md`.
- Put ordinary title-plus-points slide families in `references/basic-content-family.md`.
- Put executive summary, management update, decision request, and project overview rules in `references/executive-summary-family.md`.
- Put left-right split slide families in `references/left-right-family.md`.
- Put screenshot source, screenshot treatment, and annotation rules in `references/screenshot-family.md`.
- Put large-image viewpoint selection, image evidence boundaries, and presentation-style copy rules in `references/big-image-viewpoint-family.md`.
- Put flow, architecture, sequence, state, swimlane, and diagram-rendering rules in `references/flow-architecture-family.md`.
- Put roadmap, milestone, stage update, cross-team schedule, and operating-cycle rules in `references/timeline-roadmap-family.md`.
- Put table, matrix, checklist, and comparison-page rules in `references/table-comparison-family.md`.
- Put KPI, trend, target, ranking, composition, funnel, and chart-style rules in `references/data-chart-family.md`.
- Put icon selection, styling, sourcing, and library organization rules in `references/icon-library.md`.
- Put title style, wording preferences, language rules, bullet density, and narrative habits in `references/writing-rules.md`.
- Put input-normalization, scenario-based narrative arcs, blueprint fields, and evidence/assumption boundaries in `references/outline-planning.md`.
- Put required pre-delivery layout, rendering, content, and evidence checks in `references/qa-checklist.md`.
- Put page-by-page template selection decisions in `references/template-selection.md`.
- Put reference-deck reuse, cover/closing fidelity, and title-fitting rules in `references/reference-deck-contract.md`.
- Put reusable source assets, templates, fonts, logos, icons, and example decks in `assets/`.

## Output Standards

- Build the actual presentation artifact, not just an outline, when the user asks for a PPT.
- Keep slides designed for scanning: short titles, limited bullets, strong alignment, and purposeful whitespace.
- Use diagrams, charts, tables, icons, or images only when they clarify the message.
- Avoid decorative effects that are not explicitly part of the user's style.
- Preserve user-provided terminology, names, numbers, and source meaning.
- Call out assumptions when source material is incomplete.
- Treat unverified limits, rates, partner lists, operating time windows, and other time-sensitive business facts as reference material, not current truth. Add an audience-appropriate source or current-configuration note when they are included.

## Resources

- `references/style-guide.md`: visual style rules.
- `references/slide-patterns.md`: reusable slide layout patterns.
- `references/basic-content-family.md`: ordinary title-plus-points template family.
- `references/executive-summary-family.md`: executive summary, management update, decision request, and project overview pages.
- `references/left-right-family.md`: flexible left-right split template family.
- `references/screenshot-family.md`: screenshot source, layout, treatment, and annotation rules.
- `references/big-image-viewpoint-family.md`: concept-led and image-led body slides, image selection, and evidence boundaries.
- `references/flow-architecture-family.md`: flow, architecture, sequence, state, swimlane, and diagram-rendering rules.
- `references/timeline-roadmap-family.md`: roadmaps, milestones, phase updates, cross-team schedules, and operating cycles.
- `references/table-comparison-family.md`: table, matrix, checklist, and comparison-page rules.
- `references/data-chart-family.md`: KPI, trend, target, ranking, composition, funnel, and chart-style rules.
- `references/icon-library.md`: icon sourcing, visual asset generation, styling rules, and semantic categories.
- `references/writing-rules.md`: language and narrative rules.
- `references/outline-planning.md`: rules for converting any user input into a presentation blueprint.
- `references/qa-checklist.md`: mandatory pre-delivery visual, layout, content, and evidence checks.
- `references/template-selection.md`: page-by-page choices for the user's personal master template.
- `references/reference-deck-contract.md`: rules for honoring user-named example decks and fixed cover/closing pages.
- `assets/template.pptx`: editable 49-page personal template catalog; preferred starting deck for new PPTs.
- `assets/icons/`: curated personal icon library, organized by semantic category.
- `assets/images/`: generated or sourced PPT visual assets such as hero images, scenario images, mockups, and transparent cutouts.
- `assets/screenshots/`: real screenshots, extracted screenshots, generated mockups, and source notes for screenshot explanation pages.
- `assets/diagrams/`: reusable diagram source files, rendered diagram assets, and provenance notes.
- `assets/examples/`: optional example decks that represent the user's style.
- `scripts/analyze_examples.py`: summarize example deck size, fonts, colors, density, and media usage.
