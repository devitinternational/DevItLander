---
name: DevIt International
description: A web, app, brand and SEO studio drawn as a set of technical drawing sheets, from scope sheet to "As built".
colors:
  trace-canary: "#fcbd1c"
  trace-amber-text: "#8a5d00"
  revision-red: "#c4301f"
  dimension-blue: "#2b59c3"
  pen-ink: "#141619"
  plotter-bond: "#f1f2ee"
  bond-card: "#f8f9f6"
  bond-muted: "#e4e6e0"
  ink-muted: "#51565d"
  hairline-border: "#cacdc6"
  field-stroke: "#7b7f76"
  classic-sheet: "#080808"
  classic-card: "#0f0f0f"
  classic-ink: "#f2f2f2"
  classic-ink-muted: "#8c8c8c"
  classic-trace-ink: "#0a0a0a"
  classic-revision-red: "#ff6b52"
  classic-dimension-blue: "#78a0ff"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.9rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 100"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'tnum' 1"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 72"
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 100"
rounded:
  pen: "2px"
  balloon: "9999px"
  phone: "1.4rem"
spacing:
  sheet-gutter: "8px"
  cell-x: "12px"
  cell-y: "10px"
  sheet-inner-sm: "16px"
  sheet-inner-md: "48px"
  sheet-inner-lg: "64px"
  sheet-block-lg: "80px"
components:
  button-trace:
    backgroundColor: "{colors.trace-canary}"
    textColor: "{colors.pen-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pen}"
    padding: "0 20px"
    height: "46px"
  button-ink:
    backgroundColor: "{colors.pen-ink}"
    textColor: "{colors.plotter-bond}"
    typography: "{typography.button}"
    rounded: "{rounded.pen}"
    padding: "0 20px"
    height: "46px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.pen-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pen}"
    padding: "0 20px"
    height: "46px"
  chip:
    backgroundColor: "{colors.bond-card}"
    textColor: "{colors.pen-ink}"
    rounded: "{rounded.pen}"
    padding: "0 15px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.trace-canary}"
    textColor: "{colors.pen-ink}"
    rounded: "{rounded.pen}"
  field:
    backgroundColor: "{colors.bond-card}"
    textColor: "{colors.pen-ink}"
    rounded: "{rounded.pen}"
    padding: "11px 14px"
    height: "46px"
  title-block-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "10px 12px"
  balloon:
    backgroundColor: "{colors.bond-card}"
    textColor: "{colors.pen-ink}"
    rounded: "{rounded.balloon}"
    size: "24px"
  balloon-callout:
    backgroundColor: "{colors.trace-canary}"
    textColor: "{colors.pen-ink}"
    rounded: "{rounded.balloon}"
    size: "24px"
---

# Design System: DevIt International

## Overview

**Creative North Star: "The Drawing Set"**

Every page is a set of technical drawing sheets. Pen ink sits on cool plotter bond. Each section is a numbered sheet (A-001 Cover, A-101 Register, A-201 Work, A-301 Services, A-401 Programme, A-501 Brief, A-601 Notes), with an ink border, zone rulers (1–8 across, A–F down) and a sheet-number tab in the bottom-right corner. Content is drawn on top as real drawing furniture: title blocks hold facts, dimension lines hold measurements, numbered balloons key callouts to features in screenshots, and a rubber stamp marks a project's status. Canary trace paper is the markup layer. It is the highlighter behind a phrase, the selected chip, the primary button, and the whole brief sheet.

Density is high and orderly. Information sits in hairline grids, not in floating cards, and proof is real shipped sites framed like elevations. The system rejects the dark studio template: near-black, one glowing accent, giant uppercase, marquees and card grids. The palette can still be switched back to the earlier near-black "classic" scheme through one config value, so every surface must read in both schemes.

Motion is a single grammar: lines draw, highlighters sweep, stamps land, sheets stack, and layers isolate. It is wired on idle after hydration and only runs when the visitor allows motion. Without JavaScript, or with reduced motion, every element is already complete.

**Key Characteristics:**
- Sheets, not sections: an ink border, zone rulers, a sheet-number tab, and a floating title block that tracks the current sheet.
- One face, Archivo, used across its width axis: expanded for drawing titles, condensed for annotations.
- Four ink colours with fixed jobs: pen ink for linework, canary for markup, revision red for stamps and errors, dimension blue for measurements and focus.
- Square, pen-weight forms (1.5px rules, 2px corners). The only round shapes are balloons, the frame dots and the phone outline.
- Complete without JavaScript. Motion only animates toward a state that already exists.

