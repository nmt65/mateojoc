# Redesign și cronometru Liceu - Implementation Plan

> Implementare actualizată și finalizată după alegerea B + kawaii. Designul curent este în DESIGN.md; contractul timerului este în src/decision-clock.js. La expirare: blocare și reîncercare, fără alegere automată. Validare: 23 teste Node, build, verificare statică, audit UI strict fără constatări și scenariu Chromium complet la 320/390/768/1440 px. Script reproductibil: scripts/check-browser.mjs (primește opțional calea pachetului Playwright și a executabilului Chromium). Lintul extern designmd nu a fost rulat; utilitarul nu este instalat. Nu s-a publicat această versiune.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refacerea completă a identității vizuale și introducerea unui cronometru real de 20 de secunde pentru fiecare decizie din modul Liceu.

**Architecture:** Contractul timerului este definit în motorul jocului, iar controlul timpului real și randarea rămân în `app.js`. HTML-ul păstrează ID-urile canonice folosite de aplicație, dar schimbă structura vizuală; CSS-ul este înlocuit cu noul sistem de tokenuri documentat în `DESIGN.md`.

**Tech Stack:** HTML semantic, CSS, JavaScript ES modules, Node test runner.

**Spec:** `docs/superpowers/specs/2026-11-29-redesign-si-cronometru-liceu.md`

## Global Constraints

- 20 secunde pentru fiecare decizie Liceu; niciun timer pentru Gimnaziu.
- La expirare se aplică opțiunea de protecție declarată pentru card.
- Fără dependențe runtime și fără schimbarea aritmeticii financiare.
- Română, mobil-first, WCAG 2.2 AA, reduced motion.

## Review Focus

- Expirarea și clickul în aceeași fracțiune de secundă nu pot înregistra două decizii.
- Timerul este oprit la feedback, resetare și sumar.
- Progresul restaurat cu feedback în așteptare nu pornește un timer nou.
- Modul Gimnaziu nu afișează și nu rulează timerul.
- Layoutul rămâne utilizabil la 320 px și cu texte lungi.

---

### Task 1: Contractul deciziilor cronometrate

**Files:**
- Modify: `tests/game-engine.test.mjs`
- Modify: `src/game-engine.js`

**Interfaces:**
- Produces: `getDecisionTimer(mode, day)` → `{ durationSeconds, timeoutOptionId } | null`

- [ ] Scrie testele pentru durata Liceu, lipsa timerului Gimnaziu și opțiunea validă de expirare.
- [ ] Rulează testele și confirmă eșecul înainte de implementare.
- [ ] Adaugă contractul timerului și identificatorii de fallback în datele zilelor.
- [ ] Rulează testele și confirmă succesul.

### Task 2: Timer real în interfață

**Files:**
- Modify: `src/index.html`
- Modify: `src/app.js`
- Modify: `scripts/check-static.mjs`

**Interfaces:**
- Consumes: `getDecisionTimer(mode, day)`

- [ ] Extinde verificarea statică pentru regiunea timerului și confirmă eșecul.
- [ ] Adaugă markup semantic pentru timer și explicația expirării.
- [ ] Implementează termenul-limită real, actualizarea cadranului, pragurile live și alegerea automată sigură.
- [ ] Rulează verificarea statică și testele.

### Task 3: Sistem vizual original

**Files:**
- Modify: `DESIGN.md`
- Modify: `UX-CONTRACT.md`
- Modify: `src/styles.css`
- Modify: `src/index.html`

**Interfaces:**
- Păstrează ID-urile consumate de `app.js` și proprietățile de accesibilitate.

- [ ] Înlocuiește documentația vechii metafore cu noua consolă de decizie.
- [ ] Înlocuiește tokenurile și stilurile globale în aceeași schimbare.
- [ ] Elimină din markup bonul, ștampila și imaginea erou; adaugă panoul de traseu.
- [ ] Verifică responsive, focus, reduced motion, print și contrast.

### Task 4: Verificare finală

**Files:**
- Modify if needed: files above

- [ ] Rulează `npm run check`.
- [ ] Rulează auditul UI strict și lintul `DESIGN.md`.
- [ ] Inspectează aplicația în browser pe desktop și mobil, inclusiv expirarea reală.
- [ ] Caută anti-patternurile și corectează constatările blocante.
