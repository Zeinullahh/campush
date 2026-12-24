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
export type Edition = ReturnType<typeof editionsFor>[number];
export const editionsFor = (locale: Locale = 'en') =>
  documents.map((document) => {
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
