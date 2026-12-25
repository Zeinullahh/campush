import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
const base = (process.env.TEST_URL || 'http://localhost:4321/').replace(/\/?$/, '/');
const languages = ['en', 'kk', 'ru', 'hy', 'be', 'ky', 'es', 'pt', 'it', 'ja', 'ko', 'de', 'ar', 'tr', 'pl', 'ms', 'id'];
const home = (language) => base + (language === 'en' ? '' : language + '/');
try {
  for (const language of languages) {
    for (const width of [1440, 390, 320, 768, 900]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      await page.goto(home(language), { waitUntil: 'networkidle' });
      assert.equal(await page.locator('html').getAttribute('lang'), language);
      await page.evaluate(() => document.fonts.ready);
      if (process.env.SHOTS) await page.screenshot({ path: language + '-' + width + '.png' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const assertHeader = async () => {
        const invalid = await page
          .locator('header .brand, header .header-get:visible, header .icon-control:visible')
          .evaluateAll((nodes) => {
            const header = document.querySelector('header').getBoundingClientRect();
            const rects = nodes.map((node) => ({
              name: node.className,
              rect: node.getBoundingClientRect(),
            }));
            return rects
              .filter(
                ({ rect }, i) =>
                  rect.left < header.left - 1 ||
                  rect.right > header.right + 1 ||
                  rect.top < header.top ||
                  rect.bottom > header.bottom ||
                  rects.some(
                    ({ rect: other }, j) =>
                      j !== i &&
                      rect.left < other.right - 1 &&
                      rect.right > other.left + 1 &&
                      rect.top < other.bottom &&
                      rect.bottom > other.top,
                  ),
              )
              .map(({ name }) => name);
          });
        assert.deepEqual(invalid, [], `${language} ${width}: header controls must fit on one line`);
      };
      await assertHeader();
      for (const theme of ['dark', 'light']) {
        if ((await page.locator('html').getAttribute('data-theme')) !== theme)
          await page.locator('[data-theme-toggle]').click();
        // The theme switch may animate through a view transition; wait for it to settle.
        await page.waitForFunction(
          (expected) => document.documentElement.dataset.theme === expected,
          theme,
        );
        assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        await assertHeader();
      }
      const clipped = await page
        .locator('h1, h2, .btn, .cards span')
        .evaluateAll((nodes) =>
          nodes
            .filter((node) => node.scrollWidth > node.clientWidth + 2)
            .map((node) => node.textContent.trim()),
        );
      assert.deepEqual(clipped, [], `${language} ${width}: clipped text`);
      await page.locator('.language-picker summary').click();
      assert.equal(await page.locator('.language-options a:visible').count(), languages.length);
      const panel = await page.locator('.language-panel').boundingBox();
      assert.ok(
        panel.x >= 0 && panel.x + panel.width <= width,
        'Language dropdown must fit the viewport',
      );
      await page.locator('.language-picker summary').click();
      if (await page.locator('#menu').isVisible()) {
        await page.locator('#menu').click();
        assert.equal(await page.locator('#menu').getAttribute('aria-expanded'), 'true');
        assert.equal(await page.locator('#nav a:visible').count(), 4);
        await page.keyboard.press('Escape');
      }
      await page.locator('[data-game]').first().click({ timeout: 3500 });
      await page.locator('dialog[open] [data-get]').click({ timeout: 3500 });
      await page.keyboard.press('Escape');
      await page.locator('.step').last().click();
      await page.click('#toggle');
      await page.click('.next');
      await page.click('#faq summary >> nth=0');
      assert.deepEqual(errors, []);
      console.log(language, width, 'OK');
      await page.close();
    }
  }
  const pageWithScripts = await browser.newPage({
    viewport: { width: 390, height: 900 },
    colorScheme: 'dark',
  });
  await pageWithScripts.goto(home('en'), { waitUntil: 'networkidle' });
  assert.equal(await pageWithScripts.locator('html').getAttribute('data-theme'), 'dark');
  await pageWithScripts.locator('.language-picker summary').click();
  const search = pageWithScripts.locator('[data-language-search]');
  for (const [query, expected] of [
    ['Kazakh', 'kk'],
    ['Qazaqsha', 'kk'],
    ['Kazakhstan', 'kk'],
    ['Қазақша', 'kk'],
    ['Қазақстан', 'kk'],
    ['Russian', 'ru'],
    ['Русский', 'ru'],
    ['Россия', 'ru'],
    ['Hayeren', 'hy'],
    ['Հայերեն', 'hy'],
    ['Հայաստան', 'hy'],
    ['Belarusian', 'be'],
    ['Беларуская', 'be'],
    ['Беларусь', 'be'],
    ['Kyrgyz', 'ky'],
    ['Кыргызча', 'ky'],
    ['Кыргызстан', 'ky'],
  ]) {
    await search.fill(query);
    assert.deepEqual(
      await pageWithScripts
        .locator('[data-language-option]:visible')
        .evaluateAll((nodes) => nodes.map((node) => node.lang)),
      [expected],
      query,
    );
  }
  await search.fill('no-such-language');
  assert.equal(await pageWithScripts.locator('[data-language-option]:visible').count(), 0);
  assert.equal(await pageWithScripts.locator('[data-language-empty]').isVisible(), true);
  await pageWithScripts.keyboard.press('Escape');
  assert.equal(await pageWithScripts.locator('.language-picker').getAttribute('open'), null);
  await pageWithScripts.locator('.language-picker summary').click();
  assert.equal(await search.inputValue(), '');
  await search.fill('Қазақша');
  await search.press('Enter');
  await pageWithScripts.waitForURL(home('kk'));
  await pageWithScripts.locator('[data-theme-toggle]').click();
  assert.equal(await pageWithScripts.locator('html').getAttribute('data-theme'), 'light');
  await pageWithScripts.reload({ waitUntil: 'networkidle' });
  assert.equal(await pageWithScripts.locator('html').getAttribute('data-theme'), 'light');
  await pageWithScripts.locator('footer a[href$="/legal/privacy"]').click();
  assert.equal(await pageWithScripts.locator('html').getAttribute('data-theme'), 'light');
  assert.equal(await pageWithScripts.locator('header .language-picker').count(), 1);
  await pageWithScripts.close();
  console.log('Native and Latin search, keyboard selection and saved themes OK');
  // Old localized information URLs lead to the single canonical legal document.
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 900 },
  });
  const page = await context.newPage();
  for (const language of languages) {
    for (const info of ['privacy', 'terms']) {
      await page.goto(home(language) + info + '/');
      const target = home(language) + 'legal/' + (info === 'privacy' ? 'privacy' : 'terms-of-use');
      await page.waitForURL((url) => url.pathname.replace(/\/$/, '') === new URL(target).pathname);
      assert.equal(await page.locator('html').getAttribute('lang'), language);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
      assert.equal(await page.locator('header .language-picker').count(), 1);
    }
  }
  await context.close();
  console.log('Legacy information URLs redirect to canonical legal documents without scripts OK');
} finally {
  await browser.close();
}
