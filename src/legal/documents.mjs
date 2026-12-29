// `source` is the original Russian edition; translations sit beside it as `<name>.<language>.md`.
export const documents = [
  { slug: 'terms-of-use', source: 'terms-of-use.ru.md', titleKey: 'legalTermsOfUse' },
  { slug: 'terms-of-service', source: 'terms-of-service.ru.md', titleKey: 'legalTermsOfService' },
  { slug: 'privacy', source: 'privacy-policy.ru.md', titleKey: 'legalPrivacy' },
  {
    slug: 'weekly-competition',
    source: 'weekly-competition.ru.md',
    titleKey: 'legalWeeklyCompetition',
  },
];

export const documentLanguages = [
  'ru',
  'en',
  'kk',
  'hy',
  'be',
  'es',
  'pt',
  'it',
  'ja',
  'ko',
  'de',
  'ar',
  'tr',
  'pl',
  'ms',
  'id',
];
// The Kyrgyz interface shows the Russian original when it has no translated edition.
export const documentLanguage = (locale) => (documentLanguages.includes(locale) ? locale : 'ru');
export const sourceFor = (document, language) =>
  document.source.replace(/\.ru\.md$/, `.${language}.md`);

export function isApproved(metadata, content) {
  if (metadata.status === 'draft') return false;
  if (metadata.status !== 'approved') throw new Error('Legal edition must be draft or approved.');
  const date = metadata.effectiveDate;
  // The owner explicitly approved publication of the current incomplete editions.
  // This exception is recorded per edition; other approved editions stay strict.
  const allowUnresolved = metadata.publicationApprovedWithUnresolvedFields === true;
  if (
    ((date !== null || !allowUnresolved) &&
      (typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)) ||
    !metadata.title?.trim() ||
    !metadata.version?.trim() ||
    !metadata.approvedBy?.trim() ||
    !documentLanguages.includes(metadata.language) ||
    (!allowUnresolved &&
      /\[(?:УТОЧНИТЬ|TODO|TBD)[^\]]*\]|рабочий проект|черновик|working draft/i.test(
        JSON.stringify(metadata) + content,
      ))
  )
    throw new Error(
      'Approved legal editions require complete text, title, language, version, approver and an ISO effective date.',
    );
  return true;
}

// Rewrite only the four public documents; never publish links to team reports.
export function remarkLegalLinks({ base = '/' } = {}) {
  return (tree) => {
    function visit(node) {
      if ((node.type === 'link' || node.type === 'definition') && node.url) {
        const [file, fragment] = node.url.split('#');
        const document = documents.find((entry) =>
          documentLanguages.some(
            (language) => file.replace(/^\.\//, '') === sourceFor(entry, language),
          ),
        );
        if (document)
          node.url = `${base.replace(/\/?$/, '/')}legal/${document.slug}${fragment ? '#' + fragment : ''}`;
        else if (/\.md(?:$|[?#])/i.test(node.url))
          throw new Error(`Non-public legal link: ${node.url}`);
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
