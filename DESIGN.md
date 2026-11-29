---
version: zine-30
colors:
  ink: "#211A2C"
  mutedInk: "#50627A"
  canvas: "#D7C4AA"
  paper: "#F4E6CF"
  primary: "#D8F238"
  primaryDark: "#845300"
  coral: "#FFE0DC"
  mint: "#C8EEDD"
  sky: "#D8E9FF"
  line: "#D8E1EB"
  answerA: "#BB3845"
  answerB: "#205DB2"
  answerC: "#087467"
typography:
  display:
    fontFamily: "Trebuchet MS, Segoe UI, sans-serif"
    lineHeight: "1.12"
  body:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    lineHeight: "1.45"
  data:
    fontFamily: "Cascadia Mono, Consolas, monospace"
rounded:
  control: "0.8125rem"
  panel: "1.375rem"
spacing:
  sm: "0.625rem"
  md: "1rem"
  lg: "1.5rem"
components:
  answer:
    minHeight: "5rem"
    radius: "control"
  button:
    minHeight: "3.125rem"
    radius: "control"
---

## Overview

29 November 2026: direcția finală este un „Money Zine” phone-first inspirat de posterul de referință furnizat de utilizator. Hârtia crem, fâșiile rupte roz/lime, albastrul cobalt, tiparul imperfect și mascota-monedă formează identitatea. Compoziția zilnică urmează posterul: zi, sold și timer supradimensionate, scenă ilustrată, întrebare mare, apoi trei răspunsuri.

Reference evidence: Kahoot's official participant-device guide puts questions and answers together on the player's screen (https://support.kahoot.com/hc/en-us/articles/115003197928). Duolingo's official core-tabs redesign explains consistent controls, purposeful illustrations and balancing simplicity with clarity (https://blog.duolingo.com/core-tabs-redesign/). These inform interaction hierarchy; no logos, proprietary artwork, accounts, leaderboards or scoring were copied.

## Colors

Fundal crem texturat, cerneală mov-negru, roz intens, lime acid, albastru cobalt și portocaliu. Literele A/B/C, etichetele complete și costurile suplimentează culoarea; nicio culoare nu indică „răspuns corect”.

## Typography

Fonturi locale cu acoperire română. Titlurile folosesc Segoe UI Black/Arial Black, fără Impact condensat; corpul folosește Segoe UI. Textul rămâne real în DOM, nu este inclus în imagini.

## Layout

Single column at every width; max 500px centered on desktop. Posterul poate derula natural: ierarhia vizuală are prioritate față de înghesuirea tuturor opțiunilor în primul viewport. Bugetul rămâne vizibil, iar detaliile folosesc disclosure nativ.

## Elevation & Depth

Short bottom edges on answer tiles and start buttons communicate pressing. Static question panels have a single low bottom edge. No paper, receipt, sticker or sidebar metaphors.

## Shapes

13px answer controls, 22px question panel, small 36px brand mark. The start-screen coin is the only character element.

## Components

Model B ownership: runtime CSS variables in src/styles.css are canonical. This document mirrors values: ink → --ink, mutedInk → --muted-ink, primaryDark → --primary-dark, answerA/B/C → --answer-a/b/c. Local font variables own typography. Native details owns wallet/settings disclosures; native dialog owns reset.

All answers show full descriptions and immediate costs. Feedback condenses the question and shows explanation, budget effect and next-day action together. The timer remains a persisted real deadline: 20 seconds normally, 200 with extended time, no timer for Gimnaziu. Expiry locks answers and allows retry.

## Motion

The wallet stays anchored as days change. A 620ms soft entrance cycles through drift, settle and slight turn gestures; the welcome and final result have distinct scale entrances. Feedback unfolds locally over 520ms. No clipping wipe or duplicated outgoing pages. Answer contents appear 65ms apart; their controls retain their layout. The coin greets on the start screen, then rolls, hops or waves over 1200ms on new days and reacts differently to spending versus keeping money. All gestures finish; there are no additional loops.

Web Animations API owns these sequences without delaying state updates, persistence or the real deadline. Changed balances count toward their saved amount over 720ms with deceleration; budget meter width follows the same timing. Interruption, backgrounding and printing settle numbers immediately to the true value. Reduced motion uses only a 100ms opacity change and immediate final numbers; changing the preference cancels active motion. Browsers without the animation API change views immediately.

Verification: `scripts/check-motion.mjs` exercises both motion preferences through all 30 days, duplicate clicks, reset, reload, keyboard focus, deadline continuity and 320/390/1440px layouts. Invoke it like the existing browser scripts with an optional Playwright module path and browser executable path.

## Do's and Don'ts

- Design and verify the phone screen first.
- Put decisions and continuation within easy reach.
- Keep the seven-day progress indicator and costs visible.
- Avoid large decorative heroes, desktop sidebars, dense finance dashboards and extra scroll before play.
- Preserve keyboard operation, native disclosure semantics, reduced motion, text zoom and printable results.
