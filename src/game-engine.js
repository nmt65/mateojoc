export const GAME_VERSION = 3;

export const MODE_CONFIGS = {
  gimnaziu: { label: 'Gimnaziu', total: 300, needsPaid: 120, goal: 80, free: 100, tightThreshold: 20 },
  liceu: { label: 'Liceu', total: 1800, needsPaid: 730, goal: 300, free: 770, tightThreshold: 150 },
};

const LICEU_CORE_DAYS = [
  {
    id: 'friends',
    day: 1,
    kicker: 'Presiunea grupului',
    title: 'Ieșire cu prietenii',
    story: 'Toată gașca iese după ore. Varianta propusă costă 120 lei și răspunsul trebuie dat repede.',
    emoji: '🍕',
    options: [
      { id: 'friends-buy', label: 'Merg pe varianta de 120 lei', short: 'Cumpăr acum', cost: 120, category: 'want', impulse: 1, message: 'Ai ales repede ca să nu ratezi ieșirea. Planul încă încape, dar banii liberi scad.' },
      { id: 'friends-wait', label: 'Propun o variantă de 60 lei', short: 'Compar', cost: 60, category: 'want', protected: 60, message: 'Ai rămas cu grupul și ai protejat 60 lei printr-o alternativă.' },
      { id: 'friends-skip', label: 'Renunț de data aceasta', short: 'Renunț', cost: 0, category: 'none', protected: 120, message: 'Ai protejat toată suma, dar ai ales să nu participi la ieșire.' },
    ],
  },
  {
    id: 'headphones',
    day: 2,
    kicker: 'Oferta care expiră',
    title: 'Căști la reducere',
    story: 'Căștile vechi încă funcționează. Cele noi sunt reduse de la 300 la 220 lei doar azi.',
    emoji: '🎧',
    options: [
      { id: 'headphones-buy', label: 'Le iau acum cu 220 lei', short: 'Cumpăr acum', cost: 220, category: 'want', impulse: 1, message: 'Reducerea pare economie, dar 220 lei au ieșit din plan.' },
      { id: 'headphones-wait', label: 'Aștept 24h și compar', short: 'Amân 24h', cost: 0, category: 'none', protected: 220, message: 'După comparație, căștile actuale sunt suficiente. Ai păstrat 220 lei.' },
      { id: 'headphones-skip', label: 'Închid oferta', short: 'Renunț', cost: 0, category: 'none', protected: 220, message: 'Ai separat prețul redus de nevoia reală și ai protejat suma.' },
    ],
  },
  {
    id: 'subscription',
    day: 3,
    kicker: 'Plată recurentă',
    title: 'Abonament uitat',
    story: 'Un serviciu pe care nu l-ai mai folosit urmează să ia automat 40 lei mâine.',
    emoji: '🔁',
    options: [
      { id: 'subscription-keep', label: 'Îl păstrez fără să verific', short: 'Plătesc', cost: 40, category: 'want', impulse: 1, setFlags: { streaming: 'active' }, message: 'O sumă mică și repetată poate deveni o scurgere importantă. Va reveni în această lună.' },
      { id: 'subscription-check', label: 'Verific utilizarea și îl anulez', short: 'Verific', cost: 0, category: 'none', protected: 40, setFlags: { streaming: 'cancelled' }, message: 'Ai oprit plata înainte de scadență și ai protejat 40 lei.' },
      { id: 'subscription-pause', label: 'Îl pun pe pauză', short: 'Pun pe pauză', cost: 0, category: 'none', protected: 40, setFlags: { streaming: 'paused' }, message: 'Ai câștigat timp fără să pierzi accesul definitiv.' },
    ],
  },
  {
    id: 'snack',
    day: 4,
    kicker: 'Suma mică',
    title: 'Pizza și suc',
    story: 'După școală apare combinația preferată la 55 lei. Ai mâncare acasă, dar oferta e tentantă.',
    emoji: '🥤',
    options: [
      { id: 'snack-buy', label: 'Iau meniul de 55 lei', short: 'Cumpăr acum', cost: 55, category: 'want', impulse: 1, message: 'O alegere mică nu rupe bugetul, dar repetarea ei poate conta.' },
      { id: 'snack-small', label: 'Aleg doar o gustare de 20 lei', short: 'Aleg mai ieftin', cost: 20, category: 'want', protected: 35, message: 'Ai păstrat momentul plăcut și ai redus costul cu 35 lei.' },
      { id: 'snack-skip', label: 'Mănânc acasă', short: 'Renunț', cost: 0, category: 'none', protected: 55, message: 'Ai observat diferența dintre poftă și nevoie.' },
    ],
  },
  {
    id: 'game',
    day: 5,
    kicker: 'Doar azi',
    title: 'Pachet în joc',
    story: 'Un skin și câteva bonusuri costă 115 lei. Oferta are cronometru și nu schimbă cum funcționează jocul.',
    emoji: '🎮',
    options: [
      { id: 'game-buy', label: 'Cumpăr pachetul și activez pass-ul', short: 'Cumpăr acum', cost: 115, category: 'want', impulse: 1, setFlags: { gamePass: 'active' }, message: 'Cronometrul a grăbit alegerea, iar pass-ul poate reveni la reînnoire.' },
      { id: 'game-wait', label: 'Închid jocul pentru 24h', short: 'Amân 24h', cost: 0, category: 'none', protected: 115, setFlags: { gamePass: 'none' }, message: 'Pauza a scos presiunea din decizie. Suma rămâne în plan.' },
      { id: 'game-skip', label: 'Păstrez versiunea gratuită', short: 'Renunț', cost: 0, category: 'none', protected: 115, setFlags: { gamePass: 'none' }, message: 'Ai ales utilitatea, nu urgența afișată.' },
    ],
  },
  {
    id: 'delivery',
    day: 6,
    kicker: 'Confort contra cost',
    title: 'Livrare rapidă',
    story: 'Un obiect pentru școală costă 45 lei. Livrarea azi mai adaugă 35 lei; livrarea normală este gratuită.',
    emoji: '📦',
    options: [
      { id: 'delivery-fast', label: 'Plătesc 80 lei să vină azi', short: 'Livrare rapidă', cost: 80, category: 'need', impulse: 1, setFlags: { delivery: 'fast' }, message: 'Ai acoperit o nevoie, dar graba a adăugat 35 lei.' },
      { id: 'delivery-normal', label: 'Plătesc 45 lei și aștept', short: 'Livrare normală', cost: 45, category: 'need', protected: 35, setFlags: { delivery: 'normal' }, message: 'Ai acoperit nevoia și ai separat costul produsului de costul grabei.' },
      { id: 'delivery-borrow', label: 'Împrumut obiectul pentru o zi', short: 'Câștig timp', cost: 45, category: 'need', protected: 35, setFlags: { delivery: 'planned' }, message: 'Ai găsit timp pentru varianta fără taxă de urgență.' },
    ],
  },
  {
    id: 'surprise',
    day: 7,
    kicker: 'Neprevăzut esențial',
    title: 'Obiect necesar de înlocuit',
    story: 'Un obiect de care ai nevoie zilnic s-a stricat. Înlocuirea costă 150 lei și nu poate fi amânată.',
    emoji: '🛠️',
    options: [
      { id: 'surprise-pay', label: 'Plătesc 150 lei din banii liberi', short: 'Acopăr nevoia', cost: 150, category: 'need', message: 'Ai acoperit neprevăzutul și ai păstrat ținta intactă.' },
      { id: 'surprise-reserve', label: 'Folosesc 150 lei din țintă', short: 'Folosesc rezerva', cost: 150, category: 'goal', message: 'Ai acoperit nevoia, dar ținta pentru laptop scade. Notează de ce.' },
    ],
  },
];

