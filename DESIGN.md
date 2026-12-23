---
name: Fernando R. Ruelas — Portfolio
description: A UX/UI portfolio laid out as a transit line; every section is a station, every case is its own colored line.
colors:
  ink: "#13161a"
  ink-2: "#48505c"
  ground: "#f1f4f8"
  panel: "#ffffff"
  rule: "#d5dce6"
  line-cases: "#1f5fd6"
  line-projects: "#e39a00"
  line-exp: "#11834a"
  line-contact: "#6b3fc9"
  line-case-tpm: "#0f8b8d"
  on-line: "#ffffff"
  ink-dark: "#eef1f3"
  ink-2-dark: "#a9b2bd"
  ground-dark: "#121a24"
  panel-dark: "#1a2431"
  rule-dark: "#2c3a4b"
  line-cases-dark: "#5b8dff"
  line-projects-dark: "#ffb627"
  line-exp-dark: "#2fbf73"
  line-contact-dark: "#a487ff"
  on-line-dark: "#0f1215"
typography:
  display:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(48px, 7.2vw, 96px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 60px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.4vw, 34px)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  figure:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(30px, 2.8vw, 40px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  subhead:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 30px)"
    fontWeight: 800
    letterSpacing: "-0.02em"
  item:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(20px, 1.8vw, 24px)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 21px)"
    fontWeight: 400
    lineHeight: 1.5
  name:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1.3
  body:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Overpass, Overpass Fallback, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
rounded:
  pill: "999px"
  card: "24px"
  panel: "20px"
  media: "16px"
  route: "6px"
  disc: "50%"
spacing:
  route-stroke: "6px"
  rail-stroke: "3px"
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(88px, 11vw, 152px)"
  wrap: "1320px"
  grid-gap: "28px"
components:
  button-line:
    backgroundColor: "{colors.line-cases}"
    textColor: "{colors.on-line}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  sign-disc:
    backgroundColor: "{colors.line-cases}"
    textColor: "{colors.on-line}"
    rounded: "{rounded.disc}"
    size: "52px"
  route-stop:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.disc}"
    size: "26px"
  case-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  direct-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "28px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
---

# Design System: Fernando R. Ruelas — Portfolio

## Overview

**Creative North Star: "The Transit Line"**

