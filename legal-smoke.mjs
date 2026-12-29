import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { documentLanguage, documents } from './src/legal/documents.mjs';

const base = (process.env.TEST_URL || 'http://localhost:4321/').replace(/\/?$/, '/');
const checkedLinks = new Set();
const englishBodies = new Map();
// Email and Telegram links are cited; they are not requested during the test.
const external = /^(mailto:|https:\/\/(t\.me|telegram\.org)\/)/;
const published = 'https://campush.online/';
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
try {
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ javaScriptEnabled, locale: 'en-GB' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal((await page.goto(base + 'legal')).status(), 200);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.equal(await page.locator('.legal-list a').count(), documents.length + 1);
      for (const document of documents) {
        assert.equal((await page.goto(base + 'legal/' + document.slug)).status(), 200);
        assert.equal(await page.locator('main > h1').count(), 1);
        assert.ok((await page.locator('main > h1').innerText()).length > 0);
        assert.match(await page.locator('main > .legal-status').innerText(), /Effective date:/);
        assert.equal(await page.locator('header .language-picker').count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        {
          assert.equal(await page.locator('article[lang="en"]').count(), 1);
          englishBodies.set(document.slug, await page.locator('article').innerText());
          assert.equal(await page.locator('main .legal-notice').count(), 0);
          assert.match(await page.locator('main > .legal-status').innerText(), /2026-12-24/);
          const links = await page
            .locator('article a')
            .evaluateAll((nodes) => nodes.map((node) => node.href));
          for (const href of links) {
            if (external.test(href) || href.startsWith(published)) continue;
            assert.ok(href.startsWith(base + 'legal/'), href);
            if (!checkedLinks.has(href)) {
              assert.equal((await context.request.get(href)).status(), 200);
              checkedLinks.add(href);
            }
          }
          if (document.slug === 'weekly-competition') {
            const text = await page.locator('article').innerText();
            assert.match(text, /prizes are not published on the CamPush website/);
            assert.match(text, /from first to fifth.*before participation is confirmed/);
          }
        }
        if (javaScriptEnabled) {
          await page.locator('[data-theme-toggle]').click();
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
        assert.equal(
          await page.locator('.legal-back').first().getAttribute('href'),
          new URL(base).pathname + 'legal',
        );
        if (document === documents.at(-1)) {
          await page.locator('.legal-back').last().click();
          assert.equal(await page.locator('.legal-list a').count(), documents.length + 1);
        }
      }
      console.log(`Legal ${width}px, JavaScript ${javaScriptEnabled}: OK`);
    }
    await page.locator('.legal-list a[href$="/legal/refund-policy"]').click();
    assert.equal(await page.locator('main > h1').innerText(), 'CamPush Refund Policy');
    assert.match(await page.locator('article[lang="en"]').innerText(), /will not be charged for the following month/);
    if (javaScriptEnabled) {
      const html = page.locator('html');
      const originalTheme = await html.getAttribute('data-theme');
      assert.ok(['light', 'dark'].includes(originalTheme));
      await page.locator('[data-theme-toggle]').click();
      const nextTheme = originalTheme === 'light' ? 'dark' : 'light';
      await page.locator(`html[data-theme="${nextTheme}"]`).waitFor({ state: 'attached' });
    }
    assert.deepEqual(errors, []);
    // Test the footer without the existing home-page locale detection.
    await page.goto(base + '?lang=en');
    assert.equal(await page.locator('footer a[href$="/legal"]').count(), 1);
    assert.equal(await page.locator('footer .footer-legal li a').count(), documents.length + 1);
    assert.equal(
      await page.locator('footer a[href$="/terms/"], footer a[href$="/privacy/"]').count(),
      0,
    );
    await page.locator('footer a[href$="/legal"]').click();
    assert.equal(await page.locator('main > h1').innerText(), 'Legal');
    await context.close();
  }
  // The Terms of Use are cited only by absolute URL, so three relative targets remain.
  assert.equal(checkedLinks.size, 3);

  const labels = {
    en: ['Legal', 'Back to legal'],
    kk: ['Құқықтық құжаттар', 'Құқықтық құжаттарға оралу'],
    ru: ['Правовые документы', 'К правовым документам'],
    hy: ['Իրավական փաստաթղթեր', 'Վերադառնալ իրավական փաստաթղթերին'],
    be: ['Прававыя дакументы', 'Да прававых дакументаў'],
    ky: ['Укуктук документтер', 'Укуктук документтерге кайтуу'],
    es: ['Documentos legales', 'Volver a documentos legales'],
    pt: ['Documentos legais', 'Voltar aos documentos legais'],
    it: ['Note legali', 'Torna alle note legali'],
    ja: ['法務', '法務へ戻る'],
    ko: ['법적 문서', '법적 문서로 돌아가기'],
    de: ['Rechtliches', 'Zurück zu Rechtliches'],
    ar: ['الشؤون القانونية', 'العودة إلى الشؤون القانونية'],
    tr: ['Hukuki belgeler', 'Hukuki belgelere geri dön'],
    pl: ['Informacje prawne', 'Powrót do informacji prawnych'],
    ms: ['Perundangan', 'Kembali ke perundangan'],
    id: ['Hukum', 'Kembali ke halaman hukum'],
  };
  const languages = Object.keys(labels);
  const localeBase = (locale) => base + (locale === 'en' ? '' : locale + '/');
  for (const javaScriptEnabled of [false, true]) {
    const context = await browser.newContext({
      javaScriptEnabled,
      locale: 'en-GB',
      viewport: { width: javaScriptEnabled ? 390 : 320, height: 900 },
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    for (const [index, locale] of languages.entries()) {
      const root = localeBase(locale);
      const explicit = locale === 'en' ? '?lang=en' : '';
      await page.goto(root + 'legal' + explicit);
      assert.equal(await page.locator('main > h1').innerText(), labels[locale][0]);
      assert.equal(await page.locator('html').getAttribute('lang'), locale);
      assert.equal(await page.locator('footer .footer-legal-title').innerText(), labels[locale][0]);
      for (const href of await page
        .locator('.legal-list a')
        .evaluateAll((nodes) => nodes.map((node) => node.href))) {
        assert.ok(href.startsWith(root + 'legal/'));
      }
      for (const document of documents) {
        assert.equal((await page.goto(root + 'legal/' + document.slug + explicit)).status(), 200);
        assert.equal(await page.locator('html').getAttribute('lang'), locale);
        assert.equal(await page.locator('article').getAttribute('lang'), documentLanguage(locale));
        assert.equal(await page.locator('.legal-back').first().innerText(), labels[locale][1]);
        assert.ok((await page.locator('main > .legal-status').innerText()).includes('2026-12-24'));
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          javaScriptEnabled ? 390 : 320,
        );
        for (const href of await page
          .locator('article a')
          .evaluateAll((nodes) => nodes.map((node) => node.href))) {
          if (external.test(href) || href.startsWith(published)) continue;
          assert.ok(href.startsWith(root + 'legal/'), href);
        }
        await page.locator('.language-picker summary').click();
        assert.equal(await page.locator('[data-language-option]:visible').count(), languages.length);
        const panel = await page.locator('.language-panel').boundingBox();
        assert.ok(panel.x >= 0 && panel.x + panel.width <= (javaScriptEnabled ? 390 : 320));
        await page.locator('.language-picker summary').click();
      }
      // Changing the interface keeps the reader on the same policy.
      const next = languages[(index + 1) % languages.length];
      await page.locator('.language-picker summary').click();
      await page.locator(`[data-language-option][lang="${next}"]`).click();
      await page.waitForURL(
        (url) =>
          url.pathname.replace(/\/$/, '') ===
          new URL(localeBase(next) + 'legal/weekly-competition').pathname,
      );
      assert.equal(await page.locator('html').getAttribute('lang'), next);
      assert.equal(await page.locator('article').getAttribute('lang'), documentLanguage(next));
      if (javaScriptEnabled) {
        // A subsequent canonical app link retains the selected interface language.
        await page.goto(base + 'legal/terms-of-use?source=app#1-account');
        await page.waitForURL(
          (url) =>
            url.pathname.replace(/\/$/, '') ===
            new URL(localeBase(next) + 'legal/terms-of-use').pathname,
        );
        assert.equal(new URL(page.url()).search, '?source=app');
        assert.equal(new URL(page.url()).hash, '#1-account');
      }
      console.log(`Legal interface ${locale}, JavaScript ${javaScriptEnabled}: OK`);
    }
    assert.deepEqual(errors, []);
    await context.close();
  }

  const blocked = await browser.newContext({
    locale: 'ru-RU',
    viewport: { width: 390, height: 900 },
  });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error('Storage blocked');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Storage blocked');
    };
  });
  const page = await blocked.newPage();
  await page.goto(base + 'legal/privacy');
  await page.waitForURL(
    (url) => url.pathname.replace(/\/$/, '') === new URL(base + 'ru/legal/privacy').pathname,
  );
  await page.locator('.language-picker summary').click();
  await page.locator('[data-language-option][lang="en"]').click();
  await page.waitForURL(
    (url) =>
      url.pathname === new URL(base + 'legal/privacy').pathname &&
      url.searchParams.get('lang') === 'en',
  );
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('article').innerText(), englishBodies.get('privacy'));
  await blocked.close();
} finally {
  await browser.close();
}
