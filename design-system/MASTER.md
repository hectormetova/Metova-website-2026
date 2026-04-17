# Metova 2026 — Light Theme Design System (MASTER)

**Version:** 2.0 · **Status:** Source of Truth · **Last updated:** 2026-04-17

This file is loaded first before building any page. Page-specific deviations live in `design-system/pages/<page>.md` and override the rules below for that page only. If a page file does not exist, use this file exclusively.

---

## 1. North Star

**Who we are.** Metova is an end-to-end digital transformation agency. We ship custom software, cybersecurity, IoT, cloud, and AI solutions to enterprise clients. Since 2006.

**What the redesign must do.**
1. Modernize the legacy interface without erasing the brand equity (green accent, editorial voice).
2. Reduce visual clutter — fewer surfaces, clearer hierarchy, larger negative space.
3. Make complex services feel accessible and transparent — readable typography, plain-language heads, visible numbers.

**Design principles (decide conflicts with these).**
- **Paper first.** The site lives on paper (`#F8F8F8`). Darkness is a guest, not a home.
- **Editorial, not decorative.** Typography carries the design. Chrome is quiet.
- **Signal over shimmer.** Numbers, proofs, and system telemetry > gradients and glow.
- **One accent.** Lime is the only color that draws the eye. Everything else is ink, paper, or hairline.
- **Quiet craft.** If a hover, shadow, or animation is noticed before the content, it's wrong.

---

## 2. Foundations

### 2.1 Color tokens

```css
/* Surfaces — light (default context) */
--paper:         #F8F8F8;   /* base background */
--paper-raised:  #FFFFFF;   /* cards, inputs, elevated tiles */
--paper-sunk:    #EEEEEE;   /* alternating sections, inactive chips */

/* Text on paper */
--ink:           #0A0A0A;   /* primary — H1..H3, body emphasis */
--ink-2:         #3A3A3A;   /* secondary — body, descriptions */
--ink-3:         #6B6B6B;   /* tertiary — captions, placeholders, labels */
--ink-disabled:  #B5B5B5;   /* disabled */

/* Hairlines */
--hairline:       rgba(10,10,10,0.08);   /* default border */
--hairline-strong:rgba(10,10,10,0.16);   /* hover border, focused card */

/* Brand */
--lime:          #BAEB42;   /* accent / CTA highlight — only on ink or paper-raised backgrounds */
--olive:         #6E8F12;   /* text-safe green on paper (AA 4.5:1 on #F8F8F8) */
--lime-soft:     #F0F9E6;   /* chip background, hover wash */
--lime-soft-2:   #EAF6D3;   /* pressed chip, accent panel */

/* Inverted (dark bands only — hero of Home/AI-Delivery + bottom CTA bands) */
--ink-bg:        #0A0A0A;
--ink-bg-2:      #141414;   /* elevated surface inside dark band */
--paper-on-ink:  #F8F8F8;
--ink-hairline:  rgba(248,248,248,0.10);

/* Status / data (required for IoT, cyber, cloud, AI service content) */
--status-info:   #3B82F6;   /* cloud, data streams */
--status-ok:     #10B981;   /* uptime, live */
--status-warn:   #F59E0B;   /* attention */
--status-crit:   #DC2626;   /* incidents, security */
```

**Contrast requirements.** All body copy meets WCAG AA 4.5:1 on its background. Verify before ship:
- `--ink` on `--paper` → 19.9:1 ✓
- `--ink-2` on `--paper` → 9.7:1 ✓
- `--ink-3` on `--paper` → 5.2:1 ✓
- `--olive` on `--paper` → 4.6:1 ✓ (use for green text)
- `--lime` on `--paper` → 1.6:1 ✗ — **NEVER use `--lime` for text on paper.** Use `--olive` or invert the surface.
- `--lime` on `--ink-bg` → 13.4:1 ✓

### 2.2 Typography

