# LUNA TA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicarea unei aplica?ii web educa?ionale complete, mobile-first, care simuleaza 7 zile de decizii financiare ?i produce o fi?a finala 1-1-1.

**Architecture:** Aplica?ie statica modulara: un motor pur de joc, un strat sigur de persisten?a locala ?i o interfa?a cu rutare prin stari. Sursa este publicata pe GitHub, iar PWA-ul este distribuit prin Vercel; nu exista backend sau date personale.

**Tech Stack:** HTML semantic, CSS, JavaScript ES modules, Node test runner, Service Worker, Web App Manifest.

**Spec:** `docs/superpowers/specs/2026-11-28-luna-ta-design.md`

## Global Constraints

- Limba rom�na ?i moneda RON.
- Buget ini?ial 1.800 lei; nevoi 730 lei; ?inta 300 lei; bani liberi 770 lei.
- Progres doar �n localStorage, tratat defensiv.
- WCAG 2.2 AA, tastatura, reduced motion, print.
- Nicio dependen?a runtime ?i nicio colectare de PII.

## Review Focus

- Stare salvata corupta: aplica?ia revine la starea ini?iala.
- Re�ncarcare la mijlocul jocului: ziua ?i bugetul se pastreaza.
- Dublu click pe alegere: o singura tranzac?ie.
- Buget sub zero: diagnosticul devine ,deficitar", fara valori imposibile.
- Imprimare pe mobil/desktop: fi?a finala ram�ne lizibila.

---

### Task 1: Motorul financiar

**Files:**
- Create: `src/game-engine.js`
- Create: `tests/game-engine.test.mjs`

**Interfaces:**
- Produces: `createInitialState()`, `applyDecision(state, optionId)`, `getOutcome(state)`, `validateState(value)`.

- [ ] Scrie testele pentru aritmetica ini?iala, cele trei tipuri de alegere, evenimentul neprevazut, diagnosticul final ?i starea corupta.
- [ ] Ruleaza `node --test` ?i verifica e?ecul din cauza modulului lipsa.
- [ ] Implementeaza motorul minim care trece testele.
- [ ] Ruleaza `node --test` ?i verifica toate testele.

### Task 2: Persisten?a ?i PWA

**Files:**
- Create: `src/storage.js`
- Create: `tests/storage.test.mjs`
- Create: `dist/manifest.webmanifest`
- Create: `dist/sw.js`

**Interfaces:**
- Produces: `loadProgress(storage)`, `saveProgress(storage, state)`, `clearProgress(storage)`.

- [ ] Scrie testele pentru salvare, �ncarcare ?i fallback la erori de stocare.
- [ ] Ruleaza testele ?i observa e?ecul corect.
- [ ] Implementeaza stratul de persisten?a ?i activele PWA.
- [ ] Ruleaza suita completa.

### Task 3: Interfa?a completa

**Files:**
- Create: `dist/index.html`
- Create: `dist/styles.css`
- Create: `dist/app.js`
- Create: `DESIGN.md`
- Create: `UX-CONTRACT.md`

**Interfaces:**
- Consumes: motorul financiar ?i persisten?a.
- Produces: onboarding, joc 7 zile, feedback, rezumat, regula 1-1-1, reset accesibil ?i print.

- [ ] Creeaza un test structural pentru elementele ?i textele critice.
- [ ] Ruleaza testul ?i verifica e?ecul.
- [ ] Implementeaza interfa?a ?i copiaza modulele testate �n pachetul static.
- [ ] Verifica tastatura, focusul, viewport mobil, reduced motion ?i print.

### Task 4: Verificare ?i publicare

**Files:**
- Create: `vercel.json`
- Create: `premium-ui.json`

- [ ] Ruleaza testele, auditul UI strict ?i verificarile anti-pattern.
- [ ] Testeaza fluxul complet �ntr-un browser real la desktop ?i mobil.
- [ ] Publica sursa �n repository-ul GitHub `nmt65/mateojoc`.
- [ ] Importa repository-ul �n Vercel, confirma deployment-ul ?i deschide URL-ul rezultat.

