export const GAME_VERSION = 2;

export const MODE_CONFIGS = {
  gimnaziu: { label: 'Gimnaziu', total: 300, needsPaid: 120, goal: 80, free: 100, tightThreshold: 20 },
  liceu: { label: 'Liceu', total: 1800, needsPaid: 730, goal: 300, free: 770, tightThreshold: 150 },
};

export const DAYS = [
  {
    id: 'friends',
    day: 1,
    kicker: 'Presiunea grupului',
    title: 'Ie?ire cu prietenii',
    story: 'Toata ga?ca iese dupa ore. Varianta propusa costa 120 lei ?i raspunsul trebuie dat repede.',
    emoji: '??',
    options: [
      { id: 'friends-buy', label: 'Merg pe varianta de 120 lei', short: 'Cumpar acum', cost: 120, category: 'want', impulse: 1, message: 'Ai ales repede ca sa nu ratezi ie?irea. Planul �nca �ncape, dar banii liberi scad.' },
      { id: 'friends-wait', label: 'Propun o varianta de 60 lei', short: 'Compar', cost: 60, category: 'want', protected: 60, message: 'Ai ramas cu grupul ?i ai protejat 60 lei printr-o alternativa.' },
      { id: 'friends-skip', label: 'Renun? de data aceasta', short: 'Renun?', cost: 0, category: 'none', protected: 120, message: 'Ai protejat toata suma, dar ai ales sa nu participi la ie?ire.' },
    ],
  },
  {
    id: 'headphones',
    day: 2,
    kicker: 'Oferta care expira',
    title: 'Ca?ti la reducere',
    story: 'Ca?tile vechi �nca func?ioneaza. Cele noi sunt reduse de la 300 la 220 lei doar azi.',
    emoji: '??',
    options: [
      { id: 'headphones-buy', label: 'Le iau acum cu 220 lei', short: 'Cumpar acum', cost: 220, category: 'want', impulse: 1, message: 'Reducerea pare economie, dar 220 lei au ie?it din plan.' },
      { id: 'headphones-wait', label: 'A?tept 24h ?i compar', short: 'Am�n 24h', cost: 0, category: 'none', protected: 220, message: 'Dupa compara?ie, ca?tile actuale sunt suficiente. Ai pastrat 220 lei.' },
      { id: 'headphones-skip', label: 'Inchid oferta', short: 'Renun?', cost: 0, category: 'none', protected: 220, message: 'Ai separat pre?ul redus de nevoia reala ?i ai protejat suma.' },
    ],
  },
  {
    id: 'subscription',
    day: 3,
    kicker: 'Plata recurenta',
    title: 'Abonament uitat',
    story: 'Un serviciu pe care nu l-ai mai folosit urmeaza sa ia automat 40 lei m�ine.',
    emoji: '??',
    options: [
      { id: 'subscription-keep', label: 'Il pastrez fara sa verific', short: 'Platesc', cost: 40, category: 'want', impulse: 1, message: 'O suma mica ?i repetata poate deveni o scurgere importanta.' },
      { id: 'subscription-check', label: 'Verific utilizarea ?i �l anulez', short: 'Verific', cost: 0, category: 'none', protected: 40, message: 'Ai oprit plata �nainte de scaden?a ?i ai protejat 40 lei.' },
      { id: 'subscription-pause', label: 'Il pun pe pauza', short: 'Pun pe pauza', cost: 0, category: 'none', protected: 40, message: 'Ai c�?tigat timp fara sa pierzi accesul definitiv.' },
    ],
  },
  {
    id: 'snack',
    day: 4,
    kicker: 'Suma mica',
    title: 'Pizza ?i suc',
    story: 'Dupa ?coala apare combina?ia preferata la 55 lei. Ai m�ncare acasa, dar oferta e tentanta.',
    emoji: '??',
    options: [
      { id: 'snack-buy', label: 'Iau meniul de 55 lei', short: 'Cumpar acum', cost: 55, category: 'want', impulse: 1, message: 'O alegere mica nu rupe bugetul, dar repetarea ei poate conta.' },
      { id: 'snack-small', label: 'Aleg doar o gustare de 20 lei', short: 'Aleg mai ieftin', cost: 20, category: 'want', protected: 35, message: 'Ai pastrat momentul placut ?i ai redus costul cu 35 lei.' },
      { id: 'snack-skip', label: 'Man�nc acasa', short: 'Renun?', cost: 0, category: 'none', protected: 55, message: 'Ai observat diferen?a dintre pofta ?i nevoie.' },
    ],
  },
  {
    id: 'game',
    day: 5,
    kicker: 'Doar azi',
    title: 'Pachet �n joc',
    story: 'Un skin ?i c�teva bonusuri costa 115 lei. Oferta are cronometru ?i nu schimba cum func?ioneaza jocul.',
    emoji: '??',
    options: [
      { id: 'game-buy', label: 'Cumpar pachetul', short: 'Cumpar acum', cost: 115, category: 'want', impulse: 1, message: 'Cronometrul a grabit o alegere care nu era necesara.' },
      { id: 'game-wait', label: 'Inchid jocul pentru 24h', short: 'Am�n 24h', cost: 0, category: 'none', protected: 115, message: 'Pauza a scos presiunea din decizie. Suma ram�ne �n plan.' },
      { id: 'game-skip', label: 'Pastrez versiunea gratuita', short: 'Renun?', cost: 0, category: 'none', protected: 115, message: 'Ai ales utilitatea, nu urgen?a afi?ata.' },
    ],
  },
  {
    id: 'delivery',
    day: 6,
    kicker: 'Confort contra cost',
    title: 'Livrare rapida',
    story: 'Un obiect pentru ?coala costa 45 lei. Livrarea azi mai adauga 35 lei; livrarea normala este gratuita.',
    emoji: '??',
    options: [
      { id: 'delivery-fast', label: 'Platesc 80 lei sa vina azi', short: 'Livrare rapida', cost: 80, category: 'need', impulse: 1, message: 'Ai acoperit o nevoie, dar graba a adaugat 35 lei.' },
      { id: 'delivery-normal', label: 'Platesc 45 lei ?i a?tept', short: 'Livrare normala', cost: 45, category: 'need', protected: 35, message: 'Ai acoperit nevoia ?i ai separat costul produsului de costul grabei.' },
      { id: 'delivery-borrow', label: 'Imprumut obiectul pentru o zi', short: 'C�?tig timp', cost: 45, category: 'need', protected: 35, message: 'Ai gasit timp pentru varianta fara taxa de urgen?a.' },
    ],
  },
  {
    id: 'surprise',
    day: 7,
    kicker: 'Neprevazut esen?ial',
    title: 'Obiect necesar de �nlocuit',
    story: 'Un obiect de care ai nevoie zilnic s-a stricat. Inlocuirea costa 150 lei ?i nu poate fi am�nata.',
    emoji: '???',
    options: [
      { id: 'surprise-pay', label: 'Platesc 150 lei din banii liberi', short: 'Acopar nevoia', cost: 150, category: 'need', message: 'Ai acoperit neprevazutul ?i ai pastrat ?inta intacta.' },
      { id: 'surprise-reserve', label: 'Folosesc 150 lei din ?inta', short: 'Folosesc rezerva', cost: 150, category: 'goal', message: 'Ai acoperit nevoia, dar ?inta pentru laptop scade. Noteaza de ce.' },
    ],
  },
];

