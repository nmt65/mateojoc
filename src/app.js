import { applyDecision, compareDecision, continueAfterFeedback, createInitialState, getDays, getDecisionCard, getModeConfig, getOutcome, getResolvedCard } from './game-engine.js';
import { clearProgress, loadProgress, saveProgress } from './storage.js';
import { openClock, secondsLeft } from './decision-clock.js';

const $ = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'RON', maximumFractionDigits: 0 });
const formatMoney = (value) => money.format(value).replace('RON', 'lei');

const els = {
  intro: $('#intro-screen'), game: $('#game-screen'), summary: $('#summary-screen'),
  modeGimnaziu: $('#mode-gimnaziu'), modeLiceu: $('#mode-liceu'), reset: $('#reset-button'), resetDialog: $('#reset-dialog'),
  cancelReset: $('#cancel-reset'), confirmReset: $('#confirm-reset'),
  progress: $('#game-progress'), progressLabel: $('#progress-label'), progressPercent: $('#progress-percent'),
  dayBadge: $('#day-badge'), kicker: $('#card-kicker'), icon: $('#card-icon'),
  audience: $('#audience-pill'),
  retryDecision: $('#retry-decision'),
  gameTitle: $('#game-title'), story: $('#card-story'), options: $('#decision-options'),
  feedback: $('#feedback-panel'), feedbackTitle: $('#feedback-title'), feedbackMessage: $('#feedback-message'),
  feedbackDelta: $('#feedback-delta'), continueButton: $('#continue-button'),
  free: $('#free-amount'), needs: $('#needs-amount'), goal: $('#goal-amount'), wants: $('#wants-amount'),
  protected: $('#protected-amount'), meter: $('#budget-meter-fill'), meterTrack: $('.budget-meter'), budgetStatus: $('#budget-status'),
  outcomeTitle: $('#outcome-title'), outcomeDescription: $('#outcome-description'), outcomeStamp: $('#outcome-stamp'),
  resultTotal: $('#result-total'), resultFree: $('#result-free'), resultGoal: $('#result-goal'),
  resultProtected: $('#result-protected'), resultImpulse: $('#result-impulse'), log: $('#decision-log'),
  ruleForm: $('#rule-form'), ruleTarget: $('#rule-target'), ruleLeak: $('#rule-leak'), ruleShield: $('#rule-shield'),
  ruleStatus: $('#rule-save-status'), print: $('#print-button'), toast: $('#toast-region'), install: $('#install-button'),
  compareDay: $('#compare-day'), compareOption: $('#compare-option'), compareResult: $('#comparison-result'),
};

const storage = (() => { try { return window.localStorage; } catch { return null; } })();
let state = loadProgress(storage);
let resolving = false;
let installPrompt = null;
let clockInterval = null;
let expired = false;
let announcedSecond = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = new Set();
const numberMotion = new Map();

function finishNumbers() {
  for (const [node, { frame, target }] of numberMotion) {
    cancelAnimationFrame(frame);
    node.textContent = formatMoney(target);
  }
  numberMotion.clear();
}

function showAmount(node, target, animated) {
  const previous = Number(node.dataset.amount);
  node.dataset.amount = String(target);
  if (!animated || reducedMotion.matches || !Number.isFinite(previous) || previous === target) {
    node.textContent = formatMoney(target);
    return;
  }
  const started = performance.now();
  const entry = { target, frame: 0 };
  const tick = now => {
    const progress = Math.min(1, (now - started) / 720);
    const eased = 1 - (1 - progress) ** 3;
    node.textContent = formatMoney(Math.round(previous + (target - previous) * eased));
    if (progress < 1) entry.frame = requestAnimationFrame(tick);
    else numberMotion.delete(node);
  };
  numberMotion.set(node, entry);
  entry.frame = requestAnimationFrame(tick);
}

function clearMotion() {
  finishNumbers();
  for (const animation of motion) animation.cancel();
  motion.clear();
}

