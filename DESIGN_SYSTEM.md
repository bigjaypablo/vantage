# Vantage — Design System

## Color Tokens

|      Token     |     Hex   |      Usage                                             |
|----------------|-----------|--------------------------------------------------------|
| `base`         | `#1D1D1F` | Page background                                        |
| `surface`      | `#2C2C2E` | Card backgrounds                                       |
| `surface-high` | `#3A3A3C` | Elevated elements (pills, empty-state icons)           |
| `ink`          | `#F5F5F7` | Primary text                                           |
| `secondary`    | `#A1A1A6` | Secondary text, labels                                 |
| `muted`        | `#6E6E73` | Tertiary text, captions, timestamps                    |
| `accent`       | `#00E8B4` | CTA buttons, chart line, active states — used sparingly|

**Rule:** accent color only appears on the CTA button, chart, tier badges, and focus/active states. Never on large surfaces or backgrounds.

## Typography

**Fonts**
- Display / UI: **Inter** (weights 400–600)
- Numbers / mono: **JetBrains Mono** (weights 400–500)

**Scale**

|      Element     |      Size     | Weight  |          Tracking                  |
|------------------|---------------|---------|------------------------------------|
| Wordmark / hero  | 40–56px       | 600     | -0.03em                            |
| Card titles      | 18–24px       | 600     | -0.01em                            |
| Countdown digits | 64–80px (mono)| 600     | -0.04em                            |
| Body text        | 14–15px       | 400     | normal                             |
| Labels / captions| 12–13px       | 400–500 | normal to 0.1em (uppercase labels) |
| Micro text       | 10–11px       | 500     | 0.1em, uppercase                   |

## Spacing & Layout

- Max content width: `720px` (dashboard), `512px` (landing hero)
- Card padding: `24–36px` depending on hierarchy (hero cards get more)
- Gap between major sections: `24–40px`
- Border radius: `12px` (small elements) / `16px` (cards) / `24px` (hero cards) / full pill (buttons, badges)

## Elevation (Shadows)

No glass/blur. Depth comes from layered shadows + hairline borders only.

```css
/* Standard card */
border: 1px solid rgba(255,255,255,0.06);
box-shadow: 0 8px 28px -8px rgba(0,0,0,0.5);

/* Hero card */
border: 1px solid rgba(255,255,255,0.06);
box-shadow: 0 20px 50px -14px rgba(0,0,0,0.65);

/* Hover state (all cards) */
border-color: rgba(255,255,255,0.1);
transform: translateY(-2px);

## Component Patterns

Buttons (primary/CTA)
Background: accent, text: #1D1D1F (near-black, for contrast on mint)
Full pill radius, 14px vertical padding, 32px horizontal
Hover: brightness-110 + scale-1.02

## Pills / badges
Background: accent at 12% opacity, text: accent full opacity
4–6px vertical padding, full pill radius
Avatar (tier ring)
Conic gradient ring in accent tones, 2–3px thick
Small accent checkmark badge, bottom-right, bordered in base color

## Motion
Card hover: 300ms ease, lift + shadow shift
Chart draw-in: 1100ms cubic-bezier(0.22, 1, 0.36, 1), stroke-dashoffset animation
Countdown digit flip: 150ms ease-out, subtle translateY + opacity
Button press: scale-0.98 active state