const GIMNAZIU_CORE_DAYS = [
  {
    id: 'gym-snack', day: 1, kicker: 'Poftă sau nevoie?', title: 'Gustarea de după ore',
    story: 'Ai mâncare acasă, dar prietenii iau o gustare de 15 lei.', emoji: '🍪',
    options: [
      { id: 'gym-snack-buy', label: 'Iau și eu gustarea', short: 'Cumpăr', cost: 15, category: 'want', impulse: 1, message: 'Ai cheltuit 15 lei pentru o poftă de moment.' },
      { id: 'gym-snack-small', label: 'Aleg ceva de 7 lei', short: 'Aleg mai puțin', cost: 7, category: 'want', protected: 8, message: 'Te-ai bucurat de moment și ai păstrat 8 lei.' },
      { id: 'gym-snack-home', label: 'Mănânc acasă', short: 'Păstrez banii', cost: 0, category: 'none', protected: 15, message: 'Ai observat că pofta poate aștepta.' },
    ],
  },
  {
    id: 'gym-game', day: 2, kicker: 'Cronometrul te grăbește', title: 'Bonus în joc',
    story: 'Un bonus colorat costă 25 de lei și oferta dispare în 10 minute.', emoji: '🎮',
    options: [
      { id: 'gym-game-buy', label: 'Îl cumpăr acum', short: 'Cumpăr', cost: 25, category: 'want', impulse: 1, message: 'Cronometrul a decis mai repede decât tine.' },
      { id: 'gym-game-wait', label: 'Închid jocul până mâine', short: 'Aștept', cost: 0, category: 'none', protected: 25, message: 'Pauza te-a ajutat să alegi fără grabă.' },
      { id: 'gym-game-skip', label: 'Rămân la varianta gratuită', short: 'Renunț', cost: 0, category: 'none', protected: 25, message: 'Jocul funcționează și fără acel bonus.' },
    ],
  },
  {
    id: 'gym-school', day: 3, kicker: 'Ce îți trebuie cu adevărat', title: 'Rechizite pentru școală',
    story: 'Ai nevoie de un caiet. Unul simplu costă 10 lei, iar cel cu personajul preferat costă 20.', emoji: '📒',
    options: [
      { id: 'gym-school-fancy', label: 'Aleg caietul de 20 de lei', short: 'Aleg modelul', cost: 20, category: 'need', impulse: 1, message: 'Ai rezolvat nevoia, dar modelul a dublat prețul.' },
      { id: 'gym-school-simple', label: 'Aleg caietul de 10 lei', short: 'Aleg simplu', cost: 10, category: 'need', protected: 10, message: 'Ai luat ce îți trebuie și ai păstrat 10 lei.' },
      { id: 'gym-school-check', label: 'Verific întâi dacă mai am unul', short: 'Verific', cost: 0, category: 'none', protected: 20, message: 'Ai verificat înainte să cumperi. Poate nu era nevoie azi.' },
    ],
  },
  {
    id: 'gym-friends', day: 4, kicker: 'Alegi împreună', title: 'Ieșirea cu prietenii',
    story: 'Planul grupului costă 30 de lei. Poți propune și o variantă de 12 lei.', emoji: '🧃',
    options: [
      { id: 'gym-friends-buy', label: 'Merg pe planul de 30 de lei', short: 'Accept', cost: 30, category: 'want', impulse: 1, message: 'Ai urmat grupul fără să compari variantele.' },
      { id: 'gym-friends-cheap', label: 'Propun varianta de 12 lei', short: 'Propun altceva', cost: 12, category: 'want', protected: 18, message: 'Ai rămas cu prietenii și ai protejat 18 lei.' },
      { id: 'gym-friends-skip', label: 'Aleg o activitate gratuită', short: 'Aleg gratuit', cost: 0, category: 'none', protected: 30, message: 'Distracția nu trebuie să coste de fiecare dată.' },
    ],
  },
  {
    id: 'gym-cards', day: 5, kicker: 'Puțin, dar repetat', title: 'Pachet de colecție',
    story: 'Un pachet costă 20 de lei. Ai cumpărat unul și săptămâna trecută.', emoji: '🃏',
    options: [
      { id: 'gym-cards-buy', label: 'Mai iau un pachet', short: 'Cumpăr', cost: 20, category: 'want', impulse: 1, message: 'O sumă mică devine mare când se repetă.' },
      { id: 'gym-cards-swap', label: 'Fac schimb cu un prieten', short: 'Fac schimb', cost: 0, category: 'none', protected: 20, message: 'Ai găsit o variantă fără cheltuială.' },
      { id: 'gym-cards-wait', label: 'Aștept până săptămâna viitoare', short: 'Aștept', cost: 0, category: 'none', protected: 20, message: 'Ai pus o pauză între dorință și cumpărare.' },
    ],
  },
  {
    id: 'gym-trip', day: 6, kicker: 'Graba costă', title: 'Drumul la activitate',
    story: 'Ai plecat târziu. Drumul rapid costă 25 de lei, iar autobuzul costă 5 lei.', emoji: '🚌',
    options: [
      { id: 'gym-trip-fast', label: 'Aleg drumul rapid', short: 'Plătesc graba', cost: 25, category: 'need', impulse: 1, message: 'Ai ajuns repede, dar graba a costat 20 de lei în plus.' },
      { id: 'gym-trip-bus', label: 'Iau autobuzul de 5 lei', short: 'Aleg autobuzul', cost: 5, category: 'need', protected: 20, message: 'Ai ajuns și ai protejat 20 de lei.' },
      { id: 'gym-trip-plan', label: 'Anunț și plec mai devreme', short: 'Fac un plan', cost: 5, category: 'need', protected: 20, message: 'Un plan simplu te ajută data viitoare.' },
    ],
  },
  {
    id: 'gym-surprise', day: 7, kicker: 'Un lucru important', title: 'Obiectul stricat',
    story: 'Un obiect folosit la școală s-a stricat. Înlocuirea costă 30 de lei.', emoji: '🛠️',
    options: [
      { id: 'gym-surprise-pay', label: 'Folosesc banii rămași', short: 'Acopăr nevoia', cost: 30, category: 'need', message: 'Banii păstrați te-au ajutat când a apărut o nevoie.' },
      { id: 'gym-surprise-goal', label: 'Folosesc bani din obiectiv', short: 'Folosesc obiectivul', cost: 30, category: 'goal', message: 'Ai rezolvat problema, dar obiectivul tău s-a micșorat.' },
    ],
  },
];

