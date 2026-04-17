# Home (`index.html`) — Overrides

**Deviates from MASTER because:** Home is the brand statement page and uses an ink hero band to establish velocity + confidence before the page opens into paper.

## Hero
- Surface context: **ink band** (MASTER §3 — Ink).
- Background: dark editorial image + 75% black overlay (locked).
- Logo: `Metova_Logo_White.png` (MASTER §3 logo rule).
- Headline: Display scale, `--paper-on-ink`, one word in `--lime`, one word in Instrument Serif italic.
- Nav: `absolute top-0`, transparent, links in `--paper-on-ink`.
- Telemetry mono label (`// engine_status …`) sits above the H1 in `mono-label` + `--paper-on-ink/50`.

## Proof strip (after hero)
- Transitions to paper at hero bottom via `hero-gradient` fade (already implemented).
- Client logos in grayscale at `opacity 0.7`, full color on hover. Lucide-style monoline where the brand is word-only.

## Capability slider
- 4 items, `slider-item` pattern. Active item at full opacity, siblings at `0.5`.
- Hover: siblings rise to full opacity with `color` transition only — no layout shift.

## CTA band (bottom)
- Surface context: **ink band**.
- Headline "Let's Build Something Intelligent" (existing copy).
- `.btn-accent` lime CTA.

## Preserved from MASTER
- Type scale, container width, motion rules, icon system.
- Footer is MASTER §4.6 exactly.