**Primary typeface.** Geist (weights 300–800). Fallback: `system-ui, sans-serif`.
**Editorial accent.** Instrument Serif (italic only — `ital@1`). Used *sparingly* for a single emphasized word or pull-quote.
**Mono.** JetBrains Mono (400, 500). Used for labels, stats, telemetry, code.

**Type scale (locked).**

| Token | Size/Leading | Weight | Tracking | Use |
|---|---|---|---|---|
| `display` | 72/68 | Geist 500 | −0.0375em | Hero only |
| `h1` | 56/60 | Geist 500 | −0.03em | Page title |
| `h2` | 40/44 | Geist 500 | −0.025em | Section title |
| `h3` | 28/32 | Geist 500 | −0.02em | Subsection |
| `h4` | 20/28 | Geist 500 | −0.01em | Card title |
| `body-l` | 20/32 | Geist 400 | 0 | Hero lede, featured intro |
| `body` | 16/26 | Geist 400 | 0 | Default |
| `body-s` | 14/22 | Geist 400 | 0 | Fine print, meta |
| `caption` | 13/18 | Geist 500 | 0.01em | Captions |
| `mono-label` | 11/14 | JBM 500 | 0.14em, UPPERCASE | Section tags, telemetry |

**Rules.**
- Display and H1 get `-0.0375em` / `-0.03em` tracking. No other size gets negative tracking beyond −0.025em.
- Body leading is 1.625 (26px on 16px). Never tighter than 1.5 on paper.
- Line length: 60–75ch for body. Enforce with `max-w-prose` or explicit `max-w-[68ch]`.
- Italic serif appears in one place per section, max. Never in buttons, labels, or nav.

### 2.3 Spatial system

**Container.** `max-width: 1280px` — locked. No `max-w-6xl` / `max-w-7xl` stragglers.
**Gutter.** 20px (mobile) → 40px (desktop) on `px-5 md:px-10`.
**Grid rhythm.** `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`. Do not invent intermediate values.
**Section vertical padding.** `py-24 md:py-32` default. Hero: `pt-32 pb-10` (min-h locked). CTA band: `py-24`.

### 2.4 Shape

**Radius scale.** `4 · 8 · 12 · 16`.
- `4` — inputs, chips, pills (`rounded-[4px]` or `rounded-full` for pills)
- `8` — default card, button (reduced chrome)
- `12` — featured tile, case-study card
- `16` — hero panels, CTA band

**No `rounded-xl` / `rounded-2xl` / `rounded-3xl`** unless a page override explicitly reopens the scale.

### 2.5 Elevation / shadow

One layered system. Tinted low-opacity, never flat grey.

```css
--shadow-1: 0 1px 2px rgba(10,10,10,0.04),
            0 2px 6px rgba(10,10,10,0.04);            /* cards at rest */
--shadow-2: 0 4px 12px -4px rgba(10,10,10,0.08),
            0 8px 20px -8px rgba(10,10,10,0.06);      /* hover, floating */
--shadow-3: 0 10px 30px -12px rgba(10,10,10,0.12),
            0 20px 40px -20px rgba(10,10,10,0.08);    /* modals, sticky nav */
--shadow-lime: 0 20px 40px -16px rgba(110,143,18,0.18); /* lime CTA only */
```

No plain `shadow-md` / `shadow-lg`. No `filter: drop-shadow` unless the element is SVG.

---

## 3. Surfaces & Inversion

Three surface contexts only:

| Context | Background | Text | When |
|---|---|---|---|
| **Paper** (default) | `--paper` | `--ink` / `--ink-2` | 95% of the site |
| **Paper Raised** | `--paper-raised` (`#FFFFFF`) | `--ink` | Cards, inputs, modals on paper |
| **Ink Band** | `--ink-bg` | `--paper-on-ink` | Hero of Home + AI-Delivery; bottom CTA band on every page |

