# LUNA TA - contract de experien?a

Sursa de adevar pentru regulile financiare este [designul de produs](docs/superpowers/specs/2026-11-28-luna-ta-design.md). Identitatea vizuala este �n [DESIGN.md](DESIGN.md).

## Canonical UI Map

| Capability | Canonical owner | Source of truth | Allowed variants | Verification |
|---|---|---|---|---|
| Form | native | `src/index.html` + `src/app.js` | Formularul 1-1-1 ?i dialogul de resetare | `npm test` |
| Scrollbar | global | browser / `src/styles.css` | Comportament nativ, fara ascundere | audit premium |
| Toast | authored | `src/app.js` | Eroare persistenta pentru salvare; confirmari temporare | `tests/storage.test.mjs` |

## Flux

| Opera?ie | Declan?ator | Stare �n lucru | Rezultat | Focus |
|---|---|---|---|---|
| Incepe jocul | ,Incep provocarea" | buton blocat �n aceea?i geometrie | Ziua 1 | titlul cardului |
| Alege | verbul op?iunii | toate op?iunile blocate | explica?ia efectului | titlul feedbackului |
| Continua | ,Trec la ziua." | fara �ncarcare | urmatorul card sau rezultat | titlul ecranului |
| Salveaza regula | ,Salvez regula mea" | buton blocat | mesaj inline + toast | mesajul de confirmare |
| Reia de la �nceput | ,Reiau jocul" | dialog modal | ecranul de start | titlul de start |

## Stare ?i persisten?a

- Starea canonica traie?te �n motorul jocului ?i este salvata local dupa fiecare decizie.
- Starea invalida, corupta sau din alta versiune este ignorata; aplica?ia porne?te curat.
- Nu exista sincronizare, cont, telemetrie sau coada offline. ,Salvat" �nseamna salvat doar pe dispozitivul curent.
- Un card decis nu poate fi revazut �n timpul aceleia?i runde.

## Feedback ?i erori

- Efectul financiar apare inline �nainte de trecerea la urmatoarea zi.
- Erorile formularului 1-1-1 ram�n l�nga c�mp ?i primul c�mp invalid prime?te focus.
- E?ecul localStorage nu blocheaza jocul; aplica?ia continua fara persisten?a ?i anun?a discret.
- Toasturile confirma, dar informa?ia importanta ram�ne ?i �n pagina.

## Naviga?ie ?i titlu

Aplica?ia este un flux pe o singura ruta. Titlul documentului este ,LUNA TA - Simulator financiar". Butonul browserului nu navigheaza �ntre carduri ?i nu expune alegerile anterioare.

## Accesibilitate

?inta este WCAG 2.2 AA. Toate ac?iunile sunt butoane native, focusul este vizibil, schimbarile sunt anun?ate prin regiuni live, mi?carea redusa este respectata ?i nicio stare nu este comunicata doar prin culoare.

## Date ?i confiden?ialitate

Nu se colecteaza PII. C�mpurile 1-1-1 sunt recomandate fara nume, venituri sau detalii despre familie. Resetarea ?terge doar progresul local ?i este confirmata �ntr-un dialog al aplica?iei.