The portfolio reads as a metro wayfinding system. The page is a line and each section is a station, announced by a sign: a flat colored disc carrying one pictogram, beside the station name in heavy Overpass. Inside the stations, anything with sequence (the four-stop design process, a case's double diamond, achievements, career years, project collections) is drawn as a thick rounded route with circular stops. The header is the line map, and a train marker slides along it to the current station.

Color is signal, not decoration. Each station owns one line color, set once on the section as `--line`, and that color only paints route strokes, stop rings, sign discs, the primary button and small accent icons. Everything else sits on a cool white platform ground (deep slate in dark) with near-black ink and one quiet rule color. Density is generous: large section rhythm, a single 1240px column, cards and panels with soft corners and hairline borders.

Motion belongs to the line: the hero route draws once on load and ends at the primary action, each station's line arrives from the screen edge and lets its name out (once), case stops fill in order on hover, and the train glides between stations. Scroll drives exactly two moments: the case panels stack over each other, and the About statement lights up word by word. Nothing else floats, bounces or fades in on scroll.

**Key Characteristics:**
- One line color per station, scoped through a single `--line` custom property.
- Thick rounded route (6px) with ringed circular stops (26px, 5px ring) for every sequence.
- Station signs: colored disc plus pictogram plus heavy title, never a small label above the title.
- Overpass alone, weights 400 / 600 / 700 / 800, tight negative tracking on display sizes.
- Flat surfaces; one soft shadow, reserved for hover lift and the floating back-to-top control.
- Full light and dark parity: every token has a dark counterpart, line colors brighten in dark.

## Colors

A neutral cool platform carrying four flat signal colors, one per line, plus per-case lines.

### Primary
- **Case Blue** (`line-cases`; dark `line-cases-dark`): the line of the UX cases station and the hero process route, and the default line for any case without its own. Also the Vuetify `primary` and the text selection color. It is the portfolio's main voice because cases are the main destination. It also paints the global keyboard focus outline (3px, 3px offset) on every station.

### Secondary
- **Project Amber** (`line-projects`; dark `line-projects-dark`): the line of the Projects station, its collection selector and its dialog's primary action.
- **Experience Green** (`line-exp`; dark `line-exp-dark`): the line of the About station: achievements route and the vertical career line.

### Tertiary
- **Contact Violet** (`line-contact`; dark `line-contact-dark`): the line of the Contact station and the end-of-line dot in the footer.
- **Gestiona Magenta** (`--l-case-gestiona`, `#b4236b`; dark `#ff7fb2`): the Gestiona case's own line.
- **RED1 Red** (`--l-case-red1`, `#cf1010`; dark `#ff7065`): the RED1 case's own line.
- **TPM Teal** (`line-case-tpm`): the TPM Plus case's own line on its card and on its case page. Per-case lines are a system rule (each case is its own line); this one is a raw value in `src/data/cases.js` with no dark counterpart yet.

### Neutral
- **Signal Ink** (`ink` / `ink-dark`): titles, body emphasis, active station names, ghost button text and hover border.
- **Platform Grey Ink** (`ink-2` / `ink-2-dark`): supporting copy, subtitles, inactive station names, stop labels, metadata.
- **Platform Ground** (`ground` / `ground-dark`): the page itself, the scrolled header, and the hollow center of stops.
- **Panel White** (`panel` / `panel-dark`): case cards, contact panel, dialog, chips, roundel disc.
- **Rail Grey** (`rule` / `rule-dark`): hairline borders, unlit rail segments and stop rings in the header, ghost button border, dividers.
- **On-Line** (`on-line` / `on-line-dark`): text and pictograms placed on a line color. White in light, near-black in dark because the dark lines are bright. Amber is the exception: in the Projects station `--on-line` is ink (#13161a), because white on amber falls below 3:1.

### Named Rules
**The Signal-Only Rule.** A line color appears only on route strokes, stop rings and fills, sign discs, the `btn-line` button, the station name band and small accent icons inside that station. Never as a section background, gradient, tint wash or decorative blob.

**The One Line Per Station Rule.** A station sets `--line` once on its root and every route element inside inherits it. Do not mix two line colors inside one station; the header map is the only place all lines meet.

## Typography

**Display Font:** Overpass (self-hosted variable woff2, 100–900, with system-ui, sans-serif)
**Body Font:** Overpass
**Label/Mono Font:** none; labels use Overpass at 700, numerals use `tabular-nums` where years align.

**Character:** A highway-signage sans used at heavy weight for every name a visitor navigates by, and at regular weight for reading. One family, contrast carried by weight and size.

### Hierarchy
Every size is a token in `src/style/tokens.css` (`--t-*`), named for its job. Each role has one size; adjacent roles differ by size and weight together.
- **Display** (`--t-display`, 800, clamp(56px, 9vw, 132px), 0.9, -0.05em): the hero role line only.
- **Headline** (`--t-headline`, 800, clamp(40px, 6vw, 88px), 1, -0.03em): station sign titles.
- **Quote** (`--t-quote`, 800, clamp(32px, 3.9vw, 58px), 1, -0.04em): the user quote that leads each case panel. The opening quote mark hangs outside the margin (`text-indent: -0.42em`) so the letters align; the case page repeats it larger.
- **Statement** (`--t-statement`, 700, clamp(25px, 3vw, 44px), 1.22, -0.025em): the About paragraph, read along with the scroll.
- **Title** (`--t-title`, 800, clamp(26px, 2.4vw, 34px), 1.08, -0.025em): case card headlines.
- **Figure** (`--t-figure`, 800, clamp(30px, 2.8vw, 40px), 1.05, -0.03em): achievement values.
- **Subhead** (`--t-subhead`, 800, clamp(24px, 2.2vw, 30px), -0.02em): blocks inside a station (achievements, skills, experience).
- **Item** (`--t-item`, 800, clamp(20px, 1.8vw, 24px), 1.2): the title of one thing: a career entry, a project collection, the open project dialog.
- **Lead** (`--t-lead`, 400, clamp(18px, 1.5vw, 21px), 1.5–1.6): hero tagline (34ch), station subtitles (60ch), about text (66ch).
- **Name** (`--t-name`, 800, 18px): names you scan along: the brand, project titles, achievement titles, the portrait band, contact heading, mobile menu stops.
- **Body** (`--t-body`, 400, 16px, 1.6): summaries, career bullets (72ch max), dialog text, buttons at 700.
- **Small** (`--t-small`, 15px): supporting text under achievements, skill chips (600), hero stop names and station selector (700), career dates (800, tabular).
- **Label** (`--t-label`, 14px, 600–700): metadata (case client, footer), header and case-line stop names, small actions. Sentence case, no uppercase tracking.

Headings use `text-wrap: balance`, paragraphs and list items `text-wrap: pretty`. In dark theme, reading text gets +0.01em tracking. The fallback face "Overpass Fallback" (local Arial, ascent 88%, descent 38%, size-adjust 100%, measured in Chrome) keeps the swap from reflowing.

### Named Rules
**The Heavy Names Rule.** Anything you navigate by (station titles, stop names, the brand, buttons, active map stop) is set at 700–800. Reading copy stays at 400 in `ink-2`.

**The Sentence Case Rule.** No uppercase, letterspaced labels. Station identity comes from the sign disc, not from a label above the title.

## Layout

Single centered column, max 1320px, with a fluid gutter of clamp(20px, 4vw, 56px). Stations are separated by a top padding of clamp(88px, 11vw, 152px) and scroll-anchor 72px below the sticky header. Content is left aligned. The station subtitle indents 70px so it sits under the title, past the disc; the indent drops to 0 below 600px.

Grids are intrinsic: cases are full-width panels (1.15fr text / 1fr preview) that stack with `position: sticky` from 960px wide and 680px tall, and simply follow each other below that; project tiles form a six-column mosaic (first tile 4 columns by 2 rows, the next two 2, the last four 3), two columns from 600px and one below, 32px by 24px gaps. The hero is a 1.55fr / 1fr split with the roundel portrait on the right; below 960px it stacks with the roundel first at 280px. Achievements run four across on the route, two across without the route below 960px, and one column with a vertical route below 600px. Contact is 1.4fr form / 1fr panel, stacking below 960px.

Breakpoints follow Vuetify: 600px (sm) and 960px (md). The header line map appears at md and up; below it a drawer shows the same stations as a vertical line.

## Elevation & Depth

Flat by default. Depth comes from the ground/panel tonal step and 1px `rule` hairlines. One shadow token exists and appears only as a response to hover (case card, project tile) or on the floating back-to-top control.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 18px 40px -24px rgba(19, 22, 26, 0.35)`; dark `rgba(0, 0, 0, 0.8)`): hover state of case cards and project tiles; resting state of the back-to-top button.

### Named Rules
**The Lift-On-Intent Rule.** Surfaces rest flat. The lift shadow appears on hover of a pointer device, never at rest on content.

## Shapes

Two geometries do all the work: the circle and the rounded stroke. Stops, discs, the train, icon buttons and the back-to-top control are perfect circles. Routes are 6px strokes with fully rounded ends; header rail segments are 3px. Interactive controls are pills (999px). Containers use soft corners that step down with size: case cards 24px, panels and dialogs 20px, media frames 16px. The station name band under the hero roundel is a 10px-radius plate. No sharp corners, no hard offset shadows.

## Components

### Buttons
Rounded, heavy and signal-colored only when primary.
- **Shape:** full pill (999px), min-height 48px (52px at the hero route end, 42px in the header), 0 22px padding, 2px border, 16px / 700 label with an optional small trailing or leading icon.
- **Line (primary):** background is the station's `--line`, falling back to Case Blue; text `on-line`. Hover brightens 8% on fine pointers.
- **Ghost (secondary):** transparent, `ink` text, 2px `rule` border; hover turns the border `ink`.
- **Press:** scale 0.97 over 160ms ease-out. Disabled is 45% opacity, no press.
- **Icon button:** 44px circle, `ink` pictogram, hover fills `rule`. Used for theme, language and social links.

### Chips
- **Style:** panel background, 1px `rule` border, pill, 5–6px by 12px padding, 14–15px / 600. Used for skills and technologies; static, not interactive.

### Cards / Containers
- **Case card:** panel, 1px `rule` border, 24px corners, overflow clipped. A 280px preview well on `ground` (220px on mobile) holds a phone frame or a browser frame. The case's line crosses the card edge just under the preview (four stops, 13px overlap). Body: client line, Title headline, three-line summary, and a footer with "view case" plus an optional prototype pill. The whole card is one link; the prototype pill sits above it.
- **Case card hover:** the card does not move. Border turns `--line`, lift shadow appears, the preview rises 6px, and the four stops fill in order with 90ms steps; on leave they empty together. Focus-within draws a 3px `--line` outline.
- **Panel:** panel background, 1px `rule`, 20px corners, 28px padding (direct contact).
- **Project tile:** 16:10 media frame, 16px corners, `rule` border; hover lifts 3px with the shadow and crossfades the still to its animated preview.

### Inputs / Fields
Vuetify outlined fields stacked in a 16px grid, focus color `primary` (Case Blue). Submit is a line button inheriting Contact Violet.

### Navigation
- **Header line map:** sticky, transparent at the top, `ground` with a 1px `rule` underline once scrolled. Five stations at 108px pitch on a 3px `rule` rail; each stop is a 21px hollow ring with a 14px / 600 name. Active and hovered stops ring in their own line color, the active name turns `ink` at 800.
- **Train marker:** a 21px filled disc in the current station's color that slides to the active stop (420ms ease-in-out) and recolors over 320ms.
- **Mobile drawer:** the same stations on a vertical 3px rail, 18px names, active stop filled; drops in 6px over 240ms.

### Station Sign (signature)
The section header. A 52px disc (42px on mobile) in the station's line color holding one 28px outline pictogram in `on-line`, followed by the Headline title, 18px apart. The Lead subtitle sits below, indented to the title.

### Route and Stops (signature)
The device for every sequence. A 6px rounded stroke in `--line` behind 26px stops with a 5px `--line` ring and a hollow `ground` (or `panel`) center; labels at 13–15px / 700 under or beside each stop. Horizontal for the hero process, case lines, achievements and the project selector; vertical for the career timeline and mobile achievements. At rest a stop fills solid only to mean "here" or "selected"; on case cards the stops fill in sequence as a hover traversal.

### Station Selector
The projects collection switch: three stops on a short amber route, 28px stops; the selected stop fills and scales to 1.12, its name goes `ink` at 800.

### Roundel Portrait
The hero portrait set in a station roundel: a `panel` disc with a thick `--line` ring (clamp(14px, 1.6vw, 22px)), the cut-out photo clipped inside with the head breaking above the ring, and the name on a line-colored plate (10px corners, 800 weight) overlapping the bottom.

### Back to Top
52px circle fixed bottom right, its ring a conic progress of reading in `ink` over `rule`, panel center, lift shadow. Pops in at 0.9 scale after 400px of scroll.

## Do's and Don'ts

### Do:
- **Do** set `--line` once on a station root and let routes, stops, discs and the primary button inherit it.
- **Do** draw any ordered sequence as a 6px rounded route with 26px ringed stops.
- **Do** open every station with the sign: line-colored disc, one pictogram, heavy title.
- **Do** give every new UX case its own line color, defined for both light and dark.
- **Do** use ease-out `cubic-bezier(0.23, 1, 0.32, 1)` for state changes (160ms press and color, 220–240ms hover) and ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for travel along the line.
- **Do** gate hover effects behind `(hover: hover) and (pointer: fine)`.
- **Do** honor `prefers-reduced-motion`: remove transitions and the route draw, keep stops static, and let the hero action fade in only.

### Don't:
- **Don't** use a line color as a background fill, gradient, tint or decoration; it belongs to strokes, discs and the primary action.
- **Don't** put a small uppercase label or eyebrow above a station title; the sign disc is the identifier.
- **Do** run page and theme changes through the browser's view transitions (`src/utils/motion.js`, `src/router/index.js`): the case quote travels to its page and the new theme opens as a circle from its button. Without support, or with reduced motion, they change directly.
- **Do** compare before and after with `CompareSlider` (a real range input, so it works with mouse, touch and keyboard).
- **Do** load animated project previews only when a mouse points at the tile; the GIFs weigh 8 to 27 MB each.
- **Don't** translate a case card on hover; lift the preview inside it and let its stops fill.
- **Don't** add shadows at rest or hard offset shadows; the single lift shadow is for intent.
- **Don't** introduce a second typeface; Overpass carries display and text.
- **Don't** fill a stop solid at rest unless it means current or selected; the hover traversal on case cards is the one transient exception.