export const GIMNAZIU_DAYS = [
  {
    id: 'gym-snack', day: 1, kicker: 'Pofta sau nevoie?', title: 'Gustarea de dupa ore',
    story: 'Ai m�ncare acasa, dar prietenii iau o gustare de 15 lei.', emoji: '??',
    options: [
      { id: 'gym-snack-buy', label: 'Iau ?i eu gustarea', short: 'Cumpar', cost: 15, category: 'want', impulse: 1, message: 'Ai cheltuit 15 lei pentru o pofta de moment.' },
      { id: 'gym-snack-small', label: 'Aleg ceva de 7 lei', short: 'Aleg mai pu?in', cost: 7, category: 'want', protected: 8, message: 'Te-ai bucurat de moment ?i ai pastrat 8 lei.' },
      { id: 'gym-snack-home', label: 'Man�nc acasa', short: 'Pastrez banii', cost: 0, category: 'none', protected: 15, message: 'Ai observat ca pofta poate a?tepta.' },
    ],
  },
  {
    id: 'gym-game', day: 2, kicker: 'Cronometrul te grabe?te', title: 'Bonus �n joc',
    story: 'Un bonus colorat costa 25 de lei ?i oferta dispare �n 10 minute.', emoji: '??',
    options: [
      { id: 'gym-game-buy', label: 'Il cumpar acum', short: 'Cumpar', cost: 25, category: 'want', impulse: 1, message: 'Cronometrul a decis mai repede dec�t tine.' },
      { id: 'gym-game-wait', label: 'Inchid jocul p�na m�ine', short: 'A?tept', cost: 0, category: 'none', protected: 25, message: 'Pauza te-a ajutat sa alegi fara graba.' },
      { id: 'gym-game-skip', label: 'Ram�n la varianta gratuita', short: 'Renun?', cost: 0, category: 'none', protected: 25, message: 'Jocul func?ioneaza ?i fara acel bonus.' },
    ],
  },
  {
    id: 'gym-school', day: 3, kicker: 'Ce �?i trebuie cu adevarat', title: 'Rechizite pentru ?coala',
    story: 'Ai nevoie de un caiet. Unul simplu costa 10 lei, iar cel cu personajul preferat costa 20.', emoji: '??',
    options: [
      { id: 'gym-school-fancy', label: 'Aleg caietul de 20 de lei', short: 'Aleg modelul', cost: 20, category: 'need', impulse: 1, message: 'Ai rezolvat nevoia, dar modelul a dublat pre?ul.' },
      { id: 'gym-school-simple', label: 'Aleg caietul de 10 lei', short: 'Aleg simplu', cost: 10, category: 'need', protected: 10, message: 'Ai luat ce �?i trebuie ?i ai pastrat 10 lei.' },
      { id: 'gym-school-check', label: 'Verific �nt�i daca mai am unul', short: 'Verific', cost: 0, category: 'none', protected: 20, message: 'Ai verificat �nainte sa cumperi. Poate nu era nevoie azi.' },
    ],
  },
  {
    id: 'gym-friends', day: 4, kicker: 'Alegi �mpreuna', title: 'Ie?irea cu prietenii',
    story: 'Planul grupului costa 30 de lei. Po?i propune ?i o varianta de 12 lei.', emoji: '??',
    options: [
      { id: 'gym-friends-buy', label: 'Merg pe planul de 30 de lei', short: 'Accept', cost: 30, category: 'want', impulse: 1, message: 'Ai urmat grupul fara sa compari variantele.' },
      { id: 'gym-friends-cheap', label: 'Propun varianta de 12 lei', short: 'Propun altceva', cost: 12, category: 'want', protected: 18, message: 'Ai ramas cu prietenii ?i ai protejat 18 lei.' },
      { id: 'gym-friends-skip', label: 'Aleg o activitate gratuita', short: 'Aleg gratuit', cost: 0, category: 'none', protected: 30, message: 'Distrac?ia nu trebuie sa coste de fiecare data.' },
    ],
  },
  {
    id: 'gym-cards', day: 5, kicker: 'Pu?in, dar repetat', title: 'Pachet de colec?ie',
    story: 'Un pachet costa 20 de lei. Ai cumparat unul ?i saptam�na trecuta.', emoji: '??',
    options: [
      { id: 'gym-cards-buy', label: 'Mai iau un pachet', short: 'Cumpar', cost: 20, category: 'want', impulse: 1, message: 'O suma mica devine mare c�nd se repeta.' },
      { id: 'gym-cards-swap', label: 'Fac schimb cu un prieten', short: 'Fac schimb', cost: 0, category: 'none', protected: 20, message: 'Ai gasit o varianta fara cheltuiala.' },
      { id: 'gym-cards-wait', label: 'A?tept p�na saptam�na viitoare', short: 'A?tept', cost: 0, category: 'none', protected: 20, message: 'Ai pus o pauza �ntre dorin?a ?i cumparare.' },
    ],
  },
  {
    id: 'gym-trip', day: 6, kicker: 'Graba costa', title: 'Drumul la activitate',
    story: 'Ai plecat t�rziu. Drumul rapid costa 25 de lei, iar autobuzul costa 5 lei.', emoji: '??',
    options: [
      { id: 'gym-trip-fast', label: 'Aleg drumul rapid', short: 'Platesc graba', cost: 25, category: 'need', impulse: 1, message: 'Ai ajuns repede, dar graba a costat 20 de lei �n plus.' },
      { id: 'gym-trip-bus', label: 'Iau autobuzul de 5 lei', short: 'Aleg autobuzul', cost: 5, category: 'need', protected: 20, message: 'Ai ajuns ?i ai protejat 20 de lei.' },
      { id: 'gym-trip-plan', label: 'Anun? ?i plec mai devreme', short: 'Fac un plan', cost: 5, category: 'need', protected: 20, message: 'Un plan simplu te ajuta data viitoare.' },
    ],
  },
  {
    id: 'gym-surprise', day: 7, kicker: 'Un lucru important', title: 'Obiectul stricat',
    story: 'Un obiect folosit la ?coala s-a stricat. Inlocuirea costa 30 de lei.', emoji: '???',
    options: [
      { id: 'gym-surprise-pay', label: 'Folosesc banii rama?i', short: 'Acopar nevoia', cost: 30, category: 'need', message: 'Banii pastra?i te-au ajutat c�nd a aparut o nevoie.' },
      { id: 'gym-surprise-goal', label: 'Folosesc bani din obiectiv', short: 'Folosesc obiectivul', cost: 30, category: 'goal', message: 'Ai rezolvat problema, dar obiectivul tau s-a mic?orat.' },
    ],
  },
];

