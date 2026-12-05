---
name: Ary Hauffe Neto · Portfolio
description: A gravity rain garden at dusk. Work falls as coloured rain onto the systems Ary built.
colors:
  ground: "#1b231f"
  ground-deep: "#141b17"
  moss: "#26312a"
  moss-2: "#2f3c34"
  line: "rgba(214, 226, 214, 0.14)"
  line-strong: "rgba(214, 226, 214, 0.28)"
  ink: "#eaeee4"
  ink-2: "#b8c3b4"
  ink-3: "#8f9c8c"
  blue: "#7fb2ff"
  red: "#ff7a66"
  clear: "#dfe7ea"
  water: "#8fb3a6"
  cream: "#ece2cc"
  cream-ink: "#1b231f"
typography:
  display:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.3vw, 4.1rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  display-close:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.7rem + 4vw, 5.2rem)"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.6rem + 2.6vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  region-title:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.6rem + 2.6vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  contact:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 1.6rem + 2.6vw, 3.6rem)"
    fontWeight: 500
    letterSpacing: "-0.02em"
  throw:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 1.3rem + 1vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  number:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 1.3rem + 1vw, 2.1rem)"
    fontWeight: 600
    fontFeature: "tnum"
  title:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 600
    lineHeight: 1.15
  subtitle:
    fontFamily: "Quicksand, Figtree, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(0.84rem, 0.8rem + 0.15vw, 0.92rem)"
    fontWeight: 400
  button:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.1rem)"
    fontWeight: 500
    lineHeight: 1
  chip:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 400
rounded:
  focus: "4px"
  radius: "14px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 0.6rem + 3vw, 4rem)"
  max: "76rem"
  section: "clamp(5rem, 4rem + 5vw, 9rem)"
  region: "clamp(3rem, 2rem + 3vw, 5rem)"
  column: "clamp(2rem, 1rem + 4vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.cream-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8em 1.35em"
  button-primary-hover:
    backgroundColor: "#f6eedc"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.8em 1.35em"
  button-ghost-hover:
    backgroundColor: "rgba(234, 238, 228, 0.05)"
  button-small:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.55em 1em"
  legend-strip:
    backgroundColor: "rgba(20, 27, 23, 0.72)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "1.1rem clamp(1.25rem, 0.6rem + 3vw, 4rem)"
  legend-pause:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0.45em 0.9em"
  legend-pause-pressed:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.ground}"
  header-scrolled:
    backgroundColor: "rgba(20, 27, 23, 0.92)"
    textColor: "{colors.ink}"
  stack-pill:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.ink-2}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0.25em 0.75em"
  media-frame:
    rounded: "{rounded.radius}"
---

# Design System: Ary Hauffe Neto · Portfolio

## Overview

**Creative North Star: "The Gravity Rain Garden"**

Work falls like rain and Ary builds the ground that tells it where to go. The whole site is one garden at dusk: a green-gray ground with no pure black, moss and slate surfaces raised only by tone, and three rains whose colours are a law, not a palette. Every coloured mark on the page answers one question: what kind of work was this? Blue rain is automation and data flows, red rain is AI and LLMs, clear rain is product and platform. A fourth, muted tone, water, belongs only to the engineering years before software.

The world is drawn in hairlines and droplets. Paths are 1px strokes, nodes are small ringed circles, drops are teardrop glyphs or short round-capped streaks. Nothing glows, nothing is frosted, nothing floats on a blur. Depth comes from tone (ground-deep under ground under moss) and from the canvas layers themselves, not from shadows. Type follows the same split: a light, rounded display face (Quicksand) for the voice of the garden, which may ride curved baselines near clouds and under case titles, and a level humanist body (Figtree) that never bends. The legend strip under the hero is the one thing held perfectly level and fully explicit.

Motion has a single grammar: falling, bending, settling. Drops fall under local gravity toward the system their cloud feeds, the pointer bends the pull, and arrivals settle as flat elliptical ripples. Nothing bounces, nothing overshoots, every UI transition uses the strong ease-out curve (`cubic-bezier(0.23, 1, 0.32, 1)`). Under `prefers-reduced-motion` the garden becomes a still drawing of each rain's trajectory; for everyone else a "Pause rain" control in the legend stops all ambient motion for the visit and leaves the same still drawing in place.