function animateView(node, frames, options) {
  if (!node?.animate) return;
  const animation = node.animate(frames, { easing: 'cubic-bezier(0.16, 1, 0.3, 1)', ...options });
  motion.add(animation);
  animation.finished.catch(() => {}).finally(() => {
    motion.delete(animation);
  });
}

// State and the decision clock update immediately; motion never gates a choice.
function changeSlide(update, kind = 'day') {
  clearMotion();
  const previousScreen = document.body.dataset.screen;
  const previousFree = Number(els.free.dataset.amount);
  update();
  const incoming = document.querySelector('.screen:not([hidden])');
  if (reducedMotion.matches) {
    animateView(incoming, [{ opacity: .85 }, { opacity: 1 }], { duration: 100 });
    return;
  }
  const coin = $('#scene-art img');
  if (kind === 'feedback') {
    // Feedback unfolds in place; the wallet and question keep their bearings.
    animateView(els.feedback, [{ opacity: 0, translate: '0 18px', scale: '.98' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: 520 });
    animateView($('#decision-card'), [{ opacity: 1 }, { opacity: .58 }], { duration: 420 });
    animateView($('#feedback-stamp'), [{ rotate: '-35deg', scale: '.6', opacity: 0 }, { rotate: '0deg', scale: '1', opacity: 1 }], { duration: 600 });
    const spent = state.free < previousFree;
    animateView(coin, spent
      ? [{ rotate: '0deg', translate: '0 0' }, { rotate: '-12deg', translate: '0 9px', offset: .35 }, { rotate: '3deg', translate: '0 -3px', offset: .7 }, { rotate: '0deg', translate: '0 0' }]
      : [{ rotate: '0deg', translate: '0 0' }, { rotate: '10deg', translate: '0 -22px', offset: .4 }, { rotate: '-4deg', translate: '0 -5px', offset: .75 }, { rotate: '0deg', translate: '0 0' }], { duration: 1050 });
    animateView(els.free, [{ color: spent ? 'var(--pink)' : 'var(--cobalt)' }, { color: 'var(--ink)' }], { duration: 900 });
  } else if (incoming === els.game) {
    const entrance = previousScreen !== 'game';
    const variant = entrance ? 'welcome' : ['drift', 'settle', 'turn'][state.day % 3];
    incoming.dataset.transition = variant;
    const frames = variant === 'welcome'
      ? [{ opacity: 0, scale: '.94', translate: '0 20px' }, { opacity: 1, scale: '1', translate: '0 0' }]
      : variant === 'drift'
        ? [{ opacity: 0, translate: '22px 6px' }, { opacity: 1, translate: '0 0' }]
        : variant === 'settle'
          ? [{ opacity: 0, scale: '.965', translate: '0 22px' }, { opacity: 1, scale: '1', translate: '0 0' }]
          : [{ opacity: 0, rotate: '-1.2deg', translate: '-16px 10px' }, { opacity: 1, rotate: '0deg', translate: '0 0' }];
    animateView($('#decision-card'), frames, { duration: 620 });
    animateView($('.progress-wrap'), [{ opacity: .5, translate: '0 -5px' }, { opacity: 1, translate: '0 0' }], { duration: 380 });
    if (entrance) animateView($('.game-hud'), [{ opacity: 0, translate: '0 -12px' }, { opacity: 1, translate: '0 0' }], { duration: 500 });
    // The coin rolls, hops or greets; each gesture has a soft landing.
    const coinFrames = variant === 'drift'
      ? [{ translate: '-35px 0', rotate: '-24deg', opacity: 0 }, { translate: '0 -8px', rotate: '5deg', opacity: 1, offset: .65 }, { translate: '0 0', rotate: '0deg', opacity: 1 }]
      : variant === 'settle'
        ? [{ translate: '0 25px', scale: '.9', opacity: 0 }, { translate: '0 -14px', scale: '1.02', opacity: 1, offset: .55 }, { translate: '0 0', scale: '1', opacity: 1 }]
        : [{ rotate: '-13deg', opacity: 0 }, { rotate: '9deg', opacity: 1, offset: .4 }, { rotate: '-4deg', opacity: 1, offset: .7 }, { rotate: '0deg', opacity: 1 }];
    animateView(coin, coinFrames, { duration: 1200 });
    els.options.querySelectorAll('.option-button').forEach((button, index) => {
      for (const content of button.children) animateView(content,
        [{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }],
        { duration: 400, delay: 100 + index * 65, fill: 'backwards' });
    });
    animateView($('.scene-ticket'), [{ scale: '.94', opacity: .4 }, { scale: '1', opacity: 1 }], { duration: 700 });
  } else if (incoming === els.summary) {
    animateView(incoming, [{ opacity: 0, scale: '.97' }, { opacity: 1, scale: '1' }], { duration: 650 });
    animateView(els.outcomeStamp, [{ scale: '1.15', rotate: '-5deg', opacity: 0 }, { scale: '1', rotate: '0deg', opacity: 1 }], { duration: 800, delay: 100, fill: 'backwards' });
  } else {
    animateView(incoming, [{ opacity: 0, translate: '0 -12px' }, { opacity: 1, translate: '0 0' }], { duration: 500 });
  }
}

reducedMotion.addEventListener('change', clearMotion);
document.addEventListener('visibilitychange', () => { if (document.hidden) clearMotion(); });
window.addEventListener('beforeprint', clearMotion);

function stopClock() {
  window.clearInterval(clockInterval);
  clockInterval = null;
}

function tickClock() {
  if (!state.clock || state.pendingFeedback || state.completed || !state.started) return;
  const left = secondsLeft(state.clock);
  $('#timer-value').textContent = `${left}s`;
  $('#timer-fill').style.width = `${left / state.clock.seconds * 100}%`;
  $('#decision-timer').classList.toggle('is-urgent', left <= 5);
  if ((left === 10 || left === 5) && announcedSecond !== left) {
    $('#timer-status').textContent = `Mai ai ${left} secunde.`;
    announcedSecond = left;
  }
  if (left === 0 && !expired) {
    expired = true;
    stopClock();
    els.game.classList.add('is-expired');
    els.options.querySelectorAll('button').forEach(button => { button.disabled = true; });
    $('#timer-status').textContent = 'Timpul a expirat. Bugetul este neschimbat. Poți reîncerca.';
    $('#timer-expired').hidden = false;
    if (!els.resetDialog.open) $('#retry-decision').focus({ preventScroll: false });
  }
}

function startClock() {
  stopClock();
  expired = false;
  els.game.classList.remove('is-expired');
  announcedSecond = null;
  $('#timer-expired').hidden = true;
  $('#timer-status').textContent = '';
  const clock = openClock(state);
  $('#decision-timer').hidden = !clock;
  if (!clock) return;
  state = { ...state, clock };
  persist();
  tickClock();
  if (!expired) clockInterval = window.setInterval(tickClock, 250);
}

function focusHeading(selector) {
  const heading = $(selector);
  if (!heading) return;
  heading.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => { heading.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); });
}