export function getDays(mode = 'liceu') {
  return mode === 'gimnaziu' ? GIMNAZIU_DAYS : DAYS;
}

export function getModeConfig(mode = 'liceu') {
  return MODE_CONFIGS[mode] ?? MODE_CONFIGS.liceu;
}

export function createInitialState(mode = 'liceu') {
  const config = getModeConfig(mode);
  return {
    version: GAME_VERSION,
    mode,
    total: config.total,
    needsPaid: config.needsPaid,
    goal: config.goal,
    free: config.free,
    spentWants: 0,
    protected: 0,
    impulsiveChoices: 0,
    day: 0,
    decisions: [],
    started: false,
    completed: false,
    pendingFeedback: null,
    rule: { target: '', leak: '', shield: '' },
  };
}

function findOption(day, optionId) {
  return day?.options.find((option) => option.id === optionId);
}

export function applyDecision(state, optionId) {
  const days = getDays(state?.mode);
  if (!validateState(state) || state.day >= days.length || state.completed) return state;
  const card = days[state.day];
  const option = findOption(card, optionId);
  if (!option) return state;

  const next = {
    ...state,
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
  }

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
  let description = 'Nevoile sunt acoperite, ?inta ram�ne protejata ?i ai spa?iu pentru un neprevazut.';

  if (state.free < 0) {
    status = 'deficitar';
    title = 'Buget deficitar';
    description = 'Cheltuielile au depa?it banii disponibili. Urmatorul pas este sa reduci o dorin?a sau sa refaci planul.';
  } else if (state.free < config.tightThreshold || state.goal < config.goal) {
    status = 'tensionat';
    title = 'Buget tensionat';
    description = 'Nevoile sunt acoperite, dar marja de siguran?a sau ?inta au fost mic?orate.';
  }

  const impulse = state.impulsiveChoices >= 4 ? 'ridicat' : state.impulsiveChoices >= 2 ? 'moderat' : 'controlat';
  return { status, title, description, impulse };
}

