import { applyDecision, continueAfterFeedback, createInitialState, getDays, getModeConfig, getOutcome } from './game-engine.js';
import { clearProgress, loadProgress, saveProgress } from './storage.js';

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
};

const storage = (() => { try { return window.localStorage; } catch { return null; } })();
let state = loadProgress(storage);
let resolving = false;
let installPrompt = null;

function focusHeading(selector) {
  const heading = $(selector);
  if (!heading) return;
  heading.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => heading.focus({ preventScroll: false }));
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
  if (!saved) showToast('Jocul continua, dar progresul nu poate fi salvat pe acest dispozitiv.', true);
}

function setScreen(name) {
  els.intro.hidden = name !== 'intro';
  els.game.hidden = name !== 'game';
  els.summary.hidden = name !== 'summary';
}

function updateBudget() {
  const config = getModeConfig(state.mode);
  els.free.textContent = formatMoney(state.free);
  els.needs.textContent = formatMoney(state.needsPaid);
  els.goal.textContent = formatMoney(state.goal);
  els.wants.textContent = formatMoney(state.spentWants);
  els.protected.textContent = formatMoney(state.protected);
  const ratio = Math.max(0, Math.min(100, (state.free / config.free) * 100));
  els.meter.style.width = `${ratio}%`;
  els.meter.style.background = state.free < 0 ? '#b52e38' : state.free < 150 ? '#7a6100' : '#267a61';
  els.meterTrack.setAttribute('aria-valuenow', String(Math.max(0, state.free)));
  els.meterTrack.setAttribute('aria-valuemax', String(config.free));
  els.meterTrack.setAttribute('aria-valuetext', `${formatMoney(state.free)} disponibili din ${formatMoney(config.free)}`);
  els.budgetStatus.textContent = state.free < 0 ? 'deficit' : state.free < config.tightThreshold ? 'aten?ie' : '�n plan';
}

function renderOption(option, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'option-button';
  button.dataset.optionId = option.id;
  const costLabel = option.cost ? `-${formatMoney(option.cost)}` : '0 lei azi';
  const key = document.createElement('span');
  key.className = 'option-key';
  key.setAttribute('aria-hidden', 'true');
  key.textContent = String(index + 1);
  const copy = document.createElement('span');
  copy.className = 'option-copy';
  const title = document.createElement('strong');
  title.textContent = option.short;
  const label = document.createElement('span');
  label.textContent = option.label;
  copy.append(title, label);
  const cost = document.createElement('span');
  cost.className = 'option-cost';
  cost.textContent = costLabel;
  button.append(key, copy, cost);
  button.addEventListener('click', () => choose(option));
  return button;
}

function renderGame() {
  setScreen('game');
  const days = getDays(state.mode);
  els.feedback.hidden = true;
  els.options.hidden = false;
  const card = state.pendingFeedback ? days[state.day - 1] : days[state.day];
  if (!card) return renderSummary();
  const current = card.day;
  els.progress.value = current;
  els.progress.max = days.length;
  els.progressLabel.textContent = `Ziua ${current} din ${days.length}`;
  els.progressPercent.textContent = `${Math.round((current / days.length) * 100)}%`;
  els.dayBadge.textContent = `ZIUA ${current}`;
  els.audience.textContent = getModeConfig(state.mode).label.toUpperCase();
  els.kicker.textContent = card.kicker;
  els.icon.textContent = card.emoji;
  els.gameTitle.textContent = card.title;
  els.story.textContent = card.story;
  els.options.replaceChildren(...card.options.map(renderOption));
  updateBudget();
  if (state.pendingFeedback) {
    const option = card.options.find((item) => item.id === state.pendingFeedback);
    if (option) return showFeedback(option, false);
  }
  focusHeading('#game-title');
}

function showFeedback(option, shouldFocus = true) {
  els.options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
  els.options.hidden = true;
  els.feedback.hidden = false;
  els.feedbackTitle.textContent = option.short;
  els.feedbackMessage.textContent = option.message;
  const parts = [];
  if (option.category === 'want' || option.category === 'need') parts.push(`Bani liberi: -${formatMoney(option.cost)}`);
  if (option.category === 'goal') parts.push(`?inta: -${formatMoney(option.cost)}`);
  if (option.protected) parts.push(`Bani proteja?i: +${formatMoney(option.protected)}`);
  if (!parts.length) parts.push('Bugetul nu se schimba azi.');
  els.feedbackDelta.textContent = parts.join(' � ');
  els.continueButton.textContent = state.completed ? 'Vad rezultatul' : `Trec la ziua ${state.day + 1}`;
  updateBudget();
  if (shouldFocus) requestAnimationFrame(() => els.feedback.focus({ preventScroll: false }));
}

function choose(option) {
  if (resolving) return;
  resolving = true;
  const next = applyDecision(state, option.id);
  if (next === state) { resolving = false; return; }
  state = next;
  persist();
  showFeedback(option);
  resolving = false;
}

function renderSummary() {
  setScreen('summary');
  const days = getDays(state.mode);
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
  focusHeading('#summary-title');
}

function render() {
  if (!state.started) { setScreen('intro'); return; }
  if (state.pendingFeedback) { renderGame(); return; }
  if (state.completed) { renderSummary(); return; }
  renderGame();
}

function startGame(mode) {
  state = { ...createInitialState(mode), started: true };
  persist();
  renderGame();
}

function resetGame() {
  clearProgress(storage);
  state = createInitialState();
  els.resetDialog.close();
  setScreen('intro');
  window.scrollTo({ top: 0, behavior: 'auto' });
  focusHeading('#intro-title');
  showToast('Jocul a fost reluat de la �nceput.');
}

function validateRuleField(input) {
  const error = $(`#${input.id.replace('rule-', '')}-error`);
  const valid = input.value.trim().length >= 3;
  input.setAttribute('aria-invalid', String(!valid));
  error.textContent = valid ? '' : 'Scrie cel pu?in 3 caractere ca regula sa poata fi folosita.';
  error.hidden = valid;
  return valid;
}

function saveRule(event) {
  event.preventDefault();
  const fields = [els.ruleTarget, els.ruleLeak, els.ruleShield];
  const results = fields.map(validateRuleField);
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();
    els.ruleStatus.textContent = 'Completeaza cele trei par?i ale regulii.';
    els.ruleStatus.classList.add('is-error');
    return;
  }
  state = { ...state, rule: { target: els.ruleTarget.value.trim(), leak: els.ruleLeak.value.trim(), shield: els.ruleShield.value.trim() } };
  persist();
  els.ruleStatus.textContent = 'Regula ta este salvata pe acest dispozitiv.';
  els.ruleStatus.classList.remove('is-error');
}

els.modeGimnaziu.addEventListener('click', () => startGame('gimnaziu'));
els.modeLiceu.addEventListener('click', () => startGame('liceu'));
els.continueButton.addEventListener('click', () => {
  state = continueAfterFeedback(state);
  persist();
  state.completed ? renderSummary() : renderGame();
});
els.reset.addEventListener('click', () => els.resetDialog.showModal());
els.confirmReset.addEventListener('click', (event) => { event.preventDefault(); resetGame(); });
els.ruleForm.addEventListener('submit', saveRule);
[els.ruleTarget, els.ruleLeak, els.ruleShield].forEach((input) => input.addEventListener('input', () => {
  if (input.getAttribute('aria-invalid') === 'true') validateRuleField(input);
}));
els.print.addEventListener('click', () => window.print());

[els.modeGimnaziu, els.modeLiceu, els.reset, els.continueButton, els.print, els.cancelReset, els.confirmReset].forEach((button) => { button.disabled = false; });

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

