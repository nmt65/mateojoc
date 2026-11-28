# LUNA TA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicarea unei aplicații web educaționale complete, mobile-first, care simulează 7 zile de decizii financiare și produce o fișă finală 1-1-1.

**Architecture:** Aplicație statică modulară: un motor pur de joc, un strat sigur de persistență locală și o interfață cu rutare prin stări. Sursa este publicată pe GitHub, iar PWA-ul este distribuit prin Vercel; nu există backend sau date personale.

**Tech Stack:** HTML semantic, CSS, JavaScript ES modules, Node test runner, Service Worker, Web App Manifest.

**Spec:** `docs/superpowers/specs/2026-11-28-luna-ta-design.md`

## Global Constraints

- Limba română și moneda RON.
- Buget inițial 1.800 lei; nevoi 730 lei; țintă 300 lei; bani liberi 770 lei.
- Progres doar în localStorage, tratat defensiv.
- WCAG 2.2 AA, tastatură, reduced motion, print.
- Nicio dependență runtime și nicio colectare de PII.

## Review Focus

- Stare salvată coruptă: aplicația revine la starea inițială.
- Reîncărcare la mijlocul jocului: ziua și bugetul se păstrează.
- Dublu click pe alegere: o singură tranzacție.
- Buget sub zero: diagnosticul devine „deficitar”, fără valori imposibile.
- Imprimare pe mobil/desktop: fișa finală rămâne lizibilă.

---

### Task 1: Motorul financiar

**Files:**
- Create: `src/game-engine.js`
- Create: `tests/game-engine.test.mjs`

**Interfaces:**
- Produces: `createInitialState()`, `applyDecision(state, optionId)`, `getOutcome(state)`, `validateState(value)`.

- [ ] Scrie testele pentru aritmetica inițială, cele trei tipuri de alegere, evenimentul neprevăzut, diagnosticul final și starea coruptă.
- [ ] Rulează `node --test` și verifică eșecul din cauza modulului lipsă.
- [ ] Implementează motorul minim care trece testele.
- [ ] Rulează `node --test` și verifică toate testele.

### Task 2: Persistență și PWA

**Files:**
- Create: `src/storage.js`
- Create: `tests/storage.test.mjs`
- Create: `dist/manifest.webmanifest`
- Create: `dist/sw.js`

**Interfaces:**
- Produces: `loadProgress(storage)`, `saveProgress(storage, state)`, `clearProgress(storage)`.

- [ ] Scrie testele pentru salvare, încărcare și fallback la erori de stocare.
- [ ] Rulează testele și observă eșecul corect.
- [ ] Implementează stratul de persistență și activele PWA.
- [ ] Rulează suita completă.

### Task 3: Interfața completă

**Files:**
- Create: `dist/index.html`
- Create: `dist/styles.css`
- Create: `dist/app.js`
- Create: `DESIGN.md`
- Create: `UX-CONTRACT.md`

**Interfaces:**
- Consumes: motorul financiar și persistența.
- Produces: onboarding, joc 7 zile, feedback, rezumat, regula 1-1-1, reset accesibil și print.

- [ ] Creează un test structural pentru elementele și textele critice.
- [ ] Rulează testul și verifică eșecul.
- [ ] Implementează interfața și copiază modulele testate în pachetul static.
- [ ] Verifică tastatura, focusul, viewport mobil, reduced motion și print.

### Task 4: Verificare și publicare

**Files:**
- Create: `vercel.json`
- Create: `premium-ui.json`

- [ ] Rulează testele, auditul UI strict și verificările anti-pattern.
- [ ] Testează fluxul complet într-un browser real la desktop și mobil.
- [ ] Publică sursa în repository-ul GitHub `nmt65/mateojoc`.
- [ ] Importă repository-ul în Vercel, confirmă deployment-ul și deschide URL-ul rezultat.