function showToast(message, critical = false) {
  els.toast.replaceChildren();
  const node = document.createElement('div');
  node.className = 'toast';
  node.textContent = message;
  els.toast.append(node);
  if (!critical) window.setTimeout(() => node.remove(), 3600);
}

function persist() {
  const saved = saveProgress(storage, state);
  if (!saved) showToast('Jocul continuă, dar progresul nu poate fi salvat pe acest dispozitiv.', true);
}

function setScreen(name) {
  stopClock();
  document.body.dataset.screen = name;
  els.intro.hidden = name !== 'intro';
  els.game.hidden = name !== 'game';
  els.summary.hidden = name !== 'summary';
}

function updateBudget(animated = false) {
  finishNumbers();
  const config = getModeConfig(state.mode);
  showAmount(els.free, state.free, animated);
  showAmount(els.needs, state.needsPaid, animated);
  showAmount(els.goal, state.goal, animated);
  showAmount(els.wants, state.spentWants, animated);
  showAmount(els.protected, state.protected, animated);
  const ratio = Math.max(0, Math.min(100, (state.free / config.free) * 100));
  els.meter.style.width = `${ratio}%`;
  els.meter.style.background = state.free < 0 ? '#b52e38' : state.free < config.tightThreshold ? '#7a6100' : '#267a61';
  els.meterTrack.setAttribute('aria-valuenow', String(Math.max(0, state.free)));
  els.meterTrack.setAttribute('aria-valuemax', String(config.free));
  els.meterTrack.setAttribute('aria-valuetext', `${formatMoney(state.free)} disponibili din ${formatMoney(config.free)}`);
  els.budgetStatus.textContent = state.free < 0 ? 'deficit' : state.free < config.tightThreshold ? 'atenție' : 'în plan';
}