## Colors

A cool, near-neutral paper-and-ink base. Three marking colours each have one job and are never interchangeable. Tokens are space-separated RGB/HSL channels in `src/app/globals.css`. Components use `bg-brand`, `text-brand-text`, `text-redline`, `text-dim`, `border-line` and similar classes, never hex. The active scheme comes from `SITE.palette` in `src/lib/site.ts`, which is stamped on `<html data-palette>`. Its value is `"v2"`, the Drawing Set. `"classic"` restores the 2026 near-black scheme and must stay restorable.

### Primary
- **Canary Trace** (trace-canary): the markup layer. It fills the highlighter (`Mark`), the selected chip, the primary button, the active nav sheet, callout balloons on screenshots, the "Our product" register tag, and the entire brief sheet (`tone="trace"`). It is a fill only, because it reaches 1.5:1 on the sheet.
- **Trace Amber Text** (trace-amber-text): the canary's text form on the light sheet (5.1:1). It is mapped to `brand-text`. In classic it reverts to canary yellow.

### Secondary
- **Revision Red** (revision-red): rubber stamps, required-field asterisks, invalid field borders and error text. Use it nowhere else.

### Tertiary
- **Dimension Blue** (dimension-blue): dimension lines and their labels, timeline annotations, inline sheet links, the text caret, and the one focus ring.

### Neutral
- **Pen Ink** (pen-ink): text, 1.5px sheet linework, ink buttons, and ink on canary (10.7:1).
- **Plotter Bond** (plotter-bond): the sheet ground.
- **Bond Card** (bond-card): the brighter paper inside title blocks, frames, chips, fields and the HUD.
- **Bond Muted** (bond-muted): quiet fills.
- **Muted Ink** (ink-muted): ledes, secondary copy and title-block labels (6.6:1 on the sheet).
- **Hairline** (hairline-border) and **Field Stroke** (field-stroke): the default border and the input outline. Most linework is pen ink at alpha instead: `rule-ink` is ink at 85% and `rule-hair` is ink at 18%.
- **Classic set** (classic-*): the near-black scheme's sheet, card, ink, muted ink, trace ink, red and blue. In classic, canary returns as both fill and text, `Mark` becomes canary text with no fill, and stamps lose their multiply blend.

### Named Rules
**The Fill-Only Canary Rule.** Canary is a fill under ink, never text on the sheet. Accent text uses `brand-text`.

**The One Job Rule.** Red marks revisions and errors, blue marks measurements and focus, canary marks markup and the one action. A colour never borrows another colour's job.

**The Token-Only Rule.** Components reference palette tokens, never hex, so that switching `SITE.palette` back to `"classic"` restores the old scheme everywhere.

## Typography

**Display Font:** Archivo (variable, wdth 62–125, wght 100–900, self-hosted), with system-ui fallback
**Body Font:** Archivo
**Label/Mono Font:** Archivo condensed. There is no mono face, and digits use tabular figures throughout (`font-variant-numeric: tabular-nums` on body).

**Character:** One family carries every voice through its width axis. Heavy expanded Archivo reads as a stencilled drawing title, and tight condensed capitals read as plotter lettering on a title block. `font-serif`, `font-display` and `font-body` all resolve to Archivo, so no other face can load. Width utilities are `font-condensed` (72%), `font-semicondensed` (88%), `font-wide` (112%) and `font-expanded` (125%).

### Hierarchy
- **Display** (drawing title: 800, wdth 112, clamp(2.5rem, 5.2vw, 4.9rem), line-height 0.95, tracking -0.035em, balanced wrap): the cover H1. Inner-page covers run larger, at clamp(2.5rem, 6vw, 5.5rem). One phrase may carry the highlighter at the same weight.
- **Headline** (drawing title, clamp(2.25rem, 5vw, 4.5rem) with per-sheet variants from 2rem to 4.5rem): each sheet's H2. Project names use the same class at 1.875–2.25rem.
- **Title** (700, wdth 100, 1.125–1.875rem): question and step headings (the brief, the notes, programme phases) and register names.
- **Body** (400, 1.125rem, line-height 1.625): ledes and descriptions at 38rem (about 62ch) or narrower, with muted ink for ledes. Supporting lists use 0.95rem.
- **Label** (annotation: 600, wdth 72, 0.6875rem base and 9–10px in use, tracking 0.07em, uppercase): title-block labels, dimension text, sheet numbers, zone ticks, table heads and frame URLs.

### Named Rules
**The One Face Rule.** Archivo is the only typeface. Change its width and weight, never its family.

