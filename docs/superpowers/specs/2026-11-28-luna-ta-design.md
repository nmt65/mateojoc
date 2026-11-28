# LUNA TA - design de produs

## Inten?ie

Transformam materialul FIN-HUB ?tefan �ntr-o experien?a web completa pentru elevi de gimnaziu ?i liceu. Jocul trebuie sa faca vizibila diferen?a dintre bani disponibili, bani rezerva?i ?i nevoi, fara note, clasamente sau colectare de date personale.

## Obiective

- O runda completa �n 7 zile/carduri, cu alegeri ,cumpar acum", ,a?tept 24h" ?i ,renun?".
- Bugetul lui Andrei porne?te de la 1.800 lei, acopera 730 lei nevoi ?i protejeaza 300 lei pentru laptop.
- Fiecare alegere are efect imediat ?i explicat, iar cardul anterior nu mai poate fi revazut �n timpul rundei.
- La final: diagnostic de buget, profil al impulsivita?ii, economii ob?inute prin pauza ?i regula personala 1-1-1.
- Progresul se salveaza doar �n browser ?i aplica?ia poate func?iona offline dupa prima deschidere.

## Non-obiective

- Nu cerem nume real, cont, e-mail, venituri personale sau dovezi de cumparare.
- Nu procesam pla?i ?i nu conectam servicii bancare.
- Nu prezentam scorul drept evaluare psihologica sau dovada de impact cauzal.

## Abordari analizate

1. Aplica?ie statica PWA pe GitHub + Vercel - aleasa. Este rapida, sigura pentru minori, poate fi distribuita prin link/QR ?i func?ioneaza fara backend.
2. Aplica?ie cu autentificare ?i baza de date - respinsa pentru pilot; ar introduce date personale ?i administrare fara a �mbunata?i jocul de baza.
3. Formular liniar - respins; nu ofera senza?ia de joc, consecin?ele vizuale ?i ritmul de 7 zile.

## Experien?a

Ecranul de start explica pe scurt miza ?i arata bugetul �mpar?it �n trei ,plicuri". In joc, un singur card ocupa centrul ecranului; op?iunile sunt butoane mari, cu efectele financiare afi?ate �nainte de confirmare. Dupa alegere apare o explica?ie scurta ?i se trece la urmatoarea zi. La final, elevul completeaza ?inta, scurgerea ?i fraza-scut, apoi poate tipari/salva fi?a.

## Identitate vizuala

Interfa?a porne?te din obiectele reale ale jocului: plicuri, bonuri, carduri ?i ?tampile. Paleta folose?te indigo-cerneala, galben de eviden?iator, coral pentru risc, menta pentru rezerva ?i alb de h�rtie. Semnatura vizuala este ,bonul viu": bugetul curent se comporta ca un bon care se actualizeaza dupa fiecare decizie. Tonul este prietenos, dar nu infantil.

## Constr�ngeri

- Rom�na, lei, mobil-first, WCAG 2.2 AA.
- Fara dependen?e runtime ?i fara resurse externe necesare dupa prima �ncarcare.
- Starea locala invalida sau veche este ignorata �n siguran?a.
- Reducerea mi?carii ?i imprimarea fi?ei finale sunt suportate.

## Decizii lasate implementarii

Ordinea exacta a cardurilor, microcopy-ul explica?iilor ?i pragurile diagnosticului pot fi ajustate at�ta timp c�t pastreaza aritmetica exemplului ?i nu transforma rezultatul �ntr-o nota.

