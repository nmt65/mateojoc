# LUNA TA — contract de experiență

Sursa de adevăr pentru regulile financiare este [designul de produs](docs/superpowers/specs/2026-11-28-luna-ta-design.md). Identitatea vizuală este în [DESIGN.md](DESIGN.md).

## Canonical UI Map

| Capability | Canonical owner | Source of truth | Allowed variants | Verification |
|---|---|---|---|---|
| Form | native | `src/index.html` + `src/app.js` | Formularul 1-1-1 și dialogul de resetare | `npm test` |
| Scrollbar | global | browser / `src/styles.css` | Comportament nativ, fără ascundere | audit premium |
| Toast | authored | `src/app.js` | Eroare persistentă pentru salvare; confirmări temporare | `tests/storage.test.mjs` |

## Flux

| Operație | Declanșator | Stare în lucru | Rezultat | Focus |
|---|---|---|---|---|
| Începe jocul | „Încep provocarea” | buton blocat în aceeași geometrie | Ziua 1 | titlul cardului |
| Alege | verbul opțiunii | toate opțiunile blocate | explicația efectului | titlul feedbackului |
| Continuă | „Trec la ziua…” | fără încărcare | următorul card sau rezultat | titlul ecranului |
| Salvează regula | „Salvez regula mea” | buton blocat | mesaj inline + toast | mesajul de confirmare |
| Reia de la început | „Reiau jocul” | dialog modal | ecranul de start | titlul de start |

## Stare și persistență

- Starea canonică trăiește în motorul jocului și este salvată local după fiecare decizie.
- Starea invalidă, coruptă sau din altă versiune este ignorată; aplicația pornește curat.
- Nu există sincronizare, cont, telemetrie sau coadă offline. „Salvat” înseamnă salvat doar pe dispozitivul curent.
- Un card decis nu poate fi revăzut în timpul aceleiași runde.
- Fiecare mod are exact 30 de situații. Ordinea se amestecă în loturi de câte șapte; seed-ul rundei este salvat, astfel încât reload-ul nu schimbă ordinea.
- Evenimentele condiționate sunt rezolvate din alegerile anterioare și sunt validate prin replay-ul jurnalului.

## Feedback și erori

- Efectul financiar apare inline înainte de trecerea la următoarea zi.
- Erorile formularului 1-1-1 rămân lângă câmp și primul câmp invalid primește focus.
- Eșecul localStorage nu blochează jocul; aplicația continuă fără persistență și anunță discret.
- Toasturile confirmă, dar informația importantă rămâne și în pagină.

## Navigație și titlu

Aplicația este un flux pe o singură rută. Titlul documentului este „LUNA TA — Simulator financiar”. Butonul browserului nu navighează între carduri și nu expune alegerile anterioare.

## Accesibilitate

Ținta este WCAG 2.2 AA. Toate acțiunile sunt butoane native, focusul este vizibil, schimbările sunt anunțate prin regiuni live, mișcarea redusă este respectată și nicio stare nu este comunicată doar prin culoare.

## Date și confidențialitate

Nu se colectează PII. Câmpurile 1-1-1 sunt recomandate fără nume, venituri sau detalii despre familie. Resetarea șterge doar progresul local și este confirmată într-un dialog al aplicației.


## Redesign și cronometru — 29 noiembrie 2026

Direcția B cu stil kawaii a fost aleasă explicit de utilizator. Această actualizare înlocuiește identitatea de atelier/bon din specificația inițială.

- Traseul zilelor este informativ, fără navigare către alegerile anterioare.
- Liceu: 20 secunde per decizie; opțiunea de accesibilitate înainte de start oferă 200 secunde.
- Gimnaziu: fără limită de timp.
- Termenul-limită se salvează local; reîncărcarea sau suspendarea tabului nu resetează timpul.
- La zero se blochează răspunsurile. Bugetul și ziua rămân neschimbate până la reîncercare.
- Reîncercarea acordă un interval nou pentru aceeași situație. Nu se alege automat o opțiune.
- Timerul se oprește la feedback, resetare și sumar. Avertizări vocale la 10 și 5 secunde, fără anunțarea fiecărui tick.
- Dialogul de reset nu oprește termenul-limită; la expirare focusul rămâne în dialog.
- Verificare: tests/decision-clock.test.mjs și scripts/check-browser.mjs (numărătoare reală, reload, expirare, retry, 7 zile, Gimnaziu, timp extins, 320/390/768/1440px).


## Phone-first game redesign — 29 noiembrie 2026

Cea mai recentă cerere înlocuiește direcția B pastel: joc pentru telefon, inspirat parțial de Kahoot. Întrebarea și răspunsurile sunt pe același ecran. Bugetul se deschide prin details/summary nativ; aceeași primitivă expune regulile și timpul extins înainte de start. După alegere, explicația și continuarea ocupă centrul ecranului, cu focus explicit și scroll la început. Timerul și aritmetica păstrează regulile de mai sus. Test suplimentar: scripts/check-phone.mjs — intrare, răspunsuri în viewport, detalii buget, continuare, 320px, zoom text 200%.
