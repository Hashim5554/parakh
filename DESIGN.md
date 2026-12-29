# PARAKH — Design System

PARAKH is a hardware-proof platform: students in Lahore see a bench video of the
exact tagged unit before paying. Every visual decision below serves that one job.

## Direction contract

- **THESIS** — Proof, not promises. The interface is a bench instrument: matte,
  measured, quiet. Trust is communicated by precision, not decoration.
- **MODE** — Persuade (landing) with an Operate core (proof modal, tracker).
  Expression is allowed in the hero; the decision surfaces stay clinical.
- **FORM** — Dark, matte, architectural. One accent (signal amber) used only for
  the brand mark and the "held" state. Green/red reserved for pass/fail only.
- **FINISH** — Zero AI-slop tells: no gradient text, no glowing blobs, no tilt
  cards, no scroll-fade-ins, no intro splash, no kicker labels, no scale-hovers.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0A0A0C` | Page ground |
| `--bg-elevated` | `#131316` | Cards, modal chrome |
| `--bg-media` | `#0D0D10` | Image wells |
| `--line` | `rgba(255,255,255,0.09)` | Hairlines |
| `--line-strong` | `rgba(255,255,255,0.19)` | Interactive borders |
| `--ink` | `#F4F4F5` | Primary text |
| `--ink-2` | `#A1A1AA` | Secondary text |
| `--ink-3` | `#6B6B74` | Metadata only |
| `--amber` | `#F5A623` | Brand mark, held state |
| `--ok` / `--no` | `#22C55E` / `#F43F5E` | Pass / fail semantics only |

## Typography

- Display and body: system UI stack (SF Pro / Segoe). No webfont cost, native
  optical sizing.
- Tabular figures (`font-variant-numeric: tabular-nums`) on every price, tag ID,
  measurement, and timestamp.
- Scale: display clamp(2.75rem → 5rem), section clamp(1.75rem → 2.25rem),
  body 0.9375rem, metadata 0.6875rem. Tracking: display −0.035em, body normal.
- Weight carries hierarchy; size steps stay small (no 4rem jumps).

## Motion

- Durations: press 110ms, micro 160–200ms, panels 260ms. Ease-out everywhere:
  `cubic-bezier(0.22, 1, 0.36, 1)`.
- Entrances start from `opacity: 0; translateY(6px)` or `scale(0.975)` — never
  `scale(0)`, never scroll-triggered reveals.
- Buttons: `scale(0.97)` on `:active` (via `.press`), no hover-scale.
- `prefers-reduced-motion`: transforms removed, opacity kept.

## Components

- **Buttons** — one pair: solid white primary, hairline secondary. Radius-full,
  44px height. Underlined text links for tertiary.
- **Cards** — flat, hairline border, media on top, metadata row below. Hover:
  border brightens + image scales 1.03. No shadow stacking, no nesting.
- **Tabs/filters** — text + single hairline underline that slides (layoutId).
- **Modal** — centered scale 0.975 → 1 with opacity; overlay `blur(14px)`.
- **Drawer** — slides from the right, spring `damping 1.0, response 0.32`.

## Voice

Technical-dry, Lahore-specific, numbers over adjectives. "Rs. 0" is a feature —
say it plainly. No superlatives, no "seamless", no invented urgency.
