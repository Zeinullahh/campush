import type { MarkdownInstance } from 'astro';
import type { Locale } from '../i18n/messages';
import { documentLanguage, documents, isApproved, sourceFor } from './documents.mjs';

interface Metadata {
  title: string;
  status: 'draft' | 'approved';
  effectiveDate: string | null;
  version: string | null;
  approvedBy: string | null;
  publicationApprovedWithUnresolvedFields?: boolean;
  language:
    | 'en'
    | 'kk'
    | 'ru'
    | 'hy'
    | 'be'
    | 'es'
    | 'pt'
    | 'it'
    | 'ja'
    | 'ko'
    | 'de'
    | 'ar'
    | 'tr'
    | 'pl'
    | 'ms'
    | 'id';
}
const modules = import.meta.glob<MarkdownInstance<Metadata>>('./editions/*.md', { eager: true });
const refundEditions = import.meta.glob<MarkdownInstance<{
  title: string;
  language: Locale;
  effectiveDate?: never;
}>>('../../docs/refund-policy.*.md', { eager: true });

export function refundPolicyFor(locale: Locale) {
  const edition = refundEditions[`../../docs/refund-policy.${locale}.md`];
  if (edition?.frontmatter.language !== locale)
    throw new Error(`Missing refund policy edition for ${locale}`);
  return { ...edition, slug: 'refund-policy', titleKey: null, approved: true };
}

export type Edition = ReturnType<typeof editionsFor>[number];
export const editionsFor = (locale: Locale = 'en') => {
  const translatedEditions = documents.map((document) => {
    const language = documentLanguage(locale);
    const source = sourceFor(document, language);
    const module = modules[`./editions/${source}`];
    if (!module) throw new Error(`Missing legal edition: ${source}`);
    if (module.frontmatter.language !== language)
      throw new Error(`Legal edition ${source} must declare language: ${language}`);
    return {
      ...document,
      ...module,
      approved: isApproved(module.frontmatter, module.rawContent()),
    };
  });
  return [...translatedEditions, refundPolicyFor(locale)];
};
