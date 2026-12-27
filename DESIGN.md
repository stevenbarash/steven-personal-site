---
name: "Steven Barash Personal Site"
description: "Once UI Magic Portfolio adaptation with an isolated Windows 95 desktop."
colors:
  dark-page: "oklch(0.1448 0 0)"
  dark-ink: "#ffffff"
  dark-support: "oklch(0.7636 0 0)"
  dark-link: "oklch(0.8962 0.1030 203.93)"
  dark-border: "oklch(0.1957 0 0)"
  light-page: "oklch(0.9821 0 0)"
  light-ink: "oklch(0.1448 0 0)"
  light-support: "oklch(0.3677 0 0)"
  light-link: "oklch(0.4627 0.1273 249.48)"
  light-focus: "oklch(0.1391 0.0196 259.66)"
  light-border: "oklch(0.9461 0 0)"
  cyan-wash: "oklch(0.6640 0.1467 238.08 / 0.15)"
  black: "#000000"
  desktop-teal: "#008080"
  system-silver: "#c0c0c0"
  active-navy: "#000080"
typography:
  display:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "clamp(42px, 5.6vw, 68px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  introduction:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "clamp(20px, 2.5vw, 26px)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  section:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  reading:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  supporting:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 300
    lineHeight: 1.5
  desktop-interface:
    fontFamily: "Tahoma, Segoe UI, MS Sans Serif, Microsoft Sans Serif, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 400
  desktop-mobile-reading:
    fontFamily: "Tahoma, Segoe UI, MS Sans Serif, Microsoft Sans Serif, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  desktop-mobile-metadata:
    fontFamily: "Tahoma, Segoe UI, MS Sans Serif, Microsoft Sans Serif, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  surface: "16px"
  navigation: "24px"
  nav-item: "20px"
  dock-item: "12px"
  portrait: "50%"
  desktop: "0px"
spacing:
  content-max: "960px"
  homepage-max: "800px"
  gutter: "24px"
  mobile-gutter: "16px"
  section: "104px"
  small-section: "64px"
  group: "24px"
  touch-target: "44px"
  large-action: "48px"
components:
  primary-action:
    backgroundColor: "{colors.dark-ink}"
    textColor: "{colors.black}"
    rounded: "{rounded.navigation}"
    height: "{spacing.large-action}"
    padding: "12px 20px"
  primary-action-light:
    backgroundColor: "{colors.black}"
    textColor: "{colors.dark-ink}"
  secondary-action:
    rounded: "{rounded.navigation}"
    height: "{spacing.large-action}"
    padding: "12px 20px"
  social-action:
    size: "{spacing.large-action}"
    rounded: "{rounded.navigation}"
  navigation:
    backgroundColor: "{colors.dark-page}"
    rounded: "{rounded.navigation}"
    padding: "4px"
  dock-item:
    rounded: "{rounded.dock-item}"
    height: "{spacing.touch-target}"
  email-close:
    rounded: "{rounded.surface}"
    padding: "40px"
  contact-service:
    rounded: "{rounded.surface}"
    padding: "12px 16px"
  photography:
    rounded: "{rounded.surface}"
  start-face:
    backgroundColor: "{colors.system-silver}"
    textColor: "{colors.black}"
    rounded: "{rounded.desktop}"
    height: "23px"
---

# Design System: Steven Barash Personal Site

## Overview

**Creative North Star: "Magic Portfolio"**

Steven’s portrait and introduction lead the public site. A soft cyan wash draws attention to the greeting. Below it, plain reading sections give his experience, independent projects and photography room to speak for themselves.

Start opens a working Windows 95 desktop. It shares the portfolio’s content, but uses its own type, palette, windows and navigation.

**Key Characteristics:**

- A centered introduction followed by left-aligned reading sections.
- Dark by default, with a saved light theme.
- A floating navigation bar on wide screens and a labeled bottom dock on phones.
- Real photographs at their original proportions. Interactive diagrams for Localizr and Pult.

## Colors

Use Once UI’s gray neutrals, cyan brand and accent, contrast solids and translucent surfaces. Apply semantic variables in components. The tokens above describe the base colors before the ambient layer.

- **Page and text:** Use `--page-background` and `--neutral-on-background-strong`. In light mode, map the weak foreground to the medium neutral to preserve contrast over cyan. Resolve `--default-border` inside the themed boundary.
- **Actions:** Primary fills invert between white and black. Use `--brand-on-background-medium` for links and `--brand-on-background-strong` for standard focus rings (white in dark mode, deep blue in light mode).
- **Windows 95:** Teal workspace, silver controls, navy active titles and hard white-to-black bevels. The public theme never changes these colors.

**The Two-World Rule.** Scope Once UI styles and theme attributes to the portfolio. Only the open photo viewer may temporarily mirror its theme on the body. Restore the previous attributes on close.

## Typography

Use self-hosted IBM Plex Sans through `--font-portfolio` for public headings, copy and controls. The Latin subset falls back to system sans for Cyrillic. Keep the greeting within 760px. Balance the current role at body weight within 65ch. Reserve the lighter supporting style for prior employers and location. Allow 65–75ch for long-form project text.

At 767px and below, the greeting uses `clamp(32px, 8.5vw, 42px)`, the introduction uses 18px/1.5 and section headings use 26px. Windows 95 keeps its small Tahoma controls while increasing reading and metadata sizes on phones.

## Layout

The public main is 1008px including gutters. Center the narrower homepage inside it. Separate identity, career and actions by 32px, with 16px within the identity group. At the Once UI small breakpoint these gaps shrink to 12px and 8px.

