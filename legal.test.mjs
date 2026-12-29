import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import {
  documentLanguage,
  documentLanguages,
  documents,
  isApproved,
  remarkLegalLinks,
  sourceFor,
} from './src/legal/documents.mjs';

const locales = ['en', 'kk', 'ru', 'hy', 'be', 'ky', 'es', 'pt', 'it', 'ja', 'ko', 'de', 'ar', 'tr', 'pl', 'ms', 'id'];
const readEdition = (document, language) =>
  readFile(
    new URL(`./src/legal/editions/${sourceFor(document, language)}`, import.meta.url),
    'utf8',
  );
const readPage = (document, locale) =>
  readFile(
    new URL(
      `./dist/${locale === 'en' ? '' : locale + '/'}legal/${document.slug}/index.html`,
      import.meta.url,
    ),
    'utf8',
  );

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
      for (const language of documentLanguages) {
        const url = sourceFor(document, language) + '#section';
        const tree = { children: [{ type: 'link', url }] };
        remarkLegalLinks({ base })(tree);
        assert.equal(tree.children[0].url, `${base}legal/${document.slug}#section`);
      }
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
  for (const [document, locale] of documents.flatMap((d) => locales.map((l) => [d, l]))) {
    const edition = await readEdition(document, documentLanguage(locale));
    const html = await readPage(document, locale);
    if (/^status: draft$/m.test(edition)) {
      assert.ok(!html.includes('<article'), 'Draft body must be absent from production HTML');
    } else {
      assert.ok(html.includes('<article'), 'Approved body must be visible in production HTML');
      assert.ok(!html.includes('УТОЧНИТЬ'), 'Published editions must have no unresolved fields');
      assert.ok(
        !html.includes('To be confirmed'),
        'Published editions must show a confirmed effective date',
      );
      assert.ok(
        !html.includes('legal-notice'),
        'Approved editions must not show a draft or unpublished notice',
      );
    }
  }
});

test('each interface language shows its own edition, or Russian without a translation', async () => {
  assert.deepEqual(
    locales.map(documentLanguage),
    ['en', 'kk', 'ru', 'hy', 'be', 'ru', 'es', 'pt', 'it', 'ja', 'ko', 'de', 'ar', 'tr', 'pl', 'ms', 'id'],
  );
  for (const document of documents) {
    for (const locale of locales) {
      const language = documentLanguage(locale);
      const edition = await readEdition(document, language);
      const html = await readPage(document, locale);
      assert.ok(html.includes(`<html lang="${locale}"`));
      assert.match(html, new RegExp(`<article\\b[^>]*lang="${language}"`));
      const title = edition.match(/^title: ['"](.+)['"]$/m)[1];
      assert.equal(html.match(/<h1[^>]*>([^<]*)<\/h1>/)[1], title);
    }
  }
});

test('translations keep the structure, links, dates and contacts of the Russian original', async () => {
  const shape = (text) => {
    const body = text.replaceAll('\r', '').split('\n---\n').slice(1).join('\n---\n');
    const all = (pattern) => (body.match(pattern) ?? []).sort();
    return {
      frontmatter: ['status', 'effectiveDate', 'version'].map((key) =>
        text.match(new RegExp(`^${key}: .*$`, 'm'))[0].trim(),
      ),
      blocks: body
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => block.match(/^(#+|\|)/)?.[0] ?? 'p'),
      rows: all(/^\|/gm).length,
      cities: all(/^\|[^|\n]*\|[^|\n]*\|$/gm)
        .map((row) => row.split(',').length)
        .sort(),
      links: all(/\]\([^)]+\)/g)
        .map((link) =>
          link
            .replace(/\.(ru|en|kk|hy|be|es|pt|it|ja|ko|de|ar|tr|pl|ms|id)\.md/, '.md')
            .replace(/online\/(ru|hy|be)\//, 'online/'),
        )
        .sort(),
      numbers: all(/\d[\d /]*/g)
        .map((number) => number.trim())
        .sort(),
      emails: all(/info@campush\.online/g).length,
    };
  };
  for (const document of documents) {
    const original = shape(await readEdition(document, 'ru'));
    for (const language of documentLanguages.filter((value) => value !== 'ru')) {
      const translated = shape(await readEdition(document, language));
      assert.deepEqual(translated, original, sourceFor(document, language));
    }
  }
});