const option = (id, label, short, cost, category, message, extra = {}) => ({ id, label, short, cost, category, message, ...extra });
const card = (id, kicker, title, story, emoji, options, extra = {}) => ({ id, kicker, title, story, emoji, options, ...extra });

const LICEU_EXTRA_DAYS = [
  card('concert', 'Experiență sau plan?', 'Mergi la concert?', 'Artistul preferat vine în oraș. Biletul costă 180 lei, iar o zonă mai ieftină costă 90 lei.', '🎟️', [
    option('concert-full', 'Iau biletul de 180 lei', 'Bilet complet', 180, 'want', 'Ai ales experiența completă. Mai târziu apar și costurile din jurul ei.', { impulse: 1, setFlags: { concert: 'full' } }),
    option('concert-cheap', 'Caut varianta de 90 lei', 'Bilet mai ieftin', 90, 'want', 'Ai păstrat experiența și ai redus costul inițial la jumătate.', { protected: 90, setFlags: { concert: 'cheap' } }),
    option('concert-none', 'Păstrez banii luna aceasta', 'Păstrez banii', 0, 'none', 'Ai protejat 180 lei pentru restul lunii.', { protected: 180, setFlags: { concert: 'none' } }),
  ]),
  card('transport-pass', 'Cost mic, efect lung', 'Abonament de transport', 'Poți plăti 70 lei pentru abonamentul lunar sau 8 lei pentru fiecare drum.', '🚌', [
    option('transport-pass-buy', 'Iau abonamentul de 70 lei', 'Abonament lunar', 70, 'need', 'Ai plătit mai mult azi, dar un drum viitor va fi inclus.', { setFlags: { transport: 'pass' } }),
    option('transport-pass-one', 'Plătesc doar drumul de azi', 'Bilet azi', 8, 'need', 'Ai păstrat lichiditate, dar următorul drum va costa separat.', { setFlags: { transport: 'single' } }),
    option('transport-pass-walk', 'Merg pe jos și mai calculez', 'Merg pe jos', 0, 'none', 'Ai câștigat timp să estimezi drumurile reale.', { protected: 8, setFlags: { transport: 'walk' } }),
  ]),
  card('coffee', 'Obiceiul zilnic', 'Cafeaua de dimineață', 'O cafea cumpărată în drum costă 18 lei. Pare puțin, dar luna are multe dimineți.', '☕', [
    option('coffee-shop', 'O cumpăr azi', 'Cafea cumpărată', 18, 'want', 'Dacă devine rutină, suma crește repede.', { impulse: 1, setFlags: { coffee: 'shop' } }),
    option('coffee-home', 'O pregătesc acasă cu 4 lei', 'Cafea de acasă', 4, 'want', 'Ai păstrat ritualul cu un cost mai mic.', { protected: 14, setFlags: { coffee: 'home' } }),
    option('coffee-none', 'Sar peste ea azi', 'Fără cafea', 0, 'none', 'Ai testat dacă era nevoie sau automatism.', { protected: 18, setFlags: { coffee: 'none' } }),
  ]),
  card('phone-data', 'Plan sau improvizație', 'Date mobile pe terminate', 'Un extra-pachet costă 45 lei. Wi-Fi-ul gratuit cere puțină planificare.', '📱', [
    option('data-extra', 'Activez pachetul de 45 lei', 'Extra internet', 45, 'want', 'Ai cumpărat flexibilitate imediată.', { impulse: 1 }),
    option('data-small', 'Iau doar 15 lei și limitez video', 'Pachet mic', 15, 'want', 'Ai redus costul și ai schimbat puțin consumul.', { protected: 30 }),
    option('data-wifi', 'Folosesc Wi-Fi și descarc din timp', 'Planific Wi-Fi', 0, 'none', 'Planificarea a înlocuit costul de urgență.', { protected: 45 }),
  ]),
  card('gift', 'Generozitate cu limită', 'Cadou pentru un prieten', 'Grupul propune un cadou de 150 lei de persoană. Există și o variantă personală de 60 lei.', '🎁', [
    option('gift-full', 'Contribui cu 150 lei', 'Cadou mare', 150, 'want', 'Ai urmat suma grupului fără să o raportezi la plan.', { impulse: 1 }),
    option('gift-small', 'Propun un cadou de 60 lei', 'Cadou personal', 60, 'want', 'Ai păstrat gestul și ai protejat 90 lei.', { protected: 90 }),
    option('gift-made', 'Fac un cadou creat de mine', 'Cadou creat', 15, 'want', 'Ai investit timp și ai redus mult costul.', { protected: 135 }),
  ]),
  card('phone-repair', 'Prevenție sau amânare', 'Ecranul telefonului', 'O fisură mică poate fi protejată cu 35 lei sau reparată complet cu 190 lei.', '🔧', [
    option('phone-full', 'Îl repar acum cu 190 lei', 'Repar complet', 190, 'need', 'Ai eliminat riscul, dar ai folosit o parte mare din bani.', { setFlags: { phone: 'fixed' } }),
    option('phone-protect', 'Pun folie și husă cu 35 lei', 'Protejez', 35, 'need', 'Ai redus riscul și ai păstrat 155 lei.', { protected: 155, setFlags: { phone: 'protected' } }),
    option('phone-ignore', 'Îl folosesc așa', 'Amân fără plan', 0, 'none', 'Ai păstrat riscul unei reparații mai scumpe.', { setFlags: { phone: 'open' } }),
  ]),
  card('school-project', 'Necesitate cu alternative', 'Materiale pentru proiect', 'Materialele costă 85 lei. Poți împărți costul în echipă sau refolosi ce există.', '📚', [
    option('project-alone', 'Cumpăr singur totul', 'Plătesc tot', 85, 'need', 'Ai preluat costul întregii echipe.', { impulse: 1 }),
    option('project-share', 'Împărțim costul', 'Împărțim', 30, 'need', 'Ai acoperit partea ta și ai protejat 55 lei.', { protected: 55 }),
    option('project-reuse', 'Refolosim materiale', 'Refolosim', 10, 'need', 'Creativitatea a redus costul la minimum.', { protected: 75 }),
  ]),
  card('streaming-return', 'Consecința revine', 'Scadența abonamentului', 'La mijlocul lunii verifici dacă o plată recurentă a rămas activă.', '📺', [
    option('streaming-clear', 'Verific și nu am nimic de plătit', 'Fără plată', 0, 'none', 'Decizia anterioară a evitat o nouă plată.', { protected: 40 }),
    option('streaming-calendar', 'Pun scadențele în calendar', 'Pun reminder', 0, 'none', 'Ai făcut următoarea scadență vizibilă.', { protected: 40 }),
  ], { variants: [{ when: { streaming: 'active' }, story: 'Abonamentul păstrat cere încă 40 lei. Îl lași să continue sau oprești următoarea plată?', options: [
    option('streaming-pay', 'Plătesc 40 lei și continui', 'Continui', 40, 'want', 'Costul mic s-a repetat.', { impulse: 1, setFlags: { streaming: 'active' } }),
    option('streaming-stop', 'Plătesc și opresc reînnoirea', 'Opresc reînnoirea', 40, 'want', 'Ai închis costul următor.', { setFlags: { streaming: 'cancelled' } }),
    option('streaming-refund', 'Cer anularea înainte de debitare', 'Cer anulare', 0, 'none', 'Ai oprit costul înainte să devină rutină.', { protected: 40, setFlags: { streaming: 'cancelled' } }),
  ] }] }),
  card('marketplace', 'Bani recuperați', 'Obiecte nefolosite', 'Ai găsit lucruri bune pe care nu le mai folosești. Le poți vinde, dona sau păstra.', '♻️', [
    option('market-sell', 'Le vând și recuperez 70 lei', 'Vând obiectele', -70, 'income', 'Ai transformat obiecte nefolosite în bani disponibili.', { protected: 70 }),
    option('market-donate', 'Le donez', 'Donez', 0, 'none', 'Bugetul nu se schimbă, dar obiectele primesc o utilizare nouă.'),
    option('market-keep', 'Le păstrez fără plan', 'Le păstrez', 0, 'none', 'Bugetul și spațiul rămân neschimbate.'),
  ]),
  card('sneakers', 'Trendul săptămânii', 'Pantofi în ediție limitată', 'Modelul dorit costă 260 lei. Perechea actuală este încă bună.', '👟', [
    option('sneakers-full', 'Iau ediția limitată', 'Ediție limitată', 260, 'want', 'Ai plătit raritatea și presiunea momentului.', { impulse: 1 }),
    option('sneakers-simple', 'Aleg un model de 120 lei', 'Model simplu', 120, 'want', 'Ai redus costul, dar ai cumpărat înainte de nevoie.', { protected: 140 }),
    option('sneakers-wait', 'Aștept până am nevoie', 'Aștept', 0, 'none', 'Ai separat trendul de nevoie.', { protected: 260 }),
  ]),
  card('concert-day', 'Costul din jurul alegerii', 'Seara concertului', 'Dacă ai bilet, apar transportul și mâncarea. Dacă nu, poți alege o seară low-cost.', '🎤', [
    option('concert-local', 'Aleg o seară gratuită', 'Seară gratuită', 0, 'none', 'Ai ales o experiență fără cost suplimentar.', { protected: 70 }),
    option('concert-local-small', 'Ies local cu 30 lei', 'Ieșire locală', 30, 'want', 'Ai păstrat componenta socială la cost mic.', { protected: 40 }),
  ], { variants: [
    { when: { concert: 'full' }, story: 'Ai biletul de 180 lei. Transportul și mâncarea mai pot costa 95 lei.', options: [option('concert-extra-full', 'Plătesc încă 95 lei', 'Pachet spontan', 95, 'want', 'Costul experienței a crescut mult peste bilet.', { impulse: 1 }), option('concert-extra-plan', 'Mănânc înainte și planific: 35 lei', 'Planific seara', 35, 'want', 'Ai redus costurile secundare cu 60 lei.', { protected: 60 }), option('concert-extra-share', 'Împart drumul: 20 lei', 'Împart costurile', 20, 'want', 'Ai limitat costurile din jur.', { protected: 75 })] },
    { when: { concert: 'cheap' }, story: 'Ai biletul de 90 lei. Mai rămân transportul și mâncarea.', options: [option('concert-cheap-extra', 'Cheltui încă 70 lei', 'Costuri extra', 70, 'want', 'Costurile aproape au dublat biletul.', { impulse: 1 }), option('concert-cheap-plan', 'Planific totul cu 30 lei', 'Planific seara', 30, 'want', 'Ai păstrat experiența la cost controlat.', { protected: 40 }), option('concert-cheap-share', 'Împart costurile: 15 lei', 'Împart costurile', 15, 'want', 'Ai pus o limită clară.', { protected: 55 })] },
  ] }),
  card('lunch', 'A doua jumătate', 'Prânzul pe fugă', 'Ai uitat pachetul. Meniul complet costă 48 lei, varianta simplă 22 lei.', '🥪', [
    option('lunch-full', 'Iau meniul complet', 'Meniu complet', 48, 'need', 'Ai rezolvat foamea la costul cel mai mare.', { impulse: 1 }),
    option('lunch-small', 'Aleg varianta de 22 lei', 'Prânz simplu', 22, 'need', 'Ai acoperit nevoia și ai protejat 26 lei.', { protected: 26 }),
    option('lunch-home', 'Mă organizez și mănânc acasă', 'Reorganizez ziua', 0, 'none', 'Ai evitat costul de urgență.', { protected: 48 }),
  ]),
  card('weekend-trip', 'Plan spontan', 'Excursie de weekend', 'Prietenii propun o excursie de 240 lei. Există și o ieșire de o zi la 95 lei.', '🗺️', [
    option('trip-full', 'Merg cu 240 lei', 'Excursie completă', 240, 'want', 'Experiența mare are impact puternic asupra finalului.', { impulse: 1 }),
    option('trip-day', 'Aleg ieșirea de 95 lei', 'Excursie de o zi', 95, 'want', 'Ai protejat 145 lei.', { protected: 145 }),
    option('trip-local', 'Organizez ceva local cu 20 lei', 'Plan local', 20, 'want', 'Ai rămas cu grupul și ai protejat 220 lei.', { protected: 220 }),
  ]),
  card('transport-return', 'Planul este testat', 'Încă un drum important', 'Ai nevoie să ajungi la o activitate. Alegerea transportului de mai devreme contează.', '🚍', [
    option('transport-again-pay', 'Plătesc biletul de 8 lei', 'Bilet separat', 8, 'need', 'Drumurile separate continuă să se adune.'),
    option('transport-again-walk', 'Plec devreme și merg pe jos', 'Merg pe jos', 0, 'none', 'Ai înlocuit costul cu timp.', { protected: 8 }),
  ], { variants: [{ when: { transport: 'pass' }, story: 'Abonamentul cumpărat acoperă drumul de azi. Acum se vede valoarea plății planificate.', options: [option('transport-use-pass', 'Folosesc abonamentul', 'Drum inclus', 0, 'none', 'Drumul este deja acoperit.', { protected: 8 }), option('transport-save-pass', 'Merg pe jos și păstrez un drum', 'Merg pe jos', 0, 'none', 'Ai păstrat flexibilitatea.', { protected: 8 })] }] }),
  card('game-renewal', 'Oferta s-a terminat', 'Reînnoirea game pass', 'Prețul promoțional s-a încheiat. Decizia de mai devreme poate cere acum bani.', '🕹️', [
    option('game-clear', 'Verific și nu există reînnoire', 'Fără plată', 0, 'none', 'Nu ai lăsat oferta să devină abonament.', { protected: 65 }),
    option('game-limit', 'Pun o limită pentru jocuri', 'Setez limită', 0, 'none', 'Ai făcut costul viitor vizibil.', { protected: 65 }),
  ], { variants: [{ when: { gamePass: 'active' }, story: 'Pass-ul se reînnoiește cu 65 lei. Oferta inițială arată acum costul real.', options: [option('game-renew-pay', 'Plătesc 65 lei și continui', 'Continui', 65, 'want', 'Oferta a devenit un cost recurent.', { impulse: 1 }), option('game-renew-stop', 'Anulez înainte de plată', 'Anulez', 0, 'none', 'Ai protejat 65 lei.', { protected: 65, setFlags: { gamePass: 'none' } }), option('game-renew-free', 'Aleg o alternativă gratuită', 'Alternativă gratuită', 0, 'none', 'Ai păstrat activitatea fără cost.', { protected: 65, setFlags: { gamePass: 'none' } })] }] }),
  card('friend-loan', 'Ajutor și limite', 'Un prieten cere bani', 'Un prieten cere 100 lei până luna viitoare. Banii tăi sunt deja planificați.', '🤝', [
    option('loan-full', 'Împrumut 100 lei fără plan', 'Împrumut complet', 100, 'want', 'Suma nu mai este disponibilă luna aceasta.', { impulse: 1 }),
    option('loan-small', 'Ajut cu 30 lei', 'Ajut cu o limită', 30, 'want', 'Ai ajutat fără să pui tot planul în risc.', { protected: 70 }),
    option('loan-other', 'Caut o soluție fără bani', 'Ajutor fără bani', 0, 'none', 'Ai oferit sprijin fără să blochezi bani.', { protected: 100 }),
  ]),
  card('snack-return', 'Obiceiul se repetă', 'Încă o oprire după ore', 'Aceeași gustare apare din nou. Poți vedea dacă alegerea anterioară a devenit obicei.', '🍪', [
    option('snack-again', 'Repet meniul de 55 lei', 'Repet meniul', 55, 'want', 'Două opriri asemănătoare înseamnă deja 110 lei.', { impulse: 1 }),
    option('snack-reduce', 'Aleg ceva de 15 lei', 'Reduc costul', 15, 'want', 'Ai observat tiparul și ai redus costul.', { protected: 40 }),
    option('snack-plan', 'Vin pregătit de acasă', 'Pregătesc de acasă', 0, 'none', 'Ai evitat repetarea.', { protected: 55 }),
  ]),
  card('rush-fee', 'Tiparul grabei', 'Taxă pentru urgență', 'Un material costă 35 lei. Livrarea urgentă mai adaugă 30 lei.', '⚡', [
    option('rush-pay', 'Plătesc 65 lei azi', 'Plătesc urgența', 65, 'need', 'Graba a adăugat aproape încă un produs.', { impulse: 1 }),
    option('rush-plan', 'Împrumut azi și comand normal', 'Evit urgența', 35, 'need', 'Ai evitat taxa de 30 lei.', { protected: 30 }),
    option('rush-share', 'Împart comanda: 22 lei', 'Împart comanda', 22, 'need', 'Coordonarea a redus costul.', { protected: 43 }),
  ], { variants: [{ when: { delivery: 'fast' }, kicker: 'Consecință: graba revine', story: 'După livrarea rapidă de mai devreme, apare iar o taxă de urgență. Repeți tiparul?', emoji: '💥' }] }),
  card('phone-consequence', 'Riscul are un preț', 'Telefonul cade din nou', 'Ce ai făcut când ai văzut fisura schimbă costul de azi.', '📵', [
    option('phone-ok', 'Verific și continui', 'Fără cost nou', 0, 'none', 'Nu apare nicio cheltuială nouă.', { protected: 190 }),
    option('phone-save', 'Planific o reparație viitoare', 'Planific', 0, 'none', 'Ai făcut riscul vizibil.'),
  ], { variants: [
    { when: { phone: 'open' }, story: 'Fisura neprotejată s-a extins. Reparația costă 260 lei; un service alternativ cere 170 lei.', options: [option('phone-cost-full', 'Plătesc 260 lei', 'Reparație urgentă', 260, 'need', 'Amânarea a crescut costul.', { impulse: 1 }), option('phone-cost-alt', 'Compar și plătesc 170 lei', 'Compar service-uri', 170, 'need', 'Comparația a redus pierderea.', { protected: 90 }), option('phone-cost-goal', 'Folosesc 170 lei din obiectiv', 'Folosesc obiectivul', 170, 'goal', 'Ținta ta s-a micșorat.', { protected: 90 })] },
    { when: { phone: 'protected' }, story: 'Folia și husa au preluat șocul. Trebuie doar să înlocuiești folia cu 20 lei.', options: [option('phone-protect-replace', 'Înlocuiesc folia', 'Înlocuiesc protecția', 20, 'need', 'Prevenția a evitat reparația mare.', { protected: 170 }), option('phone-protect-wait', 'Mai aștept', 'Amân controlat', 0, 'none', 'Știi exact riscul și costul.', { protected: 20 })] },
  ] }),
  card('flash-sale', 'Ultimele zile', 'Reducere fulger', 'Un hanorac de 210 lei apare la 140 lei pentru două ore. Ai deja unul bun.', '🧥', [
    option('flash-buy', 'Îl cumpăr cu 140 lei', 'Cumpăr reducerea', 140, 'want', 'Ai cheltuit 140 lei neplanificați.', { impulse: 1 }),
    option('flash-wait', 'Îl verific mâine', 'Aștept', 0, 'none', 'Oferta a trecut, iar nevoia nu a rămas.', { protected: 140 }),
    option('flash-close', 'Închid reclama', 'Închid oferta', 0, 'none', 'Nu ai lăsat cronometrul magazinului să decidă.', { protected: 140 }),
  ]),
  card('coffee-week', 'Micile sume se adună', 'O săptămână de cafele', 'O săptămână de cafele cumpărate costă 90 lei.', '🧾', [
    option('coffee-week-full', 'Aloc 90 lei', 'Continui obiceiul', 90, 'want', 'Ai făcut costul vizibil, dar l-ai păstrat.', { impulse: 1 }),
    option('coffee-week-two', 'Cumpăr doar de două ori: 36 lei', 'Reduc frecvența', 36, 'want', 'Ai protejat 54 lei.', { protected: 54 }),
    option('coffee-week-home', 'Pregătesc acasă: 15 lei', 'Schimb rutina', 15, 'want', 'Ai redus costul de la 90 la 15 lei.', { protected: 75 }),
  ]),
  card('digital-audit', 'A doua recurență', 'Auditul plăților digitale', 'Verifici plățile înainte de final. Ce rămâne activ poate reveni luna viitoare.', '🔍', [
    option('audit-all', 'Verific și opresc ce nu folosesc', 'Fac auditul', 0, 'none', 'Ai închis scurgerile viitoare.', { protected: 65 }),
    option('audit-later', 'Las pe luna viitoare', 'Amân auditul', 0, 'none', 'Costurile active pot reveni.', { impulse: 1 }),
  ], { variants: [{ when: { streaming: 'active' }, story: 'Abonamentul video cere încă 40 lei. Îl plătești din nou sau îl oprești?', options: [option('audit-stream-pay', 'Plătesc încă 40 lei', 'Continui abonamentul', 40, 'want', 'Aceeași alegere a produs mai multe costuri.', { impulse: 1 }), option('audit-stream-stop', 'Îl opresc acum', 'Opresc abonamentul', 0, 'none', 'Ai protejat plata următoare.', { protected: 40, setFlags: { streaming: 'cancelled' } })] }] }),
  card('month-close', 'Ultima mutare', 'Închizi luna', 'Înainte de rezultat, alegi ce faci cu o parte din banii care au rămas.', '🏁', [
    option('close-goal', 'Mut 100 lei spre obiectiv', 'Întăresc obiectivul', 0, 'none', 'Ai transformat bani liberi în bani cu scop.', { goalTransfer: 100, protected: 100 }),
    option('close-buffer', 'Păstrez banii ca rezervă', 'Păstrez rezerva', 0, 'none', 'Ai păstrat flexibilitatea pentru luna următoare.', { protected: 50 }),
    option('close-treat', 'Aleg o recompensă de 60 lei', 'Mică recompensă', 60, 'want', 'Ai încheiat cu o cheltuială conștientă.'),
  ]),
];

