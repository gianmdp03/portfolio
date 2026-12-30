---
name: Gianluca Castorina Portfolio
description: Unified dark-first architectural engineering monograph with a full-surface light mode toggle.
colors:
  dark-bg: "#0e1014"
  dark-bg-alt: "#13161c"
  dark-surface: "#191d25"
  dark-ink: "#f3f1ec"
  dark-ink-secondary: "#bcbab3"
  dark-accent: "#f07d56"
  dark-dc-bg: "#0c1316"
  dark-dc-accent: "#5fe0c1"
  dark-pointly-bg: "#10141d"
  dark-pointly-accent: "#6da8ff"
  dark-studio-bg: "#14161b"
  light-bg: "#f5f2eb"
  light-bg-alt: "#ece8df"
  light-surface: "#e4dfd4"
  light-ink: "#111317"
  light-ink-secondary: "#3b3f48"
  light-accent: "#b23a16"
  light-dc-bg: "#edf4f2"
  light-dc-accent: "#0c6e5b"
  light-pointly-bg: "#eef2f7"
  light-pointly-accent: "#1d4ed8"
  light-studio-bg: "#f0ece4"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 1.55rem + 3vw, 4.15rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 2.1vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  technical:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.01em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
spacing:
  gutter: "clamp(1rem, 3.2vw, 2.5rem)"
  section: "clamp(4.5rem, 8.5vw, 8rem)"
  header: "4.5rem"
components:
  button-primary-dark:
    backgroundColor: "{colors.dark-ink}"
    textColor: "{colors.dark-bg}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-primary-light:
    backgroundColor: "{colors.light-ink}"
    textColor: "{colors.light-bg}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-doctorchart:
    backgroundColor: "{colors.dark-dc-accent}"
    textColor: "#071e19"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-pointly:
    backgroundColor: "{colors.light-pointly-accent}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
---

# Design System: Gianluca Castorina Portfolio

## Overview

**Creative North Star: "Unified Polarity Architectural Monograph"**

This portfolio maintains a single coherent color polarity across the entire document at all times — never mixing dark and light bands on the same screen. By default (`data-theme="dark"`), every section from Header through Footer renders on deep carbon and obsidian architectural surfaces separated by subtle tonal shifts and 1px structural hairlines. Activating the header theme toggle switches the entire document cleanly and instantaneously to full light mode (`data-theme="light"`), rendering every chapter on warm architectural paper and soft mineral tints.

**Key Characteristics:**
- 100% dark mode by default; 100% light mode on toggle, persisted in `localStorage` with zero flash before first paint.
- Subtle chapter tonal shifts and scoped product accents (Clinical Mint / Teal for DoctorChart, Cobalt for Pointly, Copper for Bycode Studio & global portfolio) without ever breaking surface polarity.
- Self-hosted variable WOFF2 typography (`Bricolage Grotesque`, `Hanken Grotesk`, `JetBrains Mono`) and borderless tonal interactive controls.

## Colors

### Primary
- **Luminous Copper (Dark)** (`colors.dark-accent`) / **Architectural Terracotta Copper (Light)** (`colors.light-accent`): Primary interactive signal for hover fills, inline links, focus rings, reading progress hairline, and selection.

### Secondary
- **Clinical Mint / Deep Clinical Teal** (`colors.dark-dc-accent` / `colors.light-dc-accent`): Strictly scoped to the DoctorChart chapter.
- **Pointly Cobalt** (`colors.dark-pointly-accent` / `colors.light-pointly-accent`): Strictly scoped to the Pointly chapter.

### Neutral
- **Dark Mode Surfaces:** Deep Carbon (`colors.dark-bg`), Elevated Carbon (`colors.dark-bg-alt`), Card/Panel Surface (`colors.dark-surface`), Warm Paper Ink (`colors.dark-ink`).
- **Light Mode Surfaces:** Warm Architectural Paper (`colors.light-bg`), Warm Sand (`colors.light-bg-alt`), Elevated Stone (`colors.light-surface`), Carbon Ink (`colors.light-ink`).

**The Unified Polarity Rule.** Every section on the page obeys the active `[data-theme]` polarity. Dark mode never contains white/light bands, and light mode never contains black/dark bands.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted variable WOFF2)
**Body Font:** Hanken Grotesk (self-hosted variable WOFF2)
**Technical Spec Font:** JetBrains Mono (self-hosted variable WOFF2)

**The Zero-Eyebrow Rule.** Headings carry their own weight with zero uppercase pill kickers above them.

## Layout

Mobile-first CSS Grid and Flexbox layouts verified from 320px to 1920px with zero horizontal overflow and no root `overflow-x: hidden` workarounds.

## Elevation & Depth

Tonal layering and 1px hairlines separate editorial sections; product screenshots receive a subtle adaptive `1px` ring (`--frame-ring`) plus soft ambient shadow so dark captures stay crisp on dark backgrounds and light captures stay crisp on light backgrounds.

## Shapes

Restrained rectangular geometry: 6px buttons and nodes, 12px screenshot frames and panels, 16px hero specimen frame.

## Components

### Theme Toggle
- **Style:** Borderless 44×44px tonal button in the sticky header (plus full-width labeled toggle inside the mobile drawer), switching `<html data-theme>` between `dark` (default) and `light` with zero animated transition lag and automatic `<meta name="theme-color">` sync.

### Buttons & Navigation
- Borderless tonal secondary buttons, high-contrast solid primary buttons, native `<details>` mobile drawer working even with JavaScript disabled, and compact 44×44px mobile controls at 320px.

## Do's and Don'ts

### Do:
- **Do** keep dark mode 100% dark and light mode 100% light across every section and route (including `/404`).
- **Do** snap theme switches cleanly without animating background colors across the document.
- **Do** preserve WCAG AA contrast independently in both themes.

### Don't:
- **Don't** mix dark sections and light sections in the same active theme.
- **Don't** add eyebrow kickers, decorative section numbers, wireframe 1px button outlines, or skill bars.
