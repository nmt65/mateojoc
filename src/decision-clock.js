export const DECISION_SECONDS = 20;

export function openClock(state, now = Date.now()) {
  if (state.mode !== 'liceu' || !state.started || state.completed || state.pendingFeedback) return null;
  const seconds = state.extraTime ? DECISION_SECONDS * 10 : DECISION_SECONDS;
  const old = state.clock;
  if (old && old.day === state.day && Number.isFinite(old.deadline) && old.seconds === seconds) return old;
  return { day: state.day, deadline: now + seconds * 1000, seconds };
}

export function secondsLeft(clock, now = Date.now()) {
  return clock ? Math.max(0, Math.min(clock.seconds, Math.ceil((clock.deadline - now) / 1000))) : 0;
}
