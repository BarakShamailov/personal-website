---
name: Barak Shamailov Portfolio
description: Graphite engineering portfolio (dark and light themes) with one electric-blue accent and a live lifecycle pipeline
colors:
  graphite-950: "#08090d"
  graphite-900: "#0b0d12"
  graphite-850: "#0f1117"
  graphite-800: "#161924"
  ink-50: "#f2f4f8"
  ink-200: "#c6ccd9"
  ink-300: "#a3abbd"
  ink-400: "#7f879b"
  blue-500: "#4c7dff"
  blue-600: "#3563f5"
  blue-700: "#2747d6"
  blue-300: "#8aaaff"
  violet-500: "#7c6bff"
  white: "#ffffff"
  line: "rgba(255, 255, 255, 0.07)"
  line-strong: "rgba(255, 255, 255, 0.12)"
  accent-soft: "rgba(76, 125, 255, 0.12)"
  glass: "rgba(15, 17, 23, 0.72)"
  green-400: "#4ade9a"
  red-400: "#ff8a8a"
  light-bg: "#f6f7f9"
  light-surface: "#ffffff"
  light-surface-2: "#f2f4f8"
  light-text: "#0b0d14"
  light-text-2: "#2b3243"
  light-text-3: "#485063"
  light-meta: "#5c6477"
  light-accent: "#3563f5"
  light-accent-fill: "#2952e3"
  light-accent-fill-hover: "#2143c2"
  light-accent-text: "#2747d6"
  light-success: "#127a3c"
  light-danger: "#c42b2b"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 1.5rem + 5.6vw, 6.25rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 2vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.75vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.35
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
  code-tag:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "64px"
components:
  button-primary:
    backgroundColor: "{colors.blue-600}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "46px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.blue-700}"
  button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "{colors.ink-50}"
    rounded: "{rounded.pill}"
    height: "46px"
  nav-pill:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink-300}"
    rounded: "{rounded.pill}"
    padding: "5px"
  card:
    backgroundColor: "{colors.graphite-850}"
    rounded: "{rounded.lg}"
    padding: "clamp(24px, 1.1rem + 1vw, 32px)"
  callout:
    backgroundColor: "{colors.graphite-800}"
    rounded: "{rounded.md}"
    padding: "24px"
  tag:
    backgroundColor: "rgba(255, 255, 255, 0.035)"
    textColor: "{colors.ink-200}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "5px 11px"
  kind-chip:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.blue-300}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 9px"
  input:
    backgroundColor: "{colors.graphite-900}"
    textColor: "{colors.ink-50}"
    rounded: "{rounded.md}"
    height: "46px"
---

# Design

## Overview
A 2026-era engineering portfolio: a graphite page, crisp white type, and one electric-blue accent. The look is modern dev-tool, not neon or "gaming". Its one memorable element is the hero **lifecycle pipeline**: Specify → Build → Verify → Automate → Release, with a light pulse running along it. It shows where Barak's work sits.

Everything around the pipeline stays quiet: hairline borders, generous spacing, solid surfaces.

The previous navy/cyan design is preserved in `classic/`.