export function validateState(value) {
  if (!value || typeof value !== 'object' || value.version !== GAME_VERSION) return false;
  if (!Object.hasOwn(MODE_CONFIGS, value.mode)) return false;
  const days = getDays(value.mode);
  const numeric = ['total', 'needsPaid', 'goal', 'free', 'spentWants', 'protected', 'impulsiveChoices', 'day'];
  if (numeric.some((key) => typeof value[key] !== 'number' || !Number.isFinite(value[key]))) return false;
  if (!Number.isInteger(value.day) || value.day < 0 || value.day > days.length) return false;
  if (!Array.isArray(value.decisions) || value.decisions.length !== value.day) return false;
  if (typeof value.started !== 'boolean' || typeof value.completed !== 'boolean') return false;
  if (value.completed !== (value.day === days.length)) return false;
  if (value.pendingFeedback !== null && typeof value.pendingFeedback !== 'string') return false;
  if (!value.rule || typeof value.rule !== 'object') return false;
  const ruleLimits = { target: 80, leak: 80, shield: 120 };
  if (Object.entries(ruleLimits).some(([key, max]) => typeof value.rule[key] !== 'string' || value.rule[key].length > max || /[<>]/.test(value.rule[key]))) return false;

  let replay = createInitialState(value.mode);
  replay.started = value.started;
  for (let index = 0; index < value.decisions.length; index += 1) {
    const decision = value.decisions[index];
    const card = days[index];
    const option = findOption(card, decision?.optionId);
    if (!decision || decision.day !== card.day || decision.cardId !== card.id || !option) return false;
    if (decision.label !== option.short || decision.cost !== option.cost) return false;
    replay = applyDecisionUnchecked(replay, card, option);
    if (index < value.decisions.length - 1) replay.pendingFeedback = null;
  }

  const keys = ['total', 'needsPaid', 'goal', 'free', 'spentWants', 'protected', 'impulsiveChoices', 'day', 'completed'];
  if (keys.some((key) => replay[key] !== value[key])) return false;
  if (value.pendingFeedback !== replay.pendingFeedback && value.pendingFeedback !== null) return false;
  return true;
}

function applyDecisionUnchecked(state, card, option) {
  const next = {
    ...state,
    decisions: [...state.decisions, { day: card.day, cardId: card.id, optionId: option.id, label: option.short, cost: option.cost }],
    day: state.day + 1,
    protected: state.protected + (option.protected ?? 0),
    impulsiveChoices: state.impulsiveChoices + (option.impulse ?? 0),
    pendingFeedback: option.id,
  };
  if (option.category === 'want') { next.free -= option.cost; next.spentWants += option.cost; }
  else if (option.category === 'need') { next.free -= option.cost; next.needsPaid += option.cost; }
  else if (option.category === 'goal') { next.goal = Math.max(0, next.goal - option.cost); next.needsPaid += option.cost; }
  next.completed = next.day === getDays(state.mode).length;
  return next;
}