**Inversion rules.**
- Ink bands are *structural* — they bookend the page. They never appear mid-page as a decorative surface.
- Inside an Ink band, lime is the primary accent (high contrast). Use `--lime` freely for headings and CTA text.
- The `.noise-layer` global overlay must be hidden inside `.dark-section` — `mix-blend-mode: overlay` muddies near-black.
- Logo: `Metova_Logo_Dark.png` on paper, `Metova_Logo_White.png` on ink. Enforce per surface, not per page.

---

## 4. Components

### 4.1 Buttons

Three variants. Rename the legacy `btn-hover-primary` / `btn-hover-light` classes to the semantic names below.

| Class | Fill | Text | Border | Hover | Use |
|---|---|---|---|---|---|
| `.btn-primary` | `--ink` | `--paper-on-ink` | none | fill → `#1A1A1A`, lime underline slides in | Default CTA |
| `.btn-accent` | `--lime` | `--ink` | none | shadow `--shadow-lime` | High-conversion CTAs (hero, contact) |
| `.btn-ghost` | transparent | `--ink` | `1px --hairline-strong` | border → `--ink`, background `--paper-sunk` | Secondary actions |

**Specs (all variants).** 44px min height (a11y). Padding `12px 20px`. Radius `8`. Font `Geist 500 16/20`. Arrow icon `12×12`, vertically centered. Focus-visible ring: `2px` offset `2px` using `--ink` on paper / `--lime` on ink.

### 4.2 Pills, chips, tags

- Filter pill: `rounded-full`, `padding 8px 20px`, `border 1px --hairline`, `text --ink-2`. Active: `bg --ink`, `text --lime`, `border --ink`.
- Mono tag: `mono-label` on `bg --lime-soft`, `color --olive`. Use for section tags, case-study categories.
- Numbered index (01, 02…): `mono-label` in `--olive`. No chip around it — just the number.

### 4.3 Cards

- **Service card** (paper): `bg --paper-raised`, `border 1px --hairline`, `radius 8`, `padding 24–32`. Hover: `border --hairline-strong`, lift `translateY(-2px)`, `--shadow-2`.
- **Case card** (paper, featured): `radius 12`, `min-height 456px`, tinted hover shadow. Media fills top 60%.
- **Stat tile**: huge number in `mono`, no background, hairline top border only, min 160px tall.
- **Quote card**: no border, large `display` type in Geist 500, attribution in `caption` + `--ink-3`.

### 4.4 Inputs (Contact form)

- Background `--paper-raised`, border `1px --hairline`, radius `8`, padding `12px 16px`, text `body` in `--ink`.
- Focus: border `--ink`, ring `2px --lime-soft`, shadow `--shadow-1`.
- Label: `caption` in `--ink-2`, 6px gap above input.
- Error: border `--status-crit`, helper text in `--status-crit` at 13px.
- Always pair `<label for>` with input `id`. No placeholder-as-label.

### 4.5 Nav

- Floating: `absolute top-0` on hero pages (ink hero) / `sticky top-0 bg-paper/80 backdrop-blur` on paper heroes.
- Logo swap: automatic via surface context (see §3).
- Links: `body` in `--paper-on-ink` or `--ink-2` depending on surface. Hover: `--lime`.
- CTA: `.btn-accent` variant in nav, always labeled "Schedule a Speed Audit" with right arrow.

### 4.6 Footer

- Ink band. Same as §3 Ink surface rules.
- Four-column on desktop (Company / Services / Resources / Legal), single column on mobile.
- Newsletter input on right, mono label above.
- Bottom bar: `--ink-3`, `body-s`, hairline top border (`--ink-hairline`).

---

## 5. Motion