const GYM_EXTRA_SOURCE = [
  ['stickers','Abțibilduri noi','Un set costă 12 lei. Ai deja multe acasă.','✨',12,5], ['juice','Suc sau apă','Sucul costă 10 lei, apa de acasă este gratuită.','🥤',10,4],
  ['book','Carte sau împrumut','Cartea costă 28 lei și există și la bibliotecă.','📚',28,0], ['avatar','Haină pentru avatar','Obiectul digital costă 18 lei și nu schimbă jocul.','👾',18,0],
  ['cinema','Film în weekend','Biletul și gustarea costă 35 lei; biletul simplu costă 18.','🎬',35,18], ['pen','Pix pentru școală','Un pix simplu costă 4 lei, setul colorat 16.','🖊️',16,4],
  ['cards2','Încă un pachet','Colecția te cheamă din nou: 20 lei.','🃏',20,0], ['birthday','Cadou pentru coleg','Grupul propune 25 lei; poți crea ceva cu 8 lei.','🎁',25,8],
  ['umbrella','Umbrelă uitată','Una nouă costă 30 lei; poți și împrumuta.','☔',30,0], ['snack2','Altă gustare','Aceeași poftă costă din nou 15 lei.','🍪',15,6],
  ['toy','Jucărie redusă','Prețul a scăzut la 24 lei, dar nu era în plan.','🪀',24,0], ['bus2','Încă un drum','Drumul rapid costă 25 lei, autobuzul 5.','🚍',25,5],
  ['craft','Materiale împărțite','Singur costă 22 lei; împărțit costă 8.','✂️',22,8], ['app','O lună premium','Versiunea premium costă 20 lei, cea gratuită funcționează.','📱',20,0],
  ['market','Aceeași minge','Un magazin cere 30 lei, altul 20.','⚽',30,20], ['arcade','Jocuri arcade','Cinci runde costă 25 lei; două runde 10.','🕹️',25,10],
  ['notebook','Caiet găsit acasă','Un caiet nou costă 12 lei, dar s-ar putea să ai unul.','📓',12,0], ['icecream','Înghețată','Varianta mare costă 18 lei, cea mică 9.','🍦',18,9],
  ['headset','Căști colorate','Căștile de 35 lei arată bine; cele vechi funcționează.','🎧',35,0], ['class-trip','Activitate cu clasa','Pachetul complet costă 40 lei; varianta simplă 20.','🚌',40,20],
  ['charity','Strângere de fonduri','Poți contribui cu 20, 5 sau cu timp.','🤲',20,5], ['repair2','Penarul s-a rupt','Unul nou costă 25 lei; repararea costă 5.','🧵',25,5],
  ['finish','Închizi luna','Păstrezi ultimii bani sau iei o recompensă de 15 lei.','🏁',15,0],
];

