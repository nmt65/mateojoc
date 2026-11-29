import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright');
const browser = await chromium.launch({ headless: true, executablePath: process.argv[3] });
await mkdir('artifacts/motion', { recursive: true });
try {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion, serviceWorkers: 'block' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:4173');
    await page.locator('#mode-gimnaziu').click();
    await page.evaluate(() => document.querySelector('#mode-gimnaziu').click());
    assert.match(await page.locator('#progress-label').textContent(), /Ziua 1 din 30/);
    const animations = await page.evaluate(() => document.getAnimations().map(animation => animation.effect.getKeyframes()));
    assert.ok(animations.length > 0, 'navigation has visible feedback');
    if (reducedMotion === 'reduce') {
      assert.equal(await page.locator('.slide-outgoing').count(), 0);
      assert.ok(animations.flat().every(frame => !frame.translate && !frame.rotate && !frame.scale), 'reduced motion has no spatial movement');
    } else {
      assert.equal(await page.locator('.slide-outgoing').count(), 1);
      assert.equal(await page.locator('.slide-outgoing [id]').count(), 0);
      assert.equal(await page.locator('.slide-outgoing').getAttribute('aria-hidden'), 'true');
    }
    await page.waitForTimeout(550);
    await page.screenshot({ path: `artifacts/motion/phone-${reducedMotion}.png`, fullPage: true });
    // Complete the entire month, including rapid duplicate continuation events.
    for (let day = 1; day <= 30; day++) {
      await page.locator('.option-button').first().click();
      await page.locator('#feedback-panel').waitFor({ state: 'visible' });
      await page.evaluate(() => {
        const next = document.querySelector('#continue-button');
        next.click(); next.click();
      });
      if (day < 30) assert.match(await page.locator('#progress-label').textContent(), new RegExp(`Ziua ${day + 1} din 30`));
    }
    await page.locator('#summary-screen').waitFor({ state: 'visible' });
    await page.waitForTimeout(550);
    assert.equal(await page.locator('.slide-outgoing').count(), 0, 'snapshots are removed');
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0, 'animations settle');
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    }
    await page.locator('#reset-button').click();
    await page.locator('#confirm-reset').click();
    await page.locator('#intro-screen').waitFor({ state: 'visible' });
    await page.locator('#mode-liceu').click();
    await page.waitForTimeout(1100);
    assert.ok(Number((await page.locator('#timer-value').textContent()).replace('s', '')) < 20, 'clock runs during navigation');
    await page.reload();
    assert.ok(Number((await page.locator('#timer-value').textContent()).replace('s', '')) < 20, 'reload preserves deadline');
    await page.locator('.option-button').first().click();
    await page.reload();
    await page.locator('#feedback-panel').waitFor({ state: 'visible' });
    await page.locator('#continue-button').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(550);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'game-title');
    assert.deepEqual(errors, []);
    console.log(`${reducedMotion}: full month, rapid clicks, cleanup, reset, clock, reload, keyboard and responsive checks passed`);
    await context.close();
  }
} finally { await browser.close(); }