**The No-Eyebrow Rule.** Nothing sits above a heading. No kicker, eyebrow label or hairline goes over an H1 or H2. Annotation lettering lives inside drawing furniture: title-block cells, dimension lines, the sheet tab, a caption row, or beside a heading on the same baseline (for example, "Brief · step 1 of 5"). The page-header `eyebrow` prop is rendered as the title block's "Subject" cell, never above the title.

## Layout

The page is a vertical stack of sheets. Each sheet has an 8px outer gutter (16px from sm, 24px from lg) around a 1.5px ink border. The inner field steps from 16px to 32px, 48px and 64px horizontally and from 40px to 64px and 80px vertically. Inside a sheet, content sits on a 12-column grid from lg (1024px). Typical splits are 7/5 (cover, brief, notes), 4/8 (register, programme) and 6/6 (services), and work projects alternate 7/5 left and right. Below lg everything is one column in reading order. Zone rulers appear on top and bottom from md and on the sides from lg.

Fixed furniture includes a register strip navbar (inset, bordered, 56px or 64px, hides on scroll down), a floating title block HUD (bottom-right, 280px, lg and up, only on sets of three or more sheets), and a mobile bottom bar holding the one action plus WhatsApp. Smooth scrolling is Lenis on the native window, so CSS sticky works. The services diagram and the brief's title block use `lg:sticky`, and anchors clear the navbar with a 7rem scroll margin.

**The Strict Grid Rule.** Facts go in hairline grid cells (title blocks, tables, keys), never in free-floating cards.

## Elevation & Depth

The sheet is flat paper. Depth means one sheet lying over another, so it appears only where paper physically overlaps.

### Shadow Vocabulary
- **Sheet overlap** (`box-shadow: 0 -18px 40px -28px hsl(var(--foreground) / 0.5)`): on every sheet face, an upward shadow that shows when a sheet slides over the one before it.
- **Floating title block** (`box-shadow: 0 10px 30px -12px hsl(var(--foreground) / 0.45)`): the fixed HUD only.
- **Trace lift** (`box-shadow: 0 6px 14px -8px hsl(var(--foreground) / 0.45)`): a short soft lift under the canary button, which reads as a slip of trace paper.

### Named Rules
**The Paper-Overlap Rule.** Shadows are soft and come only from paper lying on paper. Rules, hatching (45°, 1px at 7px pitch) and tonal fills do every other job.

## Shapes

Forms are drawn with a pen. Rules are 1.5px for structure (sheet borders, frames, title blocks, buttons, chips, fields) and 1px for hairline subdivisions. Corners are square with a 2px pen corner on buttons, chips and fields. The circle is reserved for balloons, callout dots and the three browser-frame dots. The phone elevation is the one rounded outline (1.4rem outer, 1rem screen). Stamps are the only rotated element (-6°), drawn with a double rule (a 2px border and a 1px outline offset by 2px). Icons are drawn inline in the pen weight (1.75 stroke at 16px, square caps).

## Components

### Buttons
- **Shape:** squared pen corner (2px), 1.5px ink outline, minimum height 46px, Archivo 700 at 0.9375rem, 0.6em gap for a trailing arrow.
- **Primary (trace):** canary fill and ink text with the trace lift. This is the single "Start your brief" action, used in the navbar, the HUD, the mobile bar and the footer.
- **Ink:** ink fill and paper text, for in-sheet commitments ("Read the case study", "Send brief").
- **Line:** a transparent fill with an ink outline, for secondary routes ("All projects", "Visit site", "Back").
- **Hover / Focus / Active:** the fill fades in 160ms on expo-out (canary to 82%, ink to 85%, line to a 6% ink wash). Pressing moves the button down 1px. Focus is the global 2px dimension-blue ring at a 3px offset. Disabled buttons drop to 45% opacity.

### Chips
- **Style:** a bond-card fill, a 1.5px outline in ink at 80%, a 2px corner, a 44px minimum height, and weight 600.
- **State:** hover gives a 35% canary wash. Selected (`aria-pressed`, `aria-checked` or `data-state="on"`) gives a full canary fill with a full ink border. Chips are real radio inputs in the brief and act as one-tap entry points on the cover.

### Cards / Containers
- **Title Block:** a 1.5px ink frame on bond card holding a two-column label/value grid. Labels are muted annotation lettering and values are 0.875rem medium, separated by hairlines. Each project, the page header, the brief summary and the footer use it.
- **Frames:** the browser elevation is a 1.5px ink frame with three outline dots and a URL in annotation lettering above a 16:10 screenshot. The phone elevation is a rounded outline.
- **Corner Style / Shadow:** square and flat (see Elevation & Depth).

