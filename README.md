# Personal PPT Skill

The canonical source for the `personal-ppt-style` Codex skill. The skill contains the user's Chinese business-PPT workflow, confirmed page-family rules, editable template catalog, visual system, outline-confirmation gate, and pre-delivery QA rules.

## Repository Scope

Tracked:

- `personal-ppt-style/SKILL.md`, `agents/`, `references/`, `scripts/`, and reusable `assets/`.
- `assets/template.pptx` and generic reusable visual assets.

Not tracked:

- Real project decks, payment training source decks, generated deliverables, candidate previews, and local analysis artifacts.
- Original example decks and screenshots that may contain internal business material.

## Two-Computer Workflow

Use this repository as the only source of truth. Each computer should use a clone of the same repository, then make the skill available from that clone under its Codex skills directory.

Before using the skill on either computer:

```powershell
git pull --ff-only
```

When a feedback-driven change is accepted:

```powershell
git add personal-ppt-style VERSION README.md .gitignore
git commit -m "Improve personal PPT skill"
git push
```

On the other computer, run `git pull --ff-only`, then start a new Codex task or refresh Codex so it loads the new skill files.

## Feedback Loop

For an issue found on any computer, retain the original request, confirmed blueprint, generated PPTX, relevant page screenshot, and a short expected-versus-actual note. Use these artifacts to update this repository, validate the skill, increment `VERSION`, commit, and push. Do not make an uncommitted local-only change to an installed copy.