**Key Characteristics:**
- Dusk green-gray ground (no pure black), tonal surfaces, no glass, no glow.
- Colour only by the rain law: blue = automation & data flows, red = AI & LLMs, clear = product & platform, water = the engineering years.
- One cream primary action per view; everything else is ghost, hairline or plain link.
- Quicksand light (300) opens and closes the page; Quicksand 400 carries headings and the nine-second lines; Figtree carries everything that must be read.
- Hairline paths, ringed nodes, teardrop drops: the drawing vocabulary of every diagram.
- Motion falls, bends and settles on a strong ease-out; reduced motion gets still drawings, everyone gets a pause.

## Colors

A low-chroma green-gray night with three saturated rains and one warm cream, each with exactly one job.

### Primary
- **Parchment Cream** (#ece2cc): the action and attention colour. Fills the "See the work" button and the skip link, is the 2px focus ring colour site-wide, the text-selection highlight, and the underline of the contact email. Text on it is Cream Ink (#1b231f, the ground value). Hover lifts the button to #f6eedc.

### Secondary: the three rains
- **Automation Blue Rain** (#7fb2ff): automation and data flows. Blue cloud and drops in the hero, the blue flow column, report and lead-generation rain-law drops, the arrow inside the "6 h → 20 min" number, blue path-stream drops, the Automation kit drop.
- **AI Red Rain** (#ff7a66): AI and LLMs. Red cloud and drops, the Ummix AI and lead-qualification flow columns, IdeorAI and lead rain-law drops, the AI kit drop.
- **Clear Product Rain** (#dfe7ea): product and platform. A pale silver, deliberately close to ink so it reads as rain rather than as a highlight. Clear cloud, platform flow column, MIB and IdeorAI rain-law drops, the Product kit drop.

### Tertiary
- **Engineering Water** (#8fb3a6): the sanitary and environmental engineering years (2012–2022). Appears only in the path stream, as the drop colour of those entries and the tail of the stream's line. It is the ground the rains came from, so it is never used for current work.

### Neutral
- **Dusk Garden Ground** (#1b231f): page background, `theme-color`, and the fill of rain-law nodes so paths appear to pass behind them.
- **Night Soil** (#141b17): the deepest tone. Base of the scrolled header tint and legend tint (as `rgba(20, 27, 23, …)`), scrollbar track.
- **Moss Surface** (#26312a): raised surfaces at rest, chiefly the stack pills.
- **Wet Slate Moss** (#2f3c34): sink nodes (the final outcome of each rain law) and the scrollbar thumb.
- **Hairline Dew** (rgba(214, 226, 214, 0.14)): section and region dividers, legend top border, footer border, scrolled header border.
- **Drawn Path** (rgba(214, 226, 214, 0.28)): rain-law paths, ghost button and pause button borders, resting link underlines.
- **Pale Leaf Ink** (#eaeee4): headings, primary text, active nav link. Never pure white.
- **Sage Ink** (#b8c3b4): body copy, ledes, diagram labels, inactive nav links.
- **Lichen Ink** (#8f9c8c): metadata, captions, dates, curved subtitles, legend meanings, footer.

### Named Rules
**The Rain Law Rule.** Blue, red, clear and water carry meaning and nothing else. A coloured mark must name a kind of work; if it names nothing, it is ink or cream.

**The One Cream Rule.** Cream is the only filled action colour, and the only colour for focus, selection and the contact underline. A view holds one cream button; secondary actions are ghost pills or underlined links.

**The Dusk Rule.** No pure black ground and no pure white text. The darkest surface is Night Soil (#141b17), the brightest text is Pale Leaf Ink (#eaeee4).

## Typography

**Display Font:** Quicksand (with Figtree, system-ui, sans-serif), weights 300, 400, 500, 600
**Body Font:** Figtree (with system-ui, -apple-system, Segoe UI, sans-serif), weights 400, 500, 600 and italic 400

**Character:** Quicksand's soft, rounded geometry is the voice of the garden: light, a little whimsical, tightly tracked at large sizes. Figtree is the level ground under it: humanist, even, built to be read in long passages.

All sizes come from a fluid six-step scale (`--step--1` to `--step-4`, clamp-based, roughly 0.84rem to 5.2rem). Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Hierarchy
- **Display** (Quicksand 300, clamp(2.5rem, 1.5rem + 3.3vw, 4.1rem), line-height 1.06, -0.03em): the hero claim only.
- **Display Close** (Quicksand 300, step 4, 1.15, -0.02em): the contact question that ends the page. Light weight frames the page at both ends.
- **Headline** (Quicksand 400, step 3, 1.15, -0.02em): section titles ("Where the rain landed", "Water first, then data", "How I work").
- **Region Title** (Quicksand 400, step 3, 1.15, -0.025em): case names. Their subtitle sits underneath on a curve (see Components).
- **Throw** (Quicksand 400, step 2, 1.3, -0.015em): the nine-second line of each case.
- **Number** (Quicksand 600, step 2, tabular numerals): the proof figures ("6 h → 20 min", "90 days").
- **Title** (Quicksand 600, step 1, 1.15): flow column headings and path-stream roles.
- **Contact** (Quicksand 500, step 3, -0.02em): the email address in the pool; drops to step 2 below 480px.
- **Lede** (Figtree 400, step 1, 1.5): hero lede, section intros, pool lede; Sage Ink; 31 to 44rem measure.
- **Body** (Figtree 400, step 0, 1.6): case prose, capped at 62ch.
- **Label** (Figtree 400, step −1): metadata, legend, captions, nav links, stream dates.
- **Button** (Figtree 500, step 0, line-height 1): all pill buttons; step −1 for the small variant.
- **Chip** (Figtree 400, 0.82rem): stack pills.

Rain-law diagram labels are Figtree 500 at 15px in SVG units; hero canvas labels are Figtree 600 at 13px (11px under 820px) with a 12px Lichen note line.

### Named Rules
**The Light Bookends Rule.** Quicksand 300 is reserved for the hero claim and the closing question. Everything between is 400 or heavier.

**The Level Body Rule.** Only Quicksand subtitles and cloud labels ride curved baselines; any text that must be read in full (body, ledes, labels, the legend) stays level. The curved copy is always decorative, with the level original kept for assistive tech.

## Layout

A single centred column capped at **max** (76rem) with a fluid **gutter** (clamp(1.25rem, 0.6rem + 3vw, 4rem)) on both sides; the header, legend, sections and footer all share that frame. Sections open with **section** top padding (clamp(5rem, 4rem + 5vw, 9rem)); each case region is padded by **region** (clamp(3rem, 2rem + 3vw, 5rem)) above and below and separated by a Hairline Dew rule. The same **region** value is the gap under every section head. Two-column compositions (wide cases, split case + screenshot, About) use the **column** gap (clamp(2rem, 1rem + 4vw, 5rem)).

The hero is full-bleed and at least `max(640px, 100svh)` tall: copy in the left column (lede capped at 31rem), the garden canvas behind it starting where the longest copy line ends, and the legend strip pinned to the bottom. Below 820px the hero stacks: copy on top, a 300px garden band, then the legend.

Wide cases (Ummix, Lead Generation) place the region head on the left (0.85fr) and the throw on the right (1.15fr) above 900px. Flow groups are three equal columns (two, capped at 62rem, for the lead case) and collapse to one column at 900px. Rain-law diagrams swap from horizontal to vertical at 640px so every outcome stays on screen. Reading measure is 62ch for body and captions.

Breakpoints in use: 380, 480, 560, 640, 720, 800, 819/820 and 900/901px (max-width queries, plus one min-width at 901px); see Known deviations.

## Elevation & Depth

The garden is flat. Depth is tonal (Night Soil under Ground under Moss and Wet Slate Moss) and comes from layering the canvases behind copy, not from shadows. Translucent tints are used where text crosses the rain: the legend sits on `rgba(20, 27, 23, 0.72)`, the scrolled header on `rgba(20, 27, 23, 0.92)`, and hero bed labels on a small ground patch, all without blur.

### Shadow Vocabulary
- **Laid print** (`box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.6), 0 8px 18px -10px rgba(0, 0, 0, 0.5)`): screenshots only, paired with a slight tilt (−1.2deg landscape, 1.4deg phone) so product shots read as prints laid on the ground.

### Named Rules
**The Flat Garden Rule.** No glass, no backdrop blur, no glow, no coloured shadows. The only shadow belongs to product screenshots.

## Shapes

Gently rounded and organic. Product images and the portrait use a soft 14px radius; every button, pill, toggle and small control (including the skip link) is a full pill (999px); the focus ring rounds at 4px. The recurring silhouette is the drop: a square with three 50% corners and one sharp corner, rotated −45deg (`border-radius: 50% 50% 50% 0`), used as legend keys, case rain markers, kit markers and path-stream nodes. Diagrams are drawn with 1 to 1.2px strokes, ringed circle nodes (radius 5 to 7, sinks 8 to 9 filled with Wet Slate Moss) and soft quadratic or cubic curves where paths merge or split. Clouds are an authored three-crown silhouette with a flat, shaded belly.

## Components

### Buttons
Soft, confident pills with a small directional nudge.
- **Shape:** full pill (999px), icon gap 0.55em, 1.05em inline SVG icons.
- **Primary:** Parchment Cream fill, Cream Ink text, 0.8em × 1.35em padding. One per view ("See the work").
- **Ghost:** transparent with a Drawn Path border and Pale Leaf Ink text ("Download CV", header "CV"); hover sharpens the border to Sage Ink and adds a 5% ink wash.
- **Small:** 0.55em × 1em, label size; used in the header.
- **Hover / Focus / Active:** on fine pointers the arrow icon slides 3px right (download icon 2px down) over 200ms; press scales to 0.97 over 160ms on the strong ease-out; colours cross-fade over 200ms. Focus is a 2px cream outline offset 3px.

### Navigation
Fixed header sharing the page frame. Wordmark in Quicksand 600 at 1.1rem (1rem under 380px); links in label size, Sage Ink, turning Pale Leaf Ink on hover and for the section being read (`aria-current`). Transparent over the hero; after 24px of scroll it takes the Night Soil tint and a Hairline Dew bottom border over 0.3s. Below 720px only Work, Contact and the CV pill remain.

### Legend Strip (signature)
The level key to the whole garden, at the foot of the hero. Hairline top border, translucent Night Soil tint, label-size text. Items: a drop glyph per rain with its name in ink and a one-word meaning in Lichen Ink ("automation", "AI", "product"), then location and status ("Chivasso, Italy · EU citizen · open to relocation"), a "Write to me" link and the "Pause rain" toggle. It is plain inline content, not an ARIA list. The toggle is a ghost pill (Drawn Path border, Sage Ink); pressed, it fills Sage Ink with ground text and reads "Resume rain". The choice persists for the session, stops every ambient loop on the page and redraws the hero as the same still trajectory drawing used for reduced motion. It is hidden under reduced motion, where nothing moves anyway. Below 820px the gaps tighten and location wraps to its own line in Lichen Ink; the meanings stay visible at every width.

### Hero Garden (signature)
A full-bleed canvas. Three clouds (blue "automation", red "AI", clear "product") rain toward labelled beds (flat 1px ellipses) for the systems they fed. Drops are short round-capped streaks (1.6px, 1.2px for clear) under local gravity that strengthens near the bed so deflected drops still land; landings spawn a flat ripple that fades over 1.1s. The pointer pulls drops within 190px (120px on small screens), shown by a faint dashed ring. Cloud labels ride a curved baseline above each cloud. Reduced motion, and the Pause rain control, draw each trajectory once as a dashed line.

### Region (case) Anatomy
Each case is a garden region separated by a hairline rule, in this order:
- **Rains:** a row of drop glyphs naming the kinds of work in the case, exposed to assistive tech as one image labelled with its rains (e.g. "Rains: AI, product").
- **Title + curved subtitle:** Region Title with a Lichen subtitle that garden.js redraws on a gentle sag (Quicksand 400, 22px, up to 14px of sag) as decorative SVG; the level text stays for screen readers and no-JS.
- **Meta:** role, dates and mode in label size, Lichen Ink.
- **Throw:** the nine-second line in Throw type (max 46rem), optionally followed by a proof Number in Quicksand 600 with a blue arrow icon and a Sage Ink qualifier.
- **Then the detail:** body copy, flows, stack pills, links (500 weight, underlined with Drawn Path, full ink on hover), the rain-law diagram, and a Lichen note for private work.

### Flows
Columns that split a case by rain. Each starts with a 2.5rem × 1px hairline in its rain colour (the only colour in the column), a Title heading in ink, and Sage Ink prose at 0.97rem. Three columns, or two capped at 62rem; one column below 900px.

### Rain-Law Diagrams (signature)
Each case's pipeline as an inline SVG: Drawn Path strokes at 1.2px, ground-filled nodes ringed in Lichen Ink, sinks filled Wet Slate Moss and ringed in Sage Ink, Sage Ink labels. Every figure ships a horizontal and a vertical variant; the vertical one replaces it below 640px. While on screen, nine drops (r 4, colours from the case's rains) travel the paths at 170px/s, staggered 0.55s, choosing a random branch at each split; arriving at an outcome they pulse a ring that scales to 2.6× and fades over 700ms on the strong ease-out. Reduced motion places one still drop halfway along every path. Caption below in label size, Lichen Ink, beginning "Rain law:".

### Stack Pills
Quiet tags for tools. Moss Surface fill, Sage Ink text, 0.82rem, pill radius, 0.25em × 0.75em padding, 0.4rem gaps. No border, no colour, no hover.

### Path Stream
The career as a vertical stream. A 1px line runs down the left, shading from clear through red and blue into water (the only gradient besides the hero ground). Each entry hangs a 0.72rem drop node in its rain colour (water for the engineering years), then a tabular Lichen date, a Title role and Sage Ink detail.

### Contact Pool
The level, quiet close. Centred column: Display Close question, Lede, the email in Contact type underlined in cream at 1px (2px on hover), icon links in Sage Ink, CV language links. Behind it a canvas: one drop every 1.1s falls into a flat elliptical pool surface (Hairline at 10%) and settles as three widening rings over 3s.

## Do's and Don'ts

### Do:
- **Do** assign every coloured mark through the rain law: blue (#7fb2ff) automation and data flows, red (#ff7a66) AI and LLMs, clear (#dfe7ea) product and platform, water (#8fb3a6) only for the engineering years.
- **Do** keep one cream (#ece2cc) primary action per view; use ghost pills and underlined links for the rest.
- **Do** draw diagrams in hairlines (1 to 1.2px Drawn Path strokes) with ringed circle nodes and drop glyphs.
- **Do** open each case with its rains, title, curved subtitle and a nine-second throw line before any detail.
- **Do** ease every UI transition with `cubic-bezier(0.23, 1, 0.32, 1)` and let motion fall, bend and settle.
- **Do** give every ambient animation a still-drawing fallback under `prefers-reduced-motion` and stop it with the Pause rain control.
- **Do** keep curved text decorative and duplicated in level text for assistive tech.
- **Do** ship a vertical variant for any horizontal diagram that would lose outcomes on a phone.

### Don't:
- **Don't** use glass, backdrop blur, glow or coloured shadows; the only shadow is the laid-print shadow on screenshots.
- **Don't** use gradient text.
- **Don't** put kicker or eyebrow labels above headings; the rain drops are the only marker above a case title.
- **Don't** use a rain colour as decoration, emphasis or state; if it does not name a kind of work, it is ink or cream.
- **Don't** use pure black grounds or pure white text.
- **Don't** let anything bounce or overshoot.
- **Don't** curve body copy, ledes, labels or the legend.
- **Don't** lay cases out as equal cards in a grid; each case is a region with its own rain law.

### Known deviations (recorded, not rules)
These exist in the build and are not to be copied into new surfaces:
- Off-token literals: hero ground gradient stops (#22302a, #1f2924), the primary hover (#f6eedc), the hero bed stroke (`rgba(214, 226, 214, 0.32)`, beside the 0.28 Drawn Path token) and the laid-print shadow's pure-black `rgba(0, 0, 0, …)`.
- Breakpoints are scattered (380, 480, 560, 640, 720, 800, 819/820, 900/901px) rather than drawn from a small set.
- Hero cloud labels ride their curves in Figtree, while the direction calls for the display face on curved baselines.
- The hero has no separate role line; role lives in the claim and the lede.
- Path-stream dates (`stream__when`) sit above each role title; treat them as timeline metadata, not as licence for eyebrow labels elsewhere.