### Inputs / Fields
- **Style:** drawn as title-block cells, with a bond-card fill, a 1.5px field-stroke outline, a 2px corner, a 46px minimum height and 1rem text.
- **Focus:** a 2px dimension-blue outline at a 1px offset, and the border goes to full ink.
- **Error / Disabled:** a revision-red border (`aria-invalid`) with red alert text below.

### Navigation
- **Style:** a bordered register strip. The logo cell sits next to sheet links, each with a 9px annotation sheet number over a 0.9375rem semibold label, divided by hairlines. The current sheet fills canary. WhatsApp and the canary "Start your brief" cell close the strip on the right.
- **Mobile:** an "Index" toggle opens the drawing register as a full sheet of drawing-title links with their sheet numbers. A fixed bottom bar carries the one action and WhatsApp.

### Dimension Line (signature)
Two 45° ticks with a hairline on each side of a centred annotation label, all in dimension blue. It carries real measured facts (page weight, layout shift, timelines). It draws outward from its label.

### Callout Marker (signature)
A callout is three parts: a 2px ink **dot** on the feature, a 1px ink **leader**, and a canary numbered **balloon** offset into clear space so the feature stays readable. Offsets scale with `--mk` on narrow frames. A numbered list beside the frame repeats each balloon's note in text.

### Stamp (signature)
Revision-red uppercase lettering (800, wdth 80, 0.08em tracking) in a double rule, rotated -6°, with a multiply blend on the sheet. Its vocabulary is status only: "As built" for client work and "Our product" for DevIt's own products, each with the year.

### Motion grammar
`SheetMotion` (`src/components/sheet/sheet-motion.tsx`) orchestrates all of it in one place. It starts from `onIdle` after hydration.
- **Draw:** dimension lines scale from their label (0.9s, expo-out, 0.04s stagger). Programme bars extend from week 0 (1.1s).
- **Sweep:** the highlighter's background grows from 0% to 100% (0.85s, power3.inOut, 0.15s delay).
- **Stamp:** scales from 1.6 and -14° down to 1 and -6° (0.32s, power4.in).
- **Stack:** on desktop only (from 1024px), sheets marked `data-stack` pin and the next sheet slides over them as the covered face scrubs to scale 0.965 and opacity 0.55.
- **Layer isolation:** hovering or focusing one work project drops its siblings to 40% opacity (300ms, CSS `:has()`), like CAD layers switched off.
- **Gating:** an inline script adds `motion-ok` to `<html>` only when reduced motion is not requested. Pre-draw states (hidden stamps, zero-scale dimension lines, empty highlighters) exist only under `.motion-ok`. Under reduced motion, SheetMotion removes the class and only the HUD's sheet tracking runs. The services frame sequence also requires desktop and no data-saver. Otherwise it shows the static poster.

### Named Rules
**The One Action Rule.** The site has one CTA, "Start your brief". Every entry point calls `useStartBrief(from, type?)`, which presets the brief and scrolls to `#brief` or routes to `/contact#brief`. WhatsApp is the only secondary channel. No component invents a second conversion path.

**The Complete-Without-Motion Rule.** Everything renders finished and readable without JavaScript. Motion only animates toward that finished state, it runs only after idle, and it never runs when reduced motion is requested.

## Do's and Don'ts

### Do:
- **Do** build every new section as a `Sheet` with a drawing number and a short title so the HUD can track it.
- **Do** put facts in a `TitleBlock` and measurements on a `Dimension`, and use only real, measured values.
- **Do** key screenshot callouts with `Marker` (dot, leader and balloon) and repeat each note as text.
- **Do** route every call to action through `useStartBrief`, using the canary button style.
- **Do** use palette tokens only, and check each new surface under `data-palette="classic"` as well as `"v2"`.
- **Do** gate any new motion behind `onIdle`, `prefersReducedMotion()` and a `.motion-ok` pre-state.

### Don't:
- **Don't** set canary as text on the light sheet. Use `brand-text`.
- **Don't** load a second typeface or a serif-italic accent.
- **Don't** put an eyebrow, kicker or label hairline above a heading.
- **Don't** add a second primary CTA or a magnetic or cursor-following button.
- **Don't** use rounded cards, glows, or near-black-with-one-glowing-accent sections on the Drawing Set palette.
- **Don't** hide content behind a motion pre-state outside `.motion-ok`.
