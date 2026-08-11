# Vantage

A premium, futuristic crypto trading platform concept — built as a portfolio piece to explore high-end consumer-tech design (Apple/Samsung product-page standard) applied to a Web3 referral dashboard.

**Live demo:** _add your Vercel URL here after deploying_

## What it is

Two screens:

- **Landing page** — pre-launch countdown with a mechanical, odometer-style digit flip, and a simulated "Connect with X" auth flow.
- **Dashboard** — post-connect referral hub: profile card, an animated weekly earnings chart, a copyable referral link, and a referrals table with a designed empty state.

The goal was to take a fairly generic "crypto referral dashboard" brief and push it toward something that feels considered — real elevation and shadow instead of flat cards, a signature animated chart instead of static stat boxes, and restrained use of a single accent color instead of gradients everywhere.

## Stack

- React + Vite
- Tailwind CSS v4
- React Router
- No component libraries — all UI (charts, avatar rings, countdown) is hand-built with SVG and CSS

## Notes on the auth flow

"Connect with X" is simulated rather than wired to real X (Twitter) OAuth. Real X API access now requires billing even for basic login, which isn't worth the cost or complexity for a portfolio demo — the simulated flow (loading state → mock user session) is visually and functionally identical to a real one from the outside. The `useAuth` hook is structured so swapping in real OAuth later only touches one file.

## Running locally
https://bigjaypablo.github.io/vantage/



Project structure

src/
  components/    Reusable UI: Countdown, EarningsChart, TierAvatar, Logo, CopyButton
  pages/         Landing.jsx, Dashboard.jsx
  hooks/         useAuth.js — mock auth/session state



# Vantage — Design System

## Color Tokens

| Token         | Hex       | Usage                                                  |
|---------------|-----------|--------------------------------------------------------|
| `base`        | `#1D1D1F` | Page background                                        |
| `surface`     | `#2C2C2E` | Card backgrounds                                       |
| `surface-high`| `#3A3A3C` | Elevated elements (pills, empty-state icons)           |
| `ink`         | `#F5F5F7` | Primary text                                           |
| `secondary`   | `#A1A1A6` | Secondary text, labels                                 |
| `muted`       | `#6E6E73` | Tertiary text, captions, timestamps                    |
| `accent`      | `#00E8B4` | CTA buttons, chart line, active states — used sparingly|

**Rule:** accent color only appears on the CTA button, chart, tier badges, and focus/active states. Never on large surfaces or backgrounds.

## Typography

**Fonts**
- Display / UI: **Inter** (weights 400–600)
- Numbers / mono: **JetBrains Mono** (weights 400–500)

**Scale**

|     Element       |      Size      |   Weight | Tracking                         |
|-------------------|----------------|----------|------------------------------ ---|
| Wordmark / hero   | 40–56px        | 600      | -0.03em                          |
| Card titles       | 18–24px        | 600      | -0.01em                          |
| Countdown digits  | 64–80px (mono) | 600      | -0.04em                          |
| Body text         | 14–15px        | 400      | normal                           |
| Labels / captions | 12–13px        | 400–500  | normal to 0.1em (uppercase labels) |
| Micro text        | 10–11px        | 500      | 0.1em, uppercase                 |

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



Built by @bigjaypablo
