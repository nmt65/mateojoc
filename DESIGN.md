---
version: alpha
colors:
  ink: "#1B1A35"
  paper: "#FFFDF7"
  canvas: "#F2F0FF"
  primary: "#5145CD"
  primaryDark: "#372D9B"
  highlight: "#FFD84D"
  coral: "#F06465"
  mint: "#71D5B5"
  sky: "#69B9E8"
  line: "#D9D5F2"
typography:
  display:
    fontFamily: "Arial Rounded MT Bold, Trebuchet MS, system-ui, sans-serif"
    lineHeight: "1.05"
  body:
    fontFamily: "Aptos, Segoe UI, system-ui, sans-serif"
    lineHeight: "1.55"
  data:
    fontFamily: "Cascadia Mono, Consolas, monospace"
    lineHeight: "1.25"
rounded:
  control: "0.875rem"
  card: "1.5rem"
  ticket: "0.375rem"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.25rem"
components:
  button:
    radius: "control"
    minHeight: "3rem"
  card:
    radius: "card"
    borderColor: "line"
  receipt:
    radius: "ticket"
    font: "data"
---

## Overview

LUNA TA arata ca o trusa de atelier financiar pentru elevi: plicuri, carduri, bonuri ?i ?tampile, nu ca o aplica?ie bancara ?i nici ca o prezentare infantila. Registrul este de produs, iar semnatura memorabila este bonul viu al bugetului, care se actualizeaza dupa fiecare alegere.

Anti-referin?e: dashboard corporativ albastru, mascote kawaii fara rol, gamificare cu puncte/leaderboard, suprafe?e translucide ?i gradient ornamental.

## Colors

`ink` ?i `paper` formeaza baza lizibila. `primary` este ac?iunea sigura, `highlight` marcheaza informa?ia de �nva?are, `coral` semnaleaza presiune/risc, iar `mint` este rezerva/protec?ie. Culorile sunt �nso?ite de text, icon ?i forma; nu poarta singure sensul.

## Typography

Titlurile folosesc o voce rotunjita, directa, asemanatoare materialelor de clasa. Corpul ram�ne sobru ?i u?or de citit. Sumele ?i registrul folosesc monospa?iat pentru a pastra senza?ia de bon ?i alinierea cifrelor.

## Layout

Pe mobil, o singura coloana ?i un singur card de decizie. Pe desktop, cardul ?i bonul bugetului formeaza doua coloane asimetrice. Spa?ierea are ritm de 6/12/16/24/36 px, iar ac?iunile principale ram�n la �ndem�na degetului fara a fixa pagina pe �nal?imea viewportului.

## Elevation & Depth

Suprafe?ele statice sunt plate, cu contur gros de cerneala. Umbra scurta ?i dura este rezervata cardului activ ?i butonului principal, ca obiecte care pot fi ,ridicate" de pe masa.

## Shapes

Cardurile au col?uri mari, controalele col?uri medii, iar bonul are margini zim?ate prin masca vizuala. Cercurile sunt folosite doar pentru numarul zilei ?i stari scurte.

## Components

Butoanele au minimum 48 px, stari hover/focus/active/disabled ?i verb specific. Dialogul de reset folose?te elementul semantic `dialog`, cu focus ini?ial pe anulare. C�mpurile regulii 1-1-1 au etichete persistente, ajutor ?i erori asociate.

## Do's and Don'ts

- Folose?te metaforele fizice numai c�nd explica bugetul sau decizia.
- Pastreaza un singur moment animat: intrarea cardului zilei.
- Nu transforma rezultatul �ntr-o nota despre caracterul elevului.
- Nu cere date reale ?i nu afi?a clasamente.

