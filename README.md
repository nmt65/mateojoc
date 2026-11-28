# LUNA TA

Simulator financiar educațional pentru elevi de gimnaziu și liceu: 30 de zile de alegeri, un buget de 1.800 lei și o regulă 1-1-1 pe care elevul o poate folosi în viața reală.

## Funcții

- două trasee: `Gimnaziu` (300 lei, limbaj simplificat) și `Liceu` (1.800 lei, alegeri mai complexe);
- 30 de situații în fiecare traseu, cu ordine amestecată și salvată pentru fiecare rundă;
- consecințe care revin mai târziu: abonamente, costuri de grabă, prevenție și evenimente condiționate;
- buget live împărțit în nevoi, țintă, dorințe și bani protejați;
- rezultat final: echilibrat, tensionat sau deficitar;
- comparație la final cu o alegere alternativă și recalcularea lunii;
- profil descriptiv al impulsivității, fără note sau clasament;
- Regula 1-1-1 și fișă imprimabilă;
- progres salvat numai pe dispozitiv;
- PWA instalabil și funcționare offline după prima încărcare;
- interfață responsive și accesibilă.

## Dezvoltare

```bash
npm run dev
npm test
npm run build
```

`npm run dev` construiește aplicația și pornește preview-ul la http://127.0.0.1:4173/. După schimbări în surse, rulează `npm run build` și reîncarcă pagina. Fișierele CSS/JS au adrese versionate pentru a evita amestecarea versiunilor în cache; progresul rămâne salvat.

Pentru preview local, servește directorul `dist/` printr-un server HTTP static.

## Deploy

Repository-ul conține `vercel.json`. În Vercel, importă repository-ul și păstrează setările detectate:

- Build command: `npm run build`
- Output directory: `dist`

Aplicația nu necesită variabile de mediu, bază de date sau servicii externe.

## Confidențialitate

Nu se colectează nume, e-mailuri, venituri sau alte date personale. Progresul rămâne în `localStorage` pe dispozitivul utilizatorului.
