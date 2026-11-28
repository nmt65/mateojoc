# LUNA TA — design de produs

## Intenție

Transformăm materialul FIN-HUB Ștefan într-o experiență web completă pentru elevi de gimnaziu și liceu. Jocul trebuie să facă vizibilă diferența dintre bani disponibili, bani rezervați și nevoi, fără note, clasamente sau colectare de date personale.

## Obiective

- O rundă completă în 7 zile/carduri, cu alegeri „cumpăr acum”, „aștept 24h” și „renunț”.
- Bugetul lui Andrei pornește de la 1.800 lei, acoperă 730 lei nevoi și protejează 300 lei pentru laptop.
- Fiecare alegere are efect imediat și explicat, iar cardul anterior nu mai poate fi revăzut în timpul rundei.
- La final: diagnostic de buget, profil al impulsivității, economii obținute prin pauză și regula personală 1-1-1.
- Progresul se salvează doar în browser și aplicația poate funcționa offline după prima deschidere.

## Non-obiective

- Nu cerem nume real, cont, e-mail, venituri personale sau dovezi de cumpărare.
- Nu procesăm plăți și nu conectăm servicii bancare.
- Nu prezentăm scorul drept evaluare psihologică sau dovadă de impact cauzal.

## Abordări analizate

1. Aplicație statică PWA pe GitHub + Vercel — aleasă. Este rapidă, sigură pentru minori, poate fi distribuită prin link/QR și funcționează fără backend.
2. Aplicație cu autentificare și bază de date — respinsă pentru pilot; ar introduce date personale și administrare fără a îmbunătăți jocul de bază.
3. Formular liniar — respins; nu oferă senzația de joc, consecințele vizuale și ritmul de 7 zile.

## Experiență

Ecranul de start explică pe scurt miza și arată bugetul împărțit în trei „plicuri”. În joc, un singur card ocupă centrul ecranului; opțiunile sunt butoane mari, cu efectele financiare afișate înainte de confirmare. După alegere apare o explicație scurtă și se trece la următoarea zi. La final, elevul completează ținta, scurgerea și fraza-scut, apoi poate tipări/salva fișa.

## Identitate vizuală

Interfața pornește din obiectele reale ale jocului: plicuri, bonuri, carduri și ștampile. Paleta folosește indigo-cerneală, galben de evidențiator, coral pentru risc, mentă pentru rezervă și alb de hârtie. Semnătura vizuală este „bonul viu”: bugetul curent se comportă ca un bon care se actualizează după fiecare decizie. Tonul este prietenos, dar nu infantil.

## Constrângeri

- Română, lei, mobil-first, WCAG 2.2 AA.
- Fără dependențe runtime și fără resurse externe necesare după prima încărcare.
- Starea locală invalidă sau veche este ignorată în siguranță.
- Reducerea mișcării și imprimarea fișei finale sunt suportate.

## Decizii lăsate implementării

Ordinea exactă a cardurilor, microcopy-ul explicațiilor și pragurile diagnosticului pot fi ajustate atâta timp cât păstrează aritmetica exemplului și nu transformă rezultatul într-o notă.
