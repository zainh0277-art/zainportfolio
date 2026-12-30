import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.CHECK_URL || 'http://127.0.0.1:4173';
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  // Wait for the static server; CI starts it in the background.
  for (let attempt = 0; ; attempt++) {
    try { await page.goto(url); break; }
    catch (error) { if (attempt >= 30) throw error; await new Promise(resolve => setTimeout(resolve, 200)); }
  }

  for (const [width, height] of [[320, 900], [375, 900], [667, 375], [768, 900], [1024, 900], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(pageWidth <= width, `Page is ${pageWidth}px wide at ${width}px`);
    assert.equal(await page.locator('h1').count(), 1);

    // Company panel: each measure changes the reading.
    await page.getByRole('button', { name: 'Net margin', exact: true }).click();
    await page.getByRole('button', { name: /2022$/ }).click();
    assert.match(await page.locator('.panel .readout').innerText(), /18\.3% of its revenue as profit in 2022/);

    // Risk chart: choosing a company changes the reading.
    await page.getByRole('button', { name: /^Intel: return/ }).focus();
    assert.match(await page.locator('.risk .readout').innerText(), /Intel returned −3\.9% a year/);

    // Every screen opens larger and closes again.
    for (const shots of await page.locator('.shots').all()) {
      for (const tab of await shots.locator('.shot-tabs button').all()) {
        await tab.click();
        await shots.locator('.shot-main').click();
        const picture = shots.locator('dialog img');
        await picture.waitFor();
        await picture.evaluate(img => img.decode());
        await shots.getByRole('button', { name: 'Close' }).click();
        assert.equal(await shots.locator('dialog').evaluate(d => d.open), false);
      }
    }

    const form = page.locator('form');
    assert.equal(await form.getAttribute('method'), 'POST');
    assert.equal(await form.getAttribute('action'), 'https://formsubmit.co/zainh0277@gmail.com');
    await page.getByLabel('Your name', { exact: true }).fill('Validation test');
    await page.getByLabel('Your email', { exact: true }).fill('invalid-email');
    await page.getByLabel('Message', { exact: true }).fill('Browser check only, nothing is sent.');
    assert.equal(await form.evaluate(f => f.checkValidity()), false);
    await page.getByLabel('Your email', { exact: true }).fill('test@example.com');
    assert.equal(await form.evaluate(f => f.checkValidity()), true);
    console.log(`PASS ${width}x${height}`);
  }

  // Every link inside the site leads somewhere.
  for (const href of await page.locator('a[href^="#"]').evaluateAll(all => all.map(a => a.getAttribute('href')))) {
    assert.equal(await page.locator(href).count(), 1, `Missing target ${href}`);
  }
  const cv = await page.request.get(new URL('/Zain_Hassan_CV.pdf', url).href);
  assert.equal(cv.status(), 200);
  assert.deepEqual(errors, []);
  console.log('PASS links, CV and script errors');
} finally {
  await browser.close();
}
