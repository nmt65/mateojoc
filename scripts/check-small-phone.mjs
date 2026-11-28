import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.argv[3]});
try {
  const page=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
  await page.goto('http://127.0.0.1:4173');
  const home=await page.locator('#mode-gimnaziu').boundingBox();
  assert.ok(home.y+home.height<=568,'both home mode buttons visible on a small phone');
  await page.locator('#mode-liceu').click();
  let maxBottom=0;
  for(let day=1;day<=7;day++) {
    const box=await page.locator('.option-button').last().boundingBox();
    maxBottom=Math.max(maxBottom,box.y+box.height);
    assert.ok(box.y+box.height<=568,'day '+day+' last option is below the phone viewport: '+(box.y+box.height));
    assert.equal(await page.locator('.budget-panel').getAttribute('open'),null);
    if(day===1) await page.screenshot({path:'artifacts/fixed-small-phone.png',fullPage:true});
    await page.locator('.wallet-summary').click();
    await page.locator('.option-button').nth(1).click();
    await page.locator('#continue-button').click();
  }
  await page.locator('#reset-button').click();await page.locator('#confirm-reset').click();
  await page.locator('#mode-liceu').click();
  // Advance the saved deadline only in this isolated browser to test restored expiry.
  await page.evaluate(()=>{const key='luna-ta-progress';const s=JSON.parse(localStorage.getItem(key));s.clock.deadline=Date.now()-1000;localStorage.setItem(key,JSON.stringify(s));});
  await page.reload();
  const retry=await page.locator('#retry-decision').boundingBox();
  assert.ok(retry.y>=0&&retry.y+retry.height<=568,'retry is fully visible after restored expiration');
  assert.equal(await page.locator('#decision-options').isVisible(),false);
  await page.screenshot({path:'artifacts/fixed-expiry.png',fullPage:true});
  console.log('Small phone passed: both start modes, all 7 days visible, wallet closes, expired retry visible. Maximum answer bottom '+maxBottom.toFixed(1)+'px.');
} finally {await browser.close();}
