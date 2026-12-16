import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { documents, isApproved, remarkLegalLinks } from './src/legal/documents.mjs';

const approved = {
  title: 'Approved edition',
  status: 'approved',
  effectiveDate: '2027-01-01',
  version: '1.0',
  approvedBy: 'Product owner approval',
  language: 'ru',
};
test('only complete explicitly approved editions are publishable', () => {
  assert.equal(isApproved({ status: 'draft' }, '[УТОЧНИТЬ: контакт]'), false);
  assert.equal(isApproved(approved, 'Complete document.'), true);
  for (const key of ['title', 'effectiveDate', 'version', 'approvedBy', 'language']) {
    assert.throws(() => isApproved({ ...approved, [key]: null }, 'Complete document.'), key);
  }
  for (const date of ['2027-02-30', '2027-13-01', 'tomorrow']) {
    assert.throws(() => isApproved({ ...approved, effectiveDate: date }, 'Complete document.'));
  }
  for (const text of ['[УТОЧНИТЬ: БИН]', '[TODO]', '[TBD: date]', 'Рабочий проект.', 'Черновик']) {
    assert.throws(() => isApproved(approved, text), text);
  }
  assert.throws(() => isApproved({ ...approved, status: 'published' }, 'Complete document.'));
});
test('all document links retain their targets, fragments and deployment prefix', () => {
  for (const base of ['/', '/campush/']) {
    for (const document of documents) {
      const tree = { children: [{ type: 'link', url: document.source + '#section' }] };
      remarkLegalLinks({ base })(tree);
      assert.equal(tree.children[0].url, `${base}legal/${document.slug}#section`);
    }
  }
  assert.throws(() =>
    remarkLegalLinks()({ children: [{ type: 'link', url: 'launch-review.ru.md' }] }),
  );
});
test('explicit per-edition approval permits visible unresolved fields and an unknown date', () => {
  const metadata = {
    ...approved,
    effectiveDate: null,
    publicationApprovedWithUnresolvedFields: true,
  };
  assert.equal(isApproved(metadata, '[УТОЧНИТЬ: БИН]'), true);
  for (const flag of [undefined, false, 'true']) {
    assert.throws(() =>
      isApproved({ ...metadata, publicationApprovedWithUnresolvedFields: flag }, '[УТОЧНИТЬ: БИН]'),
    );
  }
  assert.throws(() => isApproved({ ...metadata, approvedBy: null }, 'Text'));
  assert.throws(() => isApproved({ ...metadata, effectiveDate: '2027-02-30' }, 'Text'));
});
test('production artifacts show approved documents and exclude the internal report', async () => {
  const reportTitle = 'Отчёт по запуску CamPush и еженедельных соревнований';
  async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const file = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
      if (entry.isDirectory()) await scan(file);
      else if (/\.(html|js|json|md|txt|xml)$/.test(entry.name)) {
        const text = await readFile(file, 'utf8');
        assert.doesNotMatch(text, /Рабочий проект|launch-review\.ru\.md/);
        assert.ok(!text.includes(reportTitle), `Internal report leaked into ${file}`);
      }
    }
  }
  await scan(new URL('./dist/', import.meta.url));
  for (const document of documents) {
    const edition = await readFile(
      new URL(`./src/legal/editions/${document.source}`, import.meta.url),
      'utf8',
    );
    const html = await readFile(
      new URL(`./dist/legal/${document.slug}/index.html`, import.meta.url),
      'utf8',
    );
    if (/^status: draft$/m.test(edition)) {
      assert.ok(!html.includes('<article'), 'Draft body must be absent from production HTML');
    } else {
      assert.ok(html.includes('<article'), 'Approved body must be visible in production HTML');
      assert.ok(html.includes('УТОЧНИТЬ'), 'Owner-approved unresolved fields must remain visible');
      assert.ok(html.includes('To be confirmed'), 'Unknown effective date must not be invented');
      assert.ok(
        !html.includes('legal-notice'),
        'Approved editions must not show a draft or unpublished notice',
      );
    }
  }
});

test('all interface languages keep the exact Russian document body', async () => {
  for (const document of documents) {
    const original = await readFile(
      new URL(`./dist/legal/${document.slug}/index.html`, import.meta.url),
      'utf8',
    );
    const article = original.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1];
    for (const locale of ['kk', 'ru', 'hy', 'be', 'ky']) {
      const localized = await readFile(
        new URL(`./dist/${locale}/legal/${document.slug}/index.html`, import.meta.url),
        'utf8',
      );
      assert.ok(localized.includes(`<html lang="${locale}"`));
      assert.ok(localized.includes('lang="ru"'));
      const localizedArticle = localized.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1];
      assert.equal(localizedArticle.replaceAll(`/${locale}/legal/`, '/legal/'), article);
    }
  }
});
