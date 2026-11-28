# LUNA TA - redesign original și cronometru pentru Liceu

> Actualizare după feedbackul utilizatorului: a fost aleasă structura B cu stil general kawaii. Specificația vizuală implementată este în DESIGN.md. Propunerea de mai jos pentru consola bleumarin și alegerea automată la expirare este înlocuită: timerul blochează opțiunile și permite reîncercarea aceleiași zile, fără schimbarea bugetului. Există timp extins de 200 secunde; durata standard rămâne 20 secunde. Termenul-limită persistă la reload.

## Intenție

Aplicația trebuie să aibă o identitate vizuală proprie, recognoscibilă și matură, fără metafora existentă de atelier, bon fiscal, hârtie sau ștampilă. Modul Liceu trebuie să simuleze presiunea reală a unei decizii printr-un cronometru funcțional, nu printr-un element decorativ.

## Comportament

- Fiecare decizie din modul Liceu pornește cu 20 de secunde.
- Cronometrul folosește timpul real rămas până la un termen-limită, astfel încât încetinirea tabului nu prelungește artificial decizia.
- La zero, opțiunile se blochează și se aplică varianta de protecție a bugetului definită explicit pentru situația curentă.
- Feedbackul spune clar că timpul a expirat și ce variantă a fost aplicată.
- Modul Gimnaziu rămâne fără cronometru.
- Cronometrul se oprește imediat după alegere, resetare, schimbarea ecranului sau afișarea feedbackului.
- La revenirea pe un progres care așteaptă feedback, cronometrul nu repornește.

## Direcție vizuală

Interfața devine o „consolă de decizie” inspirată de orarul și semnalistica unui liceu contemporan: panouri clare, axe verticale, cifre mari și un cadran circular pentru timp. Paleta folosește bleumarin închis, alb rece, gri-albăstrui și portocaliul `#E86D2A`. Semnătura vizuală este linia portocalie de decizie care leagă progresul, cronometrul și opțiunile.

Anti-referințe: bonuri, margini zimțate, carduri rotite, umbre dure de tip sticker, mov dominant, mascote, aspect bancar sau copierea unui produs existent.

## Accesibilitate și constrângeri

- Română, mobil-first, WCAG 2.2 AA și ținte tactile de minimum 44 px.
- Timpul este afișat în text și anunțat discret la pragurile importante; nu este comunicat doar prin culoare.
- Mișcarea redusă dezactivează animațiile decorative, fără a opri cronometrul.
- Aplicația rămâne PWA statică, fără dependențe runtime și fără resurse externe obligatorii.
- Starea financiară și aritmetica scenariilor rămân neschimbate.

## Abordări analizate

1. Consolă de decizie cu timer circular - aleasă pentru că diferențiază radical produsul și face presiunea timpului parte din experiență.
2. Chat de mesagerie cu răspunsuri rapide - respins deoarece ar semăna prea mult cu alte jocuri narative și ar limita afișarea bugetului.
3. Hartă de traseu zilnic - respinsă deoarece pune accentul pe navigare, nu pe decizia financiară.
