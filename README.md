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

### Install On Another Windows Computer

Clone the repository outside the Codex skills directory, then create a directory junction that points Codex to the tracked skill folder:

```powershell
$repo = "$env:USERPROFILE\Documents\personal-ppt-skill"
git clone https://github.com/guitar305/personal-ppt-skill.git $repo
New-Item -ItemType Junction `
  -Path "$env:USERPROFILE\.codex\skills\personal-ppt-style" `
  -Target "$repo\personal-ppt-style"
```

If that skill path already exists, retain or remove the old local copy before creating the junction. Start a new Codex task or refresh Codex after installation.

Before using the skill on either computer:

```powershell
git -C "$env:USERPROFILE\Documents\personal-ppt-skill" pull --ff-only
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
