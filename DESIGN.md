---
name: Steven Hansel
description: A single quiet column of ink on warm paper; the work and the contact links, nothing else.
colors:
  bg: "oklch(0.986 0.002 95)"
  fg: "oklch(0.22 0.004 95)"
  muted: "oklch(0.5 0.006 95)"
  faint: "oklch(0.9 0.004 95)"
  wash: "oklch(0.955 0.003 95)"
  bg-dark: "oklch(0.175 0.003 95)"
  fg-dark: "oklch(0.93 0.004 95)"
  muted-dark: "oklch(0.68 0.006 95)"
  faint-dark: "oklch(0.29 0.004 95)"
  wash-dark: "oklch(0.22 0.003 95)"
typography:
  headline:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.625
  title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.625
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  body-small:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
rounded:
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  gutter: "24px"
  row-gap: "40px"
  section: "64px"
  footer: "96px"
components:
  icon-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    size: "36px"
  icon-link-hover:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.fg}"
  tooltip:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.bg}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  status-pill:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "1px 8px"
  text-link:
    textColor: "{colors.muted}"
    typography: "{typography.body-small}"
  text-link-hover:
    textColor: "{colors.fg}"
  media-frame:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.lg}"
  avatar:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.full}"
    size: "56px"
---

# Design System: Steven Hansel

## Overview

**Creative North Star: "Ink on Warm Paper"**

The system is the category-standard personal page played straight: one narrow centred column, left-aligned text, a single type size for nearly everything, and no colour beyond ink. Hierarchy comes from weight and tone (ink against one muted grey), never from scale. The ground is a barely-warm near-white in light mode and a barely-warm near-black in dark mode, switched by the operating system's preference with no toggle.

Density is low and the rhythm is generous: wide vertical gaps between profile, projects and footer, and between project rows. Ornament is absent. The only depth is a soft shadow under the tooltip; the only borders are hairlines in the faint tone. Motion is short and uses one exponential ease-out curve.

The signature behaviour is attentional: when a project row is hovered or holds focus, its siblings fade to 45% opacity, so the one being read stands alone. Icon links reveal their label in an ink tooltip that rises 4px into place.

**Key Characteristics:**
- One family (Geist Variable), one size (15px) for name, headings and body; weight and tone carry hierarchy.
- Achromatic warm neutrals (hue 95, chroma at or below 0.006); ink is the only "accent".
- Hairline borders and a tonal wash instead of shadows and cards.
- Light and dark are peers, following `prefers-color-scheme`.
- One easing curve (exponential ease-out), 200ms for colour, 300ms for opacity and movement.

## Colors

A warm achromatic pair of grounds with ink, one muted grey, one hairline tone and one wash; every token has a dark-mode counterpart at the same role.

### Primary
- **Ink** (fg; fg-dark in dark mode): body text in headings and names, hover target for every link, the tooltip fill, the focus outline, and the selection highlight (inverted: ink background, paper text).

### Neutral
- **Warm Paper** (bg; bg-dark): the page ground and the tooltip's text colour.
- **Pencil Grey** (muted; muted-dark): secondary copy: the tagline, project descriptions, the "Projects" heading, link rows, the footer, resting icon colour.
- **Hairline** (faint; faint-dark): the footer rule, status pill border, logo tile border, resting link underline, scrollbar thumb.
- **Wash** (wash; wash-dark): hover fill behind icon links, the placeholder behind the avatar and project images.

### Named Rules
**The Ink-Only Rule.** There is no accent hue. Interactive emphasis is a move from Pencil Grey to Ink, or a Hairline underline darkening to Ink; never a colour.

**The Paired Mode Rule.** Every colour token is defined twice, once in the `@theme` block and once in the `prefers-color-scheme: dark` override. A new token that lacks a dark value is incomplete.

## Typography

**Display Font:** none; there is no display tier.
**Body Font:** Geist Variable (with ui-sans-serif, system-ui, sans-serif)

**Character:** A single neutral grotesk set small and relaxed, so the page reads like a well-kept note rather than a poster.

### Hierarchy
- **Headline** (600, 15px, 1.625): the person's name only.
- **Title** (500, 15px, 1.625): project names.
- **Body** (400, 15px, 1.625): tagline, section heading, project descriptions, set in Pencil Grey with `text-wrap: pretty`; the 36rem column keeps lines near 75ch.
- **Body Small** (400, 0.875rem): project link rows and the footer.
- **Label** (500 in tooltips, 400 in status pills; 0.75rem): tooltip text and status pills. Sentence case, no tracking.