function renderOption(option, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'option-button';
  button.dataset.optionId = option.id;
  const costLabel = option.cost < 0 ? `+${formatMoney(Math.abs(option.cost))}` : option.cost ? `−${formatMoney(option.cost)}` : option.goalTransfer ? `→ ${formatMoney(option.goalTransfer)} țintă` : '0 lei azi';
  const key = document.createElement('span');
  key.className = 'option-key';
  key.setAttribute('aria-hidden', 'true');
  key.textContent = ['A', 'B', 'C'][index];
  const copy = document.createElement('span');
  copy.className = 'option-copy';
  const title = document.createElement('strong');
  title.textContent = option.label;
  copy.append(title);
  const cost = document.createElement('span');
  cost.className = 'option-cost';
  cost.textContent = costLabel;
  button.append(key, copy, cost);
  button.addEventListener('click', () => choose(option));
  return button;
}

function renderGame() {
  setScreen('game');
  $('.budget-panel').open = false;
  els.game.classList.remove('has-feedback');
  els.game.classList.remove('is-expired');
  const days = getDays(state.mode, state.seed);
  els.feedback.hidden = true;
  els.options.hidden = false;
  const card = getResolvedCard(state);
  if (!card) return renderSummary();
  const current = card.day;
  $('#day-route').replaceChildren(...days.map((day) => {
    const item = document.createElement('li');
    item.className = day.day < current ? 'route-done' : day.day === current ? 'route-current' : '';
    if (day.day === current) item.setAttribute('aria-current', 'step');
    const number = document.createElement('span');
    number.textContent = day.day < current ? '✓' : String(day.day).padStart(2, '0');
    const label = document.createElement('span');
    label.textContent = `Ziua ${day.day}`;
    item.append(number, label);
    return item;
  }));
  els.progress.value = current;
  els.progress.max = days.length;
  els.progressLabel.textContent = `Ziua ${current} din ${days.length}`;
  els.progressPercent.textContent = `${Math.round((current / days.length) * 100)}%`;
  els.dayBadge.textContent = `ZIUA ${current}`;
  const chapter = current <= 7 ? 'ÎȚI SETEZI RITMUL' : current <= 14 ? 'PUȚIN, DAR REPETAT' : current <= 21 ? 'ALEGERILE SE ÎNTORC' : current <= 28 ? 'PRESIUNE ȘI NEPREVĂZUT' : 'ÎNCHIZI LUNA';
  $('#chapter-label').textContent = chapter;
  els.audience.textContent = getModeConfig(state.mode).label.toUpperCase();
  els.kicker.textContent = card.kicker;
  els.icon.textContent = card.emoji;
  $('#scene-emoji').textContent = card.emoji;
  $('#scene-label').textContent = card.title;
  $('#scene-art').dataset.scene = card.id;
  els.gameTitle.textContent = card.title;
  els.story.textContent = card.story;
  els.options.replaceChildren(...card.options.map(renderOption));
  updateBudget();
  if (state.pendingFeedback) {
    const option = card.options.find((item) => item.id === state.pendingFeedback);
    if (option) return showFeedback(option, false);
  }
  startClock();
  if (!expired) focusHeading('#game-title');
}

