# Page Overrides

Files here override `../MASTER.md` for a single page. If a file is empty or missing, MASTER applies in full.

## When to create a page override

Only when a legitimate design reason requires deviating from the Master system on one page — not for styling tweaks that should live in MASTER.

Legit reasons (examples):
- Page needs an ink hero band when most pages use paper (e.g. `home.md`, `ai-delivery.md`).
- Page uses a domain-specific color (e.g. status-crit featured on an incidents case study).
- Page has a unique section type not present elsewhere (e.g. interactive timeline).

## Override file format

```markdown
# <Page name> — Overrides

**Deviates from MASTER because:** <one-line reason>

## Hero
- Surface context: `ink` (overrides MASTER §3 default of `paper`)
- ...

## <Other section>
- ...

## Preserved from MASTER
(Explicit callout for anything commonly questioned — e.g. "Form inputs: use MASTER §4.4 exactly.")
```

## Current page files
- `home.md` — ink hero band (default page for the site)
- `ai-delivery.md` — ink hero band, technical diagram section
- `contact.md` — light hero + form layout rules
- `services.md`, `work.md`, `about.md`, `insights.md` — follow MASTER exactly unless added later
