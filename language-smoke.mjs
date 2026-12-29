import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const base = (process.env.TEST_URL || 'http://localhost:4321/').replace(/\/?$/, '/');
const pathFor = (locale, page = '') =>
  new URL(base + (locale === 'en' ? '' : locale + '/') + page).pathname;
try {
  // Every localized prize section must supply its own copy and retain its locale on links.
  for (const locale of ['en', 'kk', 'ru', 'hy', 'be', 'ky']) {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(base + (locale === 'en' ? '' : locale + '/'));
    const prizes = page.locator('#prizes');
    assert.equal(await prizes.locator('.prize-card').count(), 5);
    const text = await prizes.innerText();
    assert.doesNotMatch(text, /[?]{2,}/, locale + ': corrupted prize translation');
    if (locale !== 'en') {
      assert.doesNotMatch(
        text,
        /Weekly competition prizes|Your effort|Competition rules|[1-5](?:st|nd|rd|th) place|Champion Box|Power Box|Strength Box|Wellness Box|Starter Box/,
      );
      assert.doesNotMatch(await prizes.locator('img').first().getAttribute('alt'), /Champion Box/);
    }
    const href = await prizes.locator('.prizes-rules').getAttribute('href');
    assert.equal(href, pathFor(locale, 'legal/weekly-competition/'));
    assert.equal((await page.request.get(new URL(href, base).href)).status(), 200);
    await context.close();
  }
  for (const [browserLocale, expected] of [
    ['kk-KZ', 'kk'],
    ['ru-RU', 'ru'],
    ['hy-AM', 'hy'],
    ['be-BY', 'be'],
    ['ky-KG', 'ky'],
    ['en-GB', 'en'],
    ['en-KZ', 'en'],
    ['ru-KG', 'ru'],
    ['et-EE', 'en'],
    ['fr-FR', 'en'],
  ]) {
    const context = await browser.newContext({ locale: browserLocale });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(base + '?source=browser#faq', { waitUntil: 'networkidle' });
    await page.waitForURL((url) => url.pathname === pathFor(expected));
    assert.equal(await page.locator('html').getAttribute('lang'), expected);
    assert.equal(new URL(page.url()).search, '?source=browser');
    assert.equal(new URL(page.url()).hash, '#faq');
    assert.deepEqual(errors, []);
    await context.close();
  }
  // Unsupported PRIMARY language must default to English, even with Russian second.
  const ordered = await browser.newContext({ locale: 'et-EE' });
  await ordered.addInitScript(() =>
    Object.defineProperty(navigator, 'languages', { get: () => ['et-EE', 'ru-RU'] }),
  );
  const orderedPage = await ordered.newPage();
  await orderedPage.goto(base, { waitUntil: 'networkidle' });
  assert.equal(await orderedPage.locator('html').getAttribute('lang'), 'en');
  await ordered.close();

  const context = await browser.newContext({ locale: 'kk-KZ' });
  const page = await context.newPage();
  for (const info of ['privacy/', 'terms/']) {
    await page.goto(base + info, { waitUntil: 'networkidle' });
    const target = pathFor('kk', 'legal/' + (info === 'privacy/' ? 'privacy' : 'terms-of-use'));
    await page.waitForURL((url) => url.pathname.replace(/\/$/, '') === target);
    assert.equal(await page.locator('html').getAttribute('lang'), 'kk');
  }
  // Shared, explicitly localized URLs take priority over the browser language.
  await page.goto(base + 'ru/', { waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
  await page.locator('.language-picker summary').click();
  await page.locator('[data-language-option][lang="en"]').click();
  await page.waitForURL((url) => url.pathname === pathFor('en'));
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.goto(base, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.locator('.language-picker summary').click();
  await page.locator('[data-language-option][lang="hy"]').click();
  await page.waitForURL((url) => url.pathname === pathFor('hy'));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForURL((url) => url.pathname === pathFor('hy'));
  assert.equal(await page.locator('html').getAttribute('lang'), 'hy');
  await page.goto(base + '?lang=en', { waitUntil: 'networkidle' });
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.goto(base + '404.html', { waitUntil: 'networkidle' });
  assert.equal(new URL(page.url()).pathname, new URL(base + '404.html').pathname);
  await context.close();

  const blocked = await browser.newContext({ locale: 'kk-KZ' });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('Storage unavailable');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Storage unavailable');
    };
  });
  const blockedPage = await blocked.newPage();
  const errors = [];
  blockedPage.on('pageerror', (error) => errors.push(error.message));
  await blockedPage.goto(base, { waitUntil: 'networkidle' });
  await blockedPage.waitForURL((url) => url.pathname === pathFor('kk'));
  await blockedPage.locator('.language-picker summary').click();
  await blockedPage.locator('[data-language-option][lang="en"]').click();
  await blockedPage.waitForURL(
    (url) => url.pathname === pathFor('en') && url.searchParams.get('lang') === 'en',
  );
  await blockedPage.reload({ waitUntil: 'networkidle' });
  assert.equal(await blockedPage.locator('html').getAttribute('lang'), 'en');
  assert.deepEqual(errors, []);
  await blocked.close();
  console.log(
    'Browser languages, English fallback, manual preferences, shared URLs and blocked storage OK',
  );
} finally {
  await browser.close();
}
