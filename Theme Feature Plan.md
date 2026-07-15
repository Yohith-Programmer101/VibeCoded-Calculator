# Theme Feature — Implementation Plan

> Created: 2026-07-15
> Status: Pending implementation

---

## Overview

Transform the single-theme calculator into a multi-theme app with a home page for theme selection, each theme rendered on its own route.

---

## Decisions Made

| Topic | Decision |
|---|---|
| Routing library | `react-router-dom` |
| Home page background | Soft gray (`#f5f5f7`) |
| Dark Neon background | Stays dark (current gradient) |
| Theme persistence | No (future version) |
| CSS strategy | Shared layout + per-theme override files |

---

## File Structure

```
src/
├── main.jsx                    (add BrowserRouter)
├── App.jsx                     (Routes definition)
├── pages/
│   └── Home.jsx                (theme selector grid)
├── components/
│   ├── ThemeCard.jsx           (theme card for home page)
│   ├── Calculator.jsx          (unchanged)
│   ├── Display.jsx             (unchanged)
│   └── Button.jsx              (unchanged)
├── themes/
│   └── darkNeon.css            (current theme, extracted from App.css)
├── App.css                     (shared layout only)
└── index.css                   (reset + neutral light fallback)
```

---

## Routes

| Route | Component | Description |
|---|---|---|
| `/` | `Home` | Grid of clickable theme cards |
| `/dark-neon` | `Calculator` + `darkNeon.css` | Current calculator with dark neon styling |
| future routes | same pattern | New themes added as cards on home page |

---

## Home Page (`pages/Home.jsx`)

- Grid layout (2–3 columns, responsive)
- Each item is a `ThemeCard` component
- Cards use `<Link>` from react-router for navigation
- Background: soft gray (`#f5f5f7`)
- Text color: dark (`#1d1d1f`)

---

## ThemeCard Component (`components/ThemeCard.jsx`)

- Displays theme name + visual preview/swatch
- Links to `/<theme-slug>`
- Hover effect for interactivity

---

## CSS Strategy

### `index.css` — Global Reset + Neutral Base
- CSS reset (`* { margin: 0; padding: 0; box-sizing: border-box; }`)
- `body` background: `#f5f5f7` (soft gray)
- `body` text color: `#1d1d1f` (dark)
- Font family (kept as-is)
- `overflow: auto` (changed from `hidden` — home page may scroll)

### `App.css` — Shared Layout Only
- `.app` centering styles
- `.calculator` base dimensions, border-radius, padding
- `.calc-display` base box styles
- `.calc-buttons` grid layout
- `.calc-button` base styles (cursor, transition, border-radius, layout)
- Responsive media queries (shared breakpoints)
- No colors, gradients, or shadows (those belong to themes)

### `themes/darkNeon.css` — Dark Neon Theme
- Scoped under `.theme-dark-neon` class
- Overrides `body` background to dark gradient (`#0f0f23` → `#1a1a3e`)
- Overrides text color to white
- All current gradient backgrounds (calculator, display, buttons)
- All current box-shadows, glows, hover effects
- All current animations (displayPop, buttonRipple, equalsRipple)
- Button color variants (btn-number, btn-special, btn-operator, btn-equals)

---

## Dark Neon Theme — What Stays Dark and Why

The dark background is essential for this theme:
- Neon glow effects (`box-shadow` with rgba) require dark surfaces to be visible
- Gradient buttons lose depth on light backgrounds
- The glassmorphism / inset shadow techniques are dark-mode patterns
- The theme identity is literally "dark" + "neon"

---

## Implementation Steps

1. Install `react-router-dom`
2. Create `pages/` directory and `Home.jsx`
3. Create `components/ThemeCard.jsx`
4. Create `themes/` directory and `darkNeon.css`
5. Extract dark neon styles from `App.css` into `themes/darkNeon.css`
6. Slim down `App.css` to shared layout only
7. Update `index.css` — neutral light background + dark text
8. Update `main.jsx` — wrap App in `<BrowserRouter>`
9. Update `App.jsx` — define routes (`/` → Home, `/dark-neon` → Calculator)
10. Test navigation and verify theme isolation

---

## Future Considerations

- Theme persistence via `localStorage`
- Theme toggle/switcher inside the calculator (optional)
- More themes (user has ideas, to be created one by one)
- Memory feature (separate task, deferred)