## Colors
- **Graphite ground.**
  - `graphite-950` is the page; `graphite-850` is for cards; `graphite-800` is for raised callouts inside cards.
  - **Galaxy atmosphere** (the user's choice): a soft blue/violet light at the top of the viewport, a 5% noise grain, and a faint nebula of violet and blue clouds along a diagonal band (`--nebula-1..3`, lower in light mode).
  - **Grid:** 56px hairline squares (`--grid-line`, white 3.5% / ink 4%), masked so only the top of the page shows it.
  - **Star field** on a fixed canvas, about 1 star per 8,500px² (at most 170):
    - Three depth layers: tiny dim stars, medium stars, and a few bright stars with a soft glow.
    - Each star twinkles slowly and drifts sideways, and the layers move at different speeds when scrolling (parallax).
    - A single faint shooting star crosses every 10–18 seconds.
    - Pale stars in dark mode; deeper blue/violet and dimmer in light mode (`--particle-alpha`).
    - Paused in a hidden tab, and off under reduced motion.
  - Nothing else decorates the background.
- **Ink.**
  - `ink-50` for headings and primary text.
  - `ink-200` for lead text and tags.
  - `ink-300` for body copy.
  - `ink-400` for meta text: dates, captions, sub-labels.
  - All text pairs measure ≥4.8:1 on every surface.
- **Blue.**
  - `blue-600` is the button fill (white text 4.94:1); `blue-700` is its hover fill.
  - `blue-300` is for accent text: company names, links, kind chips (≥7:1).
  - `blue-500` is for non-text marks only: bullets, nodes, focus borders.
- **Violet** appears only inside soft light (backdrop, card edge light), never on text or fills.
- **Green** marks the "Current role" status.

### Light theme
- Every color is a semantic token in `:root`. `[data-theme="light"]` overrides them, with the same block repeated under `prefers-color-scheme: light` for visitors without JavaScript. Components never hard-code a theme color.
- **Surfaces:** cool off-white page `light-bg` (not cream), white cards with a soft two-layer shadow, `light-surface-2` for callouts.
- **Ink:** `light-text` → `light-meta`. Every pair is ≥4.79:1 (meta on callouts 5.38:1, success chip 4.79:1).
- **Blue:** `light-accent-fill` buttons (white text 6.16:1); `light-accent-text` for links, chips and company names (≥6.2:1).
- The pipeline pulse core switches from white to `light-accent-text` so it stays visible on light panels. The halo and grain are lighter.
- **Choosing a theme:**
  - The first visit follows the system setting.
  - The nav toggle (sun/moon) saves the choice in `localStorage` (`theme`).
  - The theme is set by an inline head script before first paint, so the page never flashes the wrong theme.
  - The switch crossfades with the View Transitions API, unless reduced motion is on.

## Typography
- **Geist** is used throughout. Display text is set large and tight (600, -0.05em); section headings are 600 at -0.04em.
- **Geist Mono** appears only in the pipeline's document/technology tags, where it labels system artifacts.
- Labels are sentence case. There are no all-caps labels and no eyebrows above headings.
- Dates use tabular figures. Body measure is 60–68ch.

## Layout
- **Container:** 74rem max, with a fluid gutter of 20–40px. Section padding is fluid 80–128px. Sections are separated by space, not rules.
- **Hero:**
  - Top row: the name and headline on the left; intro, actions and social links bottom-aligned on the right.
  - The full-width pipeline panel sits below.
  - At 1440×900 the whole hero, pipeline included, fits above the fold.
- **About:** text beside a 2×2 grid of strength cards.
- **Experience:** a sticky date gutter beside the role card. Inside the card, two highlight callouts sit side by side.
- **Projects:** a bento grid.
  - JobPilot spans the full width, with two inner columns (story | highlights).
  - Then Storage, Kerberos and Synchronized Folder.
  - Then the Assembler (spanning 2 columns) and EasySplit.
- **Skills:** label/chip rows separated by hairlines.
- **Education:** three cards.
- **Volunteering:** a date/role list beside a Languages card.
- **Contact:** the title and a short line beside a large email line with a copy button and four contact methods (phone, LinkedIn, GitHub, CV). There is no form: GitHub Pages can't send email without an outside service, and the user chose direct links.
- **Breakpoints:**
  - 1120px: the nav pill collapses to the menu button.
  - 960px: columns stack, the bento becomes 2 columns and the pipeline turns vertical.
  - 760px: everything becomes a single column.
  - 520px: buttons go full width and the CV pill hides.

## Elevation & Depth
- Depth comes from surface steps and hairlines, not shadows.
- Glass (blur 16px, `glass` fill) is reserved for floating navigation: the nav pill, the CV pill and the menu button.
- Once the page scrolls, a top fade sits behind the nav.

## Shapes
- **Radius by hierarchy:** 6px for chips, 8px for tags, 12px for callouts and inputs, 20px for cards and panels.
- **Pills** (999px) are reserved for interactive controls: buttons, the nav pill and copy.
- **Bullets** are 7×1.5px blue dashes.

## Components
- **Navigation:**
  - A logo mark: a blue gradient tile with "BS", plus the full name at ≥1280px.
  - A centered glass pill of section links. A highlight slides to the active section, driven by an IntersectionObserver.
  - The theme toggle (44px glass circle, sun in dark, moon in light; its label says which theme it switches to) and the CV pill sit on the right.
  - Below 1120px the links move into a full-screen sheet, which closes with Esc or a link tap and locks page scroll while open.
- **Pipeline:**
  - A `<figure>` holding an `<ol>` of 5 stages.
  - Each stage has a node, a name, a one-line fact and mono tags. Every fact comes from the CV.
  - The pulse loops every 6s. Each node flashes blue and its name tints as the pulse reaches it.
  - The loop pauses when the pipeline is off screen.
  - Under reduced motion the pulse is hidden and every node is shown lit.
- **Card:** hairline border, and a 1px edge light that follows the cursor (mouse devices only, not under reduced motion).
- **Project card:**
  - Title, then a kind chip (Personal / Academic) with an area label.
  - The problem in medium weight, then the bullets.
  - A foot row pinned to the bottom with the slash-separated tech list and a "View code" / "Private repository" link.
- **Tags:** muted chips. A studied-only skill has a dashed border and a "studied" suffix.
- **Motion:**
  - One hero entrance: rise 18px over 900ms with expo-out easing, staggered 0/80/160/280ms.
  - A quiet 16px fade-up reveal for each section block below the hero.
  - Hover transitions of 160ms.
  - Under reduced motion, all of it is disabled.

## Do's and Don'ts
- **Do** keep every claim traceable to the CV, LinkedIn or a public repo, and label projects Personal or Academic.
- **Do** keep blue sparing: one primary button per view; blue text only via `blue-300`.
- **Don't** add gradient text, gradient buttons, neon glows, emoji icons, proficiency bars or percentages, or a second accent hue. (Blue-to-violet gradients on buttons and headings were tried and rejected by the user.)
- **Don't** add another looping animation; the pipeline is the only one.
- **Don't** use Geist Mono outside the pipeline tags, and don't put eyebrow labels above headings.
