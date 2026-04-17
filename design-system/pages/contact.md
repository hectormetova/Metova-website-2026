# Contact (`contact.html`) — Overrides

**Deviates from MASTER because:** Contact is the lead-capture page and must feel accessible, not premium-exclusive. Light hero keeps the inquiry feel transparent. This file also documents form rules.

## Hero
- Surface context: **paper** (not ink).
- Headline: H1 (not display). Single-sentence, no editorial italic.
- Supporting copy: `body-l` in `--ink-2`. Max 2 lines.
- Soft lime `hero-glow` radial behind the headline, `opacity ≤ 0.14`, `mix-blend-mode: screen`. Already implemented — keep.
- No image, no video, no mono telemetry label (keeps the page visually quiet).

## Layout (main)
- Two columns on desktop (`lg:grid-cols-[1fr_440px]`), single column on mobile.
- Left (1fr): value props — three feature rows stacked. Each row is a horizontal card: icon badge (MASTER §4.3) + H4 + body paragraph. **No dark feature rows — use paper-raised.**
- Right (440px): form card.

## Form card
- Background: `--paper-raised`.
- Border: `1px --hairline`.
- Radius: `12` (featured tile).
- Padding: `32px` desktop, `24px` mobile.
- Shadow: `--shadow-1` at rest, `--shadow-2` on focus-within.

### Fields (per MASTER §4.4)
- Name, Email, Phone (optional), Company — all text inputs.
- Industry — select.
- Service of interest — select (6 options: Digital Consulting, Custom Software, AI Product Development, IoT & Emerging Tech, UX/UI Design, Other).
- Budget range — select (5 options).
- Message — textarea, `min-height: 140px`, 4 visible rows.
- Submit: `.btn-accent`, full-width on mobile, right-aligned on desktop.

### Form rules
- Every input has a visible `<label for>` above it.
- Required fields marked with `--olive` asterisk (never red by default; red only on error after submit).
- Error state: border `--status-crit`, helper text in `--status-crit` at 13px below input.
- Success state after submit: replace form with paper-raised card containing ✓ icon (Lucide Check-circle in `--olive`), confirmation heading H3, "what happens next" body paragraph.

## CTA band (bottom)
- MASTER §3 ink band — consistent with the rest of the site.

## Remove from current contact.html
- `.feature-row { background: rgba(255,255,255,0.03); border: rgba(255,255,255,0.08) }` — DELETE. Dark tokens in paper context.
- `.icon-badge-dark` — RENAME to `.icon-badge` and use MASTER §6 spec.
- Any `rgba(255,255,255,...)` values on sections that sit on paper — audit and replace.