function showFeedback(option, shouldFocus = true) {
  stopClock();
  $('#decision-timer').hidden = true;
  $('#timer-expired').hidden = true;
  els.options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
  els.options.hidden = true;
  els.feedback.hidden = false;
  els.game.classList.add('has-feedback');
  els.feedbackTitle.textContent = option.short;
  els.feedbackMessage.textContent = option.message;
  const parts = [];
  if (option.category === 'want' || option.category === 'need') parts.push(`Bani liberi: -${formatMoney(option.cost)}`);
  if (option.category === 'goal') parts.push(`Țintă: -${formatMoney(option.cost)}`);
  if (option.category === 'income') parts.push(`Bani liberi: +${formatMoney(Math.abs(option.cost))}`);
  if (option.goalTransfer) parts.push(`Mutat spre țintă: ${formatMoney(Math.min(Math.max(0, state.free + option.goalTransfer), option.goalTransfer))}`);
  if (option.protected) parts.push(`Bani protejați: +${formatMoney(option.protected)}`);
  if (!parts.length) parts.push('Bugetul nu se schimbă azi.');
  els.feedbackDelta.textContent = parts.join(' · ');
  els.continueButton.textContent = state.completed ? 'Văd rezultatul' : `Trec la ziua ${state.day + 1}`;
  updateBudget(shouldFocus);
  if (shouldFocus) requestAnimationFrame(() => { els.feedback.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }); });
}

function choose(option) {
  if (resolving || state.pendingFeedback || expired) return;
  if (state.mode === 'liceu' && state.clock && secondsLeft(state.clock) === 0) { tickClock(); return; }
  stopClock();
  resolving = true;
  const next = applyDecision(state, option.id);
  if (next === state) { resolving = false; return; }
  state = next;
  persist();
  changeSlide(() => showFeedback(option), 'feedback');
  resolving = false;
}

function renderSummary() {
  setScreen('summary');
  const days = getDays(state.mode, state.seed);
  const outcome = getOutcome(state);
  els.outcomeTitle.textContent = outcome.title.replace('Buget ', '').toUpperCase();
  els.outcomeDescription.textContent = outcome.description;
  els.outcomeStamp.style.background = outcome.status === 'deficitar' ? 'var(--coral)' : outcome.status === 'tensionat' ? 'var(--highlight)' : 'var(--mint)';
  els.resultTotal.textContent = formatMoney(state.free + state.goal);
  els.resultFree.textContent = formatMoney(state.free);
  els.resultGoal.textContent = formatMoney(state.goal);
  els.resultProtected.textContent = formatMoney(state.protected);
  els.resultImpulse.textContent = outcome.impulse;
  els.log.replaceChildren(...state.decisions.map((decision) => {
    const card = days.find((item) => item.id === decision.cardId);
    const item = document.createElement('li');
    for (const value of [`Ziua ${decision.day}`, card?.title ?? 'Alegere', decision.label]) {
      const span = document.createElement('span');
      span.textContent = value;
      item.append(span);
    }
    return item;
  }));
  els.ruleTarget.value = state.rule.target;
  els.ruleLeak.value = state.rule.leak;
  els.ruleShield.value = state.rule.shield;
  renderComparison();
  focusHeading('#summary-title');
}

function renderComparison() {
  els.compareDay.replaceChildren(...state.decisions.map((decision, index) => {
    const item = document.createElement('option');
    item.value = String(index);
    item.textContent = `Ziua ${index + 1} · ${getDays(state.mode, state.seed)[index].title}`;
    return item;
  }));
  const updateOptions = () => {
    const index = Number(els.compareDay.value || 0);
    const original = state.decisions[index];
    const current = getDecisionCard(state, index);
    if (!current) return;
    els.compareOption.replaceChildren(...current.options.filter((item) => item.id !== original.optionId).map((choice) => {
      const node = document.createElement('option');
      node.value = choice.id;
      node.textContent = choice.label;
      return node;
    }));
    updateComparison();
  };
  const updateComparison = () => {
    const index = Number(els.compareDay.value || 0);
    const alternative = compareDecision(state, index, els.compareOption.value);
    if (!alternative) { els.compareResult.textContent = 'Alege o alternativă pentru comparație.'; return; }
    const moneyDelta = (alternative.free + alternative.goal) - (state.free + state.goal);
    const sign = moneyDelta > 0 ? '+' : '';
    const result = getOutcome(alternative);
    els.compareResult.textContent = `Cu această alegere ai fi încheiat cu ${formatMoney(alternative.free + alternative.goal)} (${sign}${formatMoney(moneyDelta)} față de traseul tău), iar bugetul ar fi fost ${result.status}.`;
  };
  els.compareDay.onchange = updateOptions;
  els.compareOption.onchange = updateComparison;
  updateOptions();
}