### Named Rules
**The One Size Rule.** Name, section heading, project titles and body share 15px. Rank is expressed by weight (600 / 500 / 400) and tone (Ink / Pencil Grey), never by enlarging type.

## Layout

A single column, max-width 36rem (576px), centred in the viewport with 24px side padding; content within it is left-aligned. Top margin is 80px on mobile and 128px from 640px up; bottom padding 64px. The profile block stacks avatar, name (24px below the avatar), tagline and icon row (20px below). Projects begin 64px below the profile, rows are separated by 40px, and the footer sits 96px below the list behind a hairline with 24px above its text. Within a project row the name, optional status pill and link row share a baseline-aligned wrapping line, links pushed to the trailing edge; description follows 4px below, image 16px below. The only breakpoint in use is 640px (top margin); images use `sizes` of 576px above it and full column width below.

## Elevation & Depth

Flat. Surfaces sit on the ground with no shadow; separation comes from whitespace, hairline borders and the Wash tone. The single exception is the tooltip, a floating label that needs to lift off whatever it overlaps.

### Shadow Vocabulary
- **Tooltip lift** (`box-shadow: 0 4px 12px -2px rgb(0 0 0 / 0.18)`): the icon-link tooltip only.

### Named Rules
**The Flat Ground Rule.** Nothing at rest casts a shadow. A shadow is reserved for transient floating elements such as the tooltip.

## Shapes

Soft, small radii on interactive and framed elements, full rounds on the avatar and status pill, and 1px Hairline borders. Icon-link hit targets and tooltips use 6px corners; the project logo tile uses 8px with a Hairline border; the avatar and the status pill are fully round. The focus outline is 1.5px Ink, offset 3px, with 4px corners.

## Components

### Icon Links (social row)
Quiet glyphs that become a soft tile on hover.
- **Shape:** 36px square hit target, 6px corners; the row is pulled 8px left so the first glyph aligns with the text edge, 4px apart.
- **Default:** Pencil Grey glyph, no fill. Brand marks are filled; the mail glyph is a 2px rounded stroke. Optical sizes differ by mark (16, 18, 20px) to balance visual weight.
- **Hover:** Wash fill, glyph to Ink, 200ms exponential ease-out.
- **Focus:** global Ink focus outline; also reveals the tooltip.

### Tooltip
- **Style:** Ink fill, Warm Paper text, Label type at 500, 4px by 8px padding, 6px corners, Tooltip lift shadow. Centred 6px below its trigger, no wrapping.
- **Motion:** fades in while rising 4px (translateY -4px to 0), 300ms exponential ease-out, on hover and on `:focus-visible`. Decorative to assistive tech; the link carries `aria-label`.

### Project Row (signature)
- **Structure:** a 40px logo tile at left, 16px gap, then Title-weight name, optional status pill, trailing link row in Body Small, and a Pencil Grey description.
- **Sibling dim:** while any row is hovered (on hover-capable devices) or contains focus, every other row drops to 45% opacity over 300ms exponential ease-out.
- **Logo tile:** 40px square, 8px corners, Hairline border, Wash fill, the project's own mark inlined at 20px in Ink (`currentColor`, so it follows light and dark). A project with no mark yet gets the same tile as an empty dashed Hairline outline, never an invented logo. No screenshots in the list.

### Status Pill
- **Style:** fully round, 1px Hairline border, no fill, Pencil Grey Label text at 400, 1px by 8px padding. States work status in plain words ("In progress").

### Text Links
- **Style:** Pencil Grey text with a 1px Hairline underline offset 3px.
- **Hover:** underline darkens to the current colour and text moves to Ink, 200ms exponential ease-out.

### Avatar
- 56px circle, cover-fit, Wash placeholder behind it.

## Do's and Don'ts

### Do:
- **Do** set new text at 15px and rank it with weight (600 / 500 / 400) and tone (Ink / Pencil Grey).
- **Do** define every new colour in both the light `@theme` block and the dark override.
- **Do** use the one exponential ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`): 200ms for colour changes, 300ms for opacity and movement.
- **Do** separate content with whitespace and 1px Hairline borders; frame images with the media frame.
- **Do** give every interactive element the shared Ink focus outline and make hover-revealed content also appear on `:focus-visible`.
- **Do** draw icons as inline SVG in one stroke weight (2px, rounded joins) or as filled brand marks.

### Don't:
- **Don't** introduce an accent hue; emphasis moves from Pencil Grey to Ink.
- **Don't** enlarge the name or headings into a display tier.
- **Don't** put projects in cards or a grid; they are rows in one column.
- **Don't** add shadows to anything at rest; the Tooltip lift is for floating elements only.
- **Don't** add a manual theme toggle; mode follows the system.