Breakpoints are inclusive maximum widths. They belong to individual components:

| Width | Change |
| --- | --- |
| 1024px | Header switches from three balanced tracks to two. |
| 850px | Résumé sidebar narrows from 208px to 180px. Skills stack. |
| 768px | Gallery and homepage background columns stack. Homepage section gaps shrink. Desktop navigation still fits at exactly 768px. |
| 767px | Project diagrams stack with their notes. Dock replaces sticky navigation. Theme switch moves to the header. Use mobile gutters, smaller type and pinned Windows 95 windows. |
| 640px | Résumé profile moves above the chronology. Contact links stack. |
| 500px | Windows 95 Home and Contact lists become single-column. |
| 374px | Stack the two full-width hero actions instead of sharing a row. |

## Elevation & Depth

- **Navigation:** Once UI glass gives both bars a lit rim over the cyan wash. Fade content beneath the mobile dock. Use opaque surfaces for reduced transparency or increased contrast.
- **Reading sections:** Use space and thin separators. Reserve bordered surfaces for contact links and the email close.
- **Windows 95:** Use two inset bevel steps. Reverse the edges and offset the face when pressed.

The visible hero settles upward by 8px over 360ms without blurring the text. Changing the Localizr request traces the messages between services. Pressing a Pult key sends a single dot toward the simulated TV. Diagrams are still on load. Reduced motion removes these effects, transitions and smooth scrolling.

## Shapes

Use pill shapes for both navigation bars and their cyan selection. Keep the existing radius for large actions. Use the surface radius for photos and contact rows. Only the portrait gets a circular crop. Keep Windows 95 chrome square and the rounded S from `src/app/icon.svg` legible at favicon size.

## Components

### Navigation and theme

Keep the skip link and mark the selected destination with `aria-current="page"`. Use Home, Resume, Projects, Photos and Contact at all widths. Home is an icon on desktop. The dock shows all five labels at 12px (11px below 360px), a filled current item and inset focus. Keep focused content clear of the sticky header, dock and Start.

Apply `portfolio-theme` on `.portfolio-site` before paint. Keep `data-cfasync="false"` on the bootstrap script. Default to dark if storage fails and allow in-memory switching. Show one toggle whose icon and accessible name describe the next theme.

### Homepage and actions

Center the eager 72px portrait, greeting, introduction and career context. Follow with LinkedIn, GitHub and X (24px glyphs, 48px targets, 8px gaps), then Resume and Contact. Use Once UI Button for actions and SmartLink for inline links. Give keyboard focus a 2px outline with a 4px offset unless the component needs inset focus.

Follow the technical background with the stories behind Localizr and Pult. Link each story to the interactive demo in its writeup, then offer All projects. Outside of work links to the Amsterdam cyclists and All photos. End with Contact, a real mailto link and More ways to reach me. Keep customer work-example rows and desktop promotions out of this sequence.

### Experience and contact

Pair a sticky profile with three recent employers and expandable earlier roles. On Contact, lead with email. Pair each service name with a shared Simple Icons glyph and a description. Give the bordered links at least 64px height, a subtle hover fill and a stronger pressed fill. Announce new tabs on external profile links.

### Project diagrams

Keep every project title as a single link. On the index, put the Localizr and Pult diagrams beside their summaries and stack them below the text on phones. The other entries use the second column for status and technologies.

Localizr uses a sequence diagram with two underlined scenario choices. On the detail page, readers can inspect stages by pointer or keyboard. Underline the selected label in the theme accent and update the polite, atomic explanation. Selecting a skipped stage switches to its scenario.

Pult links a working directional pad with a simulated Google TV. Highlight the last key, the corresponding byte and the selected photograph. Keep each key at least 44px across. At smaller widths, drop the phone bezel and move the byte labels below the controls. Keep keyboard focus distinct from the last key pressed.

### Photography

Use one masonry grid with a 24px gap. Keep each image’s alt text, title and verified location and camera details. Load the first image eagerly and the rest lazily. Each thumbnail is a button that opens the shared Once UI PhotoViewer, including by Enter or Space.

Support direct links such as `/photos?photo=amsterdam`, browser history, arrows and swipes. Keep focus inside the viewer and lock background scrolling. Escape, the 44px close button, a desktop backdrop click or a downward swipe dismisses it. Restore focus to the current thumbnail, even after changing photos.

### Start and Windows 95

Keep Start fixed at bottom left on every public route, including errors. Its flag and bold beveled face sit inside a separate touch target beside the dock. Link to `/desktop` without prefetching. There, Start opens the real menu. Floating windows drag only by their title handles. End capture on release, cancellation, lost capture, blur, resize or maximize. Keep 44px coarse-pointer targets, keyboard access and taskbar restore.

### Attribution

The footer pairs Steven’s name with an underlined Credits link. Keep `/credits` publicly reachable with the Magic Portfolio source, Once UI attribution and CC BY-NC 4.0 license.

## Do's and Don'ts

### Do:

- **Do** keep navigation and Start targets at least 44px and focus visible in both themes.
- **Do** keep the full library on /photos and the portrait as the only homepage photograph.
- **Do** preserve public writeup links, photo deep links, metadata and accessible names.
- **Do** keep shared content consistent between the portfolio and Windows 95.

### Don't:

- **Don't** add project showcases or GitHub links to the résumé, or expose private repository links on the homepage.
- **Don't** invent customers, claims, testimonials or outcomes.
- **Don't** restore Quiet Studio restrictions or add dashboard cards, template filler, a blog or a newsletter without a content need.
- **Don't** apply global Once UI resets or set a shared root theme.