function render() {
  if (!state.started) { setScreen('intro'); return; }
  if (state.pendingFeedback) { renderGame(); return; }
  if (state.completed) { renderSummary(); return; }
  renderGame();
}

function startGame(mode) {
  if (state.started) return;
  const random = new Uint32Array(1);
  crypto.getRandomValues(random);
  state = { ...createInitialState(mode, random[0] || 1), started: true, extraTime: $('#extra-time').checked };
  persist();
  changeSlide(renderGame);
}

function resetGame() {
  clearProgress(storage);
  state = createInitialState();
  els.resetDialog.close();
  changeSlide(() => setScreen('intro'));
  window.scrollTo({ top: 0, behavior: 'auto' });
  focusHeading('#intro-title');
}

function validateRuleField(input) {
  const error = $(`#${input.id.replace('rule-', '')}-error`);
  const valid = input.value.trim().length >= 3;
  input.setAttribute('aria-invalid', String(!valid));
  error.textContent = valid ? '' : 'Scrie cel puțin 3 caractere ca regula să poată fi folosită.';
  error.hidden = valid;
  return valid;
}

function saveRule(event) {
  event.preventDefault();
  const fields = [els.ruleTarget, els.ruleLeak, els.ruleShield];
  const results = fields.map(validateRuleField);
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();
    els.ruleStatus.textContent = 'Completează cele trei părți ale regulii.';
    els.ruleStatus.classList.add('is-error');
    return;
  }
  state = { ...state, rule: { target: els.ruleTarget.value.trim(), leak: els.ruleLeak.value.trim(), shield: els.ruleShield.value.trim() } };
  persist();
  els.ruleStatus.textContent = 'Regula ta este salvată pe acest dispozitiv.';
  els.ruleStatus.classList.remove('is-error');
}

els.modeGimnaziu.addEventListener('click', () => startGame('gimnaziu'));
els.retryDecision.addEventListener('click', () => {
  if (!expired || state.pendingFeedback || state.completed) return;
  state = { ...state, clock: null };
  changeSlide(renderGame);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) tickClock(); });
window.addEventListener('pageshow', () => tickClock());
els.modeLiceu.addEventListener('click', () => startGame('liceu'));
els.continueButton.addEventListener('click', () => {
  if (!state.pendingFeedback) return;
  state = continueAfterFeedback(state);
  persist();
  changeSlide(() => state.completed ? renderSummary() : renderGame());
});
els.reset.addEventListener('click', () => els.resetDialog.showModal());
els.confirmReset.addEventListener('click', (event) => { event.preventDefault(); resetGame(); });
els.ruleForm.addEventListener('submit', saveRule);
[els.ruleTarget, els.ruleLeak, els.ruleShield].forEach((input) => input.addEventListener('input', () => {
  if (input.getAttribute('aria-invalid') === 'true') validateRuleField(input);
}));
els.print.addEventListener('click', () => window.print());

[els.modeGimnaziu, els.modeLiceu, els.reset, els.continueButton, els.print, els.cancelReset, els.confirmReset, els.retryDecision].forEach((button) => { button.disabled = false; });

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  els.install.hidden = false;
  els.install.disabled = false;
});
els.install.addEventListener('click', async () => {
  if (!installPrompt) return;
  await installPrompt['prompt']();
  installPrompt = null;
  els.install.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

render();
