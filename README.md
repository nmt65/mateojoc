# LUNA TA

Simulator financiar educa?ional pentru elevi de gimnaziu ?i liceu: 7 zile de alegeri, un buget de 1.800 lei ?i o regula 1-1-1 pe care elevul o poate folosi �n via?a reala.

## Func?ii

- doua trasee: `Gimnaziu` (300 lei, limbaj simplificat) ?i `Liceu` (1.800 lei, alegeri mai complexe);
- 7 carduri cu situa?ii ?i consecin?e financiare;
- buget live �mpar?it �n nevoi, ?inta, dorin?e ?i bani proteja?i;
- rezultat final: echilibrat, tensionat sau deficitar;
- profil descriptiv al impulsivita?ii, fara note sau clasament;
- Regula 1-1-1 ?i fi?a imprimabila;
- progres salvat numai pe dispozitiv;
- PWA instalabil ?i func?ionare offline dupa prima �ncarcare;
- interfa?a responsive ?i accesibila.

## Dezvoltare

```bash
npm test
npm run build
```

Pentru preview local, serve?te directorul `dist/` printr-un server HTTP static.

## Deploy

Repository-ul con?ine `vercel.json`. In Vercel, importa repository-ul ?i pastreaza setarile detectate:

- Build command: `npm run build`
- Output directory: `dist`

Aplica?ia nu necesita variabile de mediu, baza de date sau servicii externe.

## Confiden?ialitate

Nu se colecteaza nume, e-mailuri, venituri sau alte date personale. Progresul ram�ne �n `localStorage` pe dispozitivul utilizatorului.