const GIMNAZIU_EXTRA_DAYS = GYM_EXTRA_SOURCE.map(([id, title, story, emoji, full, small]) => card(`gym-${id}`, 'Alegi cu cap', title, story, emoji, [
  option(`gym-${id}-full`, `Aleg varianta de ${full} lei`, 'Aleg varianta mare', full, id.includes('repair') || id === 'umbrella' ? 'need' : 'want', 'Ai ales varianta cu prețul cel mai mare.', { impulse: 1 }),
  option(`gym-${id}-small`, small ? `Aleg varianta de ${small} lei` : 'Aștept și verific', small ? 'Aleg mai puțin' : 'Aștept', small, small ? 'want' : 'none', 'Ai comparat și ai redus costul.', { protected: full - small }),
  option(`gym-${id}-none`, 'Păstrez banii de data aceasta', 'Păstrez banii', 0, 'none', 'Ai lăsat banii în plan pentru o zi viitoare.', { protected: full }),
]));

const CANONICAL_DAYS = [...LICEU_CORE_DAYS, ...LICEU_EXTRA_DAYS];
const CANONICAL_GIMNAZIU_DAYS = [...GIMNAZIU_CORE_DAYS, ...GIMNAZIU_EXTRA_DAYS];

function seededShuffle(items, seed) {
  const result = [...items];
  let value = seed >>> 0;
  for (let index = result.length - 1; index > 0; index -= 1) {
    value = (value * 1664525 + 1013904223) >>> 0;
    const target = value % (index + 1);
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function orderedDays(mode, seed = 0) {
  const source = mode === 'gimnaziu' ? CANONICAL_GIMNAZIU_DAYS : CANONICAL_DAYS;
  if (!seed) return source.map((item, index) => ({ ...item, day: index + 1 }));
  const batches = mode === 'gimnaziu' ? [source.slice(0, 7), source.slice(7, 14), source.slice(14, 21), source.slice(21, 28), source.slice(28)] : [source.slice(0, 7), source.slice(7, 14), source.slice(14, 21), source.slice(21, 28), source.slice(28)];
  return batches.flatMap((batch, index) => seededShuffle(batch, seed + index * 7919)).map((item, index) => ({ ...item, day: index + 1 }));
}

export function getDays(mode = 'liceu', seed = 0) { return orderedDays(mode, seed); }

export function getModeConfig(mode = 'liceu') {
  return MODE_CONFIGS[mode] ?? MODE_CONFIGS.liceu;
}

export function createInitialState(mode = 'liceu', seed = 0) {
  const config = getModeConfig(mode);
  return {
    version: GAME_VERSION,
    mode,
    seed,
    total: config.total,
    needsPaid: config.needsPaid,
    goal: config.goal,
    free: config.free,
    spentWants: 0,
    protected: 0,
    impulsiveChoices: 0,
    day: 0,
    decisions: [],
    flags: {},
    started: false,
    completed: false,
    pendingFeedback: null,
    rule: { target: '', leak: '', shield: '' },
  };
}

function findOption(day, optionId) {
  return day?.options.find((option) => option.id === optionId);
}

function resolveCard(card, state) {
  const variant = card?.variants?.find((item) => Object.entries(item.when).every(([key, value]) => state.flags[key] === value));
  return variant ? { ...card, ...variant, variants: card.variants } : card;
}

export function applyDecision(state, optionId) {
  const days = getDays(state?.mode, state?.seed);
  if (!validateState(state) || state.day >= days.length || state.completed) return state;
  const card = resolveCard(days[state.day], state);
  const option = findOption(card, optionId);
  if (!option) return state;

  const next = {
    ...state,
    flags: { ...state.flags, ...(option.setFlags ?? {}) },
    decisions: [...state.decisions, { day: card.day, cardId: card.id, optionId, label: option.short, cost: option.cost }],
    day: state.day + 1,
    protected: state.protected + (option.protected ?? 0),
    impulsiveChoices: state.impulsiveChoices + (option.impulse ?? 0),
    pendingFeedback: option.id,
  };

  if (option.category === 'want') {
    next.free -= option.cost;
    next.spentWants += option.cost;
  } else if (option.category === 'need') {
    next.free -= option.cost;
    next.needsPaid += option.cost;
  } else if (option.category === 'goal') {
    next.goal = Math.max(0, next.goal - option.cost);
    next.needsPaid += option.cost;
  } else if (option.category === 'income') {
    next.free -= option.cost;
  }

  const transfer = Math.min(Math.max(0, next.free), option.goalTransfer ?? 0);
  if (transfer) { next.free -= transfer; next.goal += transfer; }

  next.completed = next.day === days.length;
  return next;
}

export function continueAfterFeedback(state) {
  if (!validateState(state) || !state.pendingFeedback) return state;
  return { ...state, pendingFeedback: null };
}

export function getOutcome(state) {
  const config = getModeConfig(state.mode);
  let status = 'echilibrat';
  let title = 'Buget echilibrat';
  let description = 'Nevoile sunt acoperite, ținta rămâne protejată și ai spațiu pentru un neprevăzut.';

  if (state.free < 0) {
    status = 'deficitar';
    title = 'Buget deficitar';
    description = 'Cheltuielile au depășit banii disponibili. Următorul pas este să reduci o dorință sau să refaci planul.';
  } else if (state.free < config.tightThreshold || state.goal < config.goal) {
    status = 'tensionat';
    title = 'Buget tensionat';
    description = 'Nevoile sunt acoperite, dar marja de siguranță sau ținta au fost micșorate.';
  }

  const impulse = state.impulsiveChoices >= 4 ? 'ridicat' : state.impulsiveChoices >= 2 ? 'moderat' : 'controlat';
  return { status, title, description, impulse };
}

export function validateState(value) {
  if (!value || typeof value !== 'object' || value.version !== GAME_VERSION) return false;
  if (!Object.hasOwn(MODE_CONFIGS, value.mode)) return false;
  const days = getDays(value.mode, value.seed);
  const numeric = ['total', 'needsPaid', 'goal', 'free', 'spentWants', 'protected', 'impulsiveChoices', 'day'];
  if (numeric.some((key) => typeof value[key] !== 'number' || !Number.isFinite(value[key]))) return false;
  if (!Number.isInteger(value.seed) || value.seed < 0 || !value.flags || typeof value.flags !== 'object' || Array.isArray(value.flags)) return false;
  if (!Number.isInteger(value.day) || value.day < 0 || value.day > days.length) return false;
  if (!Array.isArray(value.decisions) || value.decisions.length !== value.day) return false;
  if (typeof value.started !== 'boolean' || typeof value.completed !== 'boolean') return false;
  if (value.completed !== (value.day === days.length)) return false;
  if (value.pendingFeedback !== null && typeof value.pendingFeedback !== 'string') return false;
  if (!value.rule || typeof value.rule !== 'object') return false;
  const ruleLimits = { target: 80, leak: 80, shield: 120 };
  if (Object.entries(ruleLimits).some(([key, max]) => typeof value.rule[key] !== 'string' || value.rule[key].length > max || /[<>]/.test(value.rule[key]))) return false;

  let replay = createInitialState(value.mode, value.seed);
  replay.started = value.started;
  for (let index = 0; index < value.decisions.length; index += 1) {
    const decision = value.decisions[index];
    const card = resolveCard(days[index], replay);
    const option = findOption(card, decision?.optionId);
    if (!decision || decision.day !== card.day || decision.cardId !== card.id || !option) return false;
    if (decision.label !== option.short || decision.cost !== option.cost) return false;
    replay = applyDecisionUnchecked(replay, card, option);
    if (index < value.decisions.length - 1) replay.pendingFeedback = null;
  }

  const keys = ['total', 'needsPaid', 'goal', 'free', 'spentWants', 'protected', 'impulsiveChoices', 'day', 'completed'];
  if (keys.some((key) => replay[key] !== value[key]) || JSON.stringify(replay.flags) !== JSON.stringify(value.flags)) return false;
  if (value.pendingFeedback !== replay.pendingFeedback && value.pendingFeedback !== null) return false;
  return true;
}

function applyDecisionUnchecked(state, card, option) {
  const next = {
    ...state,
    flags: { ...state.flags, ...(option.setFlags ?? {}) },
    decisions: [...state.decisions, { day: card.day, cardId: card.id, optionId: option.id, label: option.short, cost: option.cost }],
    day: state.day + 1,
    protected: state.protected + (option.protected ?? 0),
    impulsiveChoices: state.impulsiveChoices + (option.impulse ?? 0),
    pendingFeedback: option.id,
  };
  if (option.category === 'want') { next.free -= option.cost; next.spentWants += option.cost; }
  else if (option.category === 'need') { next.free -= option.cost; next.needsPaid += option.cost; }
  else if (option.category === 'goal') { next.goal = Math.max(0, next.goal - option.cost); next.needsPaid += option.cost; }
  else if (option.category === 'income') { next.free -= option.cost; }
  const transfer = Math.min(Math.max(0, next.free), option.goalTransfer ?? 0);
  if (transfer) { next.free -= transfer; next.goal += transfer; }
  next.completed = next.day === getDays(state.mode, state.seed).length;
  return next;
}

export function getResolvedCard(state, index = state.pendingFeedback ? state.day - 1 : state.day) {
  return resolveCard(getDays(state.mode, state.seed)[index], state);
}

export function getDecisionCard(state, decisionIndex) {
  if (!Number.isInteger(decisionIndex) || decisionIndex < 0 || decisionIndex >= getDays(state.mode, state.seed).length) return null;
  const days = getDays(state.mode, state.seed);
  let replay = { ...createInitialState(state.mode, state.seed), started: true };
  for (let index = 0; index < decisionIndex && index < state.decisions.length; index += 1) {
    const current = resolveCard(days[index], replay);
    const chosen = findOption(current, state.decisions[index].optionId);
    if (!chosen) return null;
    replay = applyDecisionUnchecked(replay, current, chosen);
    replay.pendingFeedback = null;
  }
  return resolveCard(days[decisionIndex], replay);
}

export function compareDecision(state, decisionIndex, alternativeOptionId) {
  if (!validateState(state) || !Number.isInteger(decisionIndex) || decisionIndex < 0 || decisionIndex >= state.decisions.length) return null;
  const days = getDays(state.mode, state.seed);
  let replay = { ...createInitialState(state.mode, state.seed), started: true };
  for (let index = 0; index < state.decisions.length; index += 1) {
    const current = resolveCard(days[index], replay);
    const wanted = index === decisionIndex ? alternativeOptionId : state.decisions[index].optionId;
    const chosen = findOption(current, wanted) ?? current.options[0];
    replay = applyDecisionUnchecked(replay, current, chosen);
    replay.pendingFeedback = null;
  }
  return replay;
}