- **Duration.** 150–300ms. Default `200ms`. Page-load reveals `900ms` with staggered delays (80/220/360/500/640ms) — already in `.reveal-N`.
- **Easing.** `cubic-bezier(0.2, 0.8, 0.2, 1)` for reveals and layout transitions. `ease` for color/opacity only.
- **Only animate `transform` and `opacity`.** Never `width`, `height`, `top`, `left`.
- **Never `transition-all`.** Always enumerate properties.
- **`prefers-reduced-motion: reduce`** disables all transitions and animations. Already wired.
- **No hover scale on cards.** Use `translateY(-2px)` max. Scale transforms cause layout shift and read as "bouncy."

---

## 6. Iconography

- **Library.** Lucide (CDN or inline SVG). No mixing with other sets.
- **Grid.** 24×24.
- **Stroke.** 1.75px, rounded caps and joins.
- **Color.** `currentColor` — inherits from text.
- **Never use emoji as a UI icon.** Banned.
- **Icon badge** (when icon needs a container): `48×48`, `radius 8`, `bg --lime-soft`, icon in `--olive`. On ink surfaces: `bg rgba(186,235,66,0.15)`, icon in `--lime`.

---

## 7. Imagery

- **Portraits (team, leadership).** 4:5 aspect, radius `12`, full-color photography. No grey placeholder silhouettes in production.
- **Case-study media.** 4:3 or 3:2. Subtle color treatment allowed (low-opacity lime or ink overlay `mix-blend-mode: multiply`), not both.
- **Hero imagery (ink band).** Dark, editorial, technical. 75% black overlay locked. No stock-photo tropes — prefer product screens, systems diagrams, abstract typographic compositions.
- **Decorative gradients.** At most one radial lime glow (`opacity < 0.18`, `mix-blend-mode: screen`) per page. No stacked gradient soup.

---

## 8. Accessibility (non-negotiable)

- Body text 16px minimum on mobile.
- All interactive elements ≥ 44×44px touch target.
- Visible focus state on every interactive element. No `outline: none` without a replacement.
- Tab order matches visual order.
- Every image has `alt`; decorative images have `alt=""` + `aria-hidden`.
- Icon-only buttons carry `aria-label`.
- Form inputs use `<label for>` — placeholder is never the label.
- Color is never the only signal (pair with icon, text, or pattern).
- Respect `prefers-reduced-motion`.

---

## 9. Anti-patterns (reject on sight)

- Default Tailwind blue/indigo as primary.
- Flat `shadow-md` / `shadow-lg` (unfilled of color).
- Emoji as a UI icon.
- `transition-all`.
- Hover `scale(1.05)` on cards (layout shift).
- Two font families other than Geist + Instrument Serif + JetBrains Mono.
- Glass / frosted cards on paper (fights the paper context).
- Gradients on text for "AI flair" (unless strategically for hero word).
- Stock-photo businesspeople pointing at laptops.
- Any dark-theme token inside a paper context (e.g. `rgba(255,255,255,0.08)` borders).
- Mixed icon sets.

---

## 10. Stack & tooling

- **CSS.** Tailwind via CDN + shared `/assets/site.css`. Custom tokens consolidated in `site.css` `:root`.
- **Fonts.** Google Fonts (Geist, Instrument Serif, JetBrains Mono) with `preconnect`.
- **JS.** Vanilla in `/assets/site.js` (mobile nav, reveals). No framework unless a page explicitly needs one.
- **Container.** `.container-1280` (1280px max, centered).
- **Dev server.** `node serve.mjs` on `:3000`.
- **Screenshots.** `node screenshot.mjs http://localhost:3000/<page>` — never `file:///`.

---

## 11. How to use this file

Before building or editing any page:

1. Read this file (MASTER).
2. Check `design-system/pages/<page>.md` — if it exists, it overrides MASTER for that page only.
3. If you need to break a MASTER rule for a legitimate reason, create/update the page override file and document why.
4. Do not invent new tokens, new font pairings, or new radii mid-build.
5. Before handing off: run the anti-pattern checklist (§9) as a `grep` pass.
