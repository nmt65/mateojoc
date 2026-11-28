import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2] || 'playwright');
const browser = await chromium.launch({ headless: true, executablePath: process.argv[3] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await mkdir('artifacts', { recursive: true });
try {
  await page.goto('http://127.0.0.1:4173');
  await page.locator('#mode-liceu').waitFor({ state: 'visible' });
  await page.screenshot({ path: 'artifacts/start-desktop.png', fullPage: true });
  await page.locator('#mode-liceu').click();
  await page.locator('#decision-timer').waitFor({ state: 'visible' });
  await page.screenshot({ path: 'artifacts/liceu-desktop.png', fullPage: true });
  await page.waitForTimeout(1200);
  const before = Number((await page.locator('#timer-value').innerText()).replace('s',''));
  assert.ok(before < 20 && before > 0);
  await page.reload();
  const after = Number((await page.locator('#timer-value').innerText()).replace('s',''));
  assert.ok(after <= before, 'reload must not restart clock');
  await page.locator('#retry-decision').waitFor({ state: 'visible', timeout: 23000 });
  assert.equal(await page.locator('.option-button:disabled').count(), 3);
  assert.equal((await page.locator('#progress-label').innerText()).toLowerCase(), 'ziua 1 din 30');
  await page.locator('#retry-decision').click();
  await page.locator('.option-button').first().click();
  assert.equal(await page.locator('#decision-timer').isVisible(), false);
  await page.reload();
  assert.equal(await page.locator('#feedback-panel').isVisible(), true);
  assert.equal(await page.locator('#decision-timer').isVisible(), false);
  for (let i=1; i<30; i++) {
    await page.locator('#continue-button').click();
    await page.locator('.option-button').nth(1).click();
  }
  await page.locator('#continue-button').click();
  await page.locator('#summary-screen').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#decision-log li').count(), 30);
  await page.screenshot({ path: 'artifacts/summary-desktop.png', fullPage: true });
  await page.locator('#reset-button').click();
  await page.locator('#confirm-reset').click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'artifacts/start-mobile.png', fullPage: true });
  await page.locator('#mode-gimnaziu').click();
  assert.equal(await page.locator('#decision-timer').isVisible(), false);
  await page.screenshot({ path: 'artifacts/game-mobile.png', fullPage: true });
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'horizontal overflow at '+width);
  }
  await page.locator('#reset-button').click();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#reset-dialog').isVisible(), false);
  await page.locator('#reset-button').click();
  await page.locator('#confirm-reset').click();
  await page.locator('.play-settings summary').click();
  await page.locator('#extra-time').check();
  await page.locator('#mode-liceu').click();
  assert.ok(Number((await page.locator('#timer-value').innerText()).replace('s','')) > 190);
  assert.deepEqual(errors, []);
  console.log('Browser checks passed: real countdown, reload, expiry, retry, 30-day completion, reset, junior, extra time, four widths, no page errors.');
} finally { await browser.close(); }
