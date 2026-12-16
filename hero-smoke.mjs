import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = (process.env.TEST_URL || 'http://localhost:4321/').replace(/\/?$/, '/');
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
try {
  for (const [width, height] of [
    [375, 667],
    [414, 715],
    [414, 896],
    [430, 932],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: true,
      locale: 'en-US',
    });
    for (const language of ['en', 'kk', 'ru', 'hy', 'be', 'ky']) {
      await page.goto(base + (language === 'en' ? '' : language + '/'));
      await page.evaluate(() => document.fonts.ready);
      const scene = await page.locator('.scene').boundingBox();
      const hero = await page.locator('.hero').boundingBox();
      assert.ok(Math.abs(scene.x) < 1 && Math.abs(scene.width - width) < 1);
      assert.ok(hero.y + hero.height >= height - 1);
      if (height >= 715)
        assert.ok(
          hero.y + hero.height <= height + 1,
          `${language} ${width}x${height}: hero ends at ${hero.y + hero.height}`,
        );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    await page.evaluate(() => window.scrollTo({ top: 120, behavior: 'instant' }));
    await page.waitForFunction(() =>
      ['.heroArt', '.orb'].every(
        (selector) =>
          new DOMMatrix(getComputedStyle(document.querySelector(selector)).transform).m42 > 0,
      ),
    );
    await page.close();
    console.log(width, height, 'full-width mobile scene and scroll motion');
  }
  for (const width of [801, 900, 1280, 1440, 1920, 2560]) {
    let reference;
    for (const language of ['en', 'kk', 'ru', 'hy', 'be', 'ky']) {
      const page = await browser.newPage({
        viewport: { width, height: 1080 },
        locale: 'en-US',
        colorScheme: 'dark',
      });
      await page.goto(base + (language === 'en' ? '' : language + '/'), {
        waitUntil: 'networkidle',
      });
      const geometry = await page.locator('.heroArt').boundingBox();
      assert.ok(geometry);
      reference ??= geometry;
      for (const key of ['x', 'y', 'width', 'height']) {
        assert.ok(
          Math.abs(reference[key] - geometry[key]) < 1,
          `${width} ${language}: artwork ${key} changes with language`,
        );
      }
      assert.ok(geometry.x >= 0 && geometry.x + geometry.width <= width);
      assert.ok(geometry.y >= 0);
      assert.equal(
        await page.locator('.scene').evaluate((node) => getComputedStyle(node).maskImage),
        'none',
      );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      if (language === 'en') {
        for (const x of [0, width - 1]) {
          await page.mouse.move(x, 180);
          await page.waitForTimeout(700);
          const rings = await page.locator('.orb i').evaluateAll((nodes) =>
            nodes.map((node) => {
              const rect = node.getBoundingClientRect();
              return { left: rect.left, right: rect.right };
            }),
          );
          rings.forEach((ring) =>
            assert.ok(
              ring.left >= 0 && ring.right <= width,
              `${width}: ring clipped at pointer x=${x}`,
            ),
          );
        }
      }
      if (process.env.SHOTS && ['en', 'ru'].includes(language)) {
        await page.screenshot({ path: `.data/hero-${language}-${width}.png` });
      }
      await page.close();
    }
    console.log(width, 'stable artwork in all languages; rings fully visible');
  }
} finally {
  await browser.close();
}
