import type { MarkdownInstance } from 'astro';
import { documents, isApproved } from './documents.mjs';

interface Metadata {
  title: string;
  status: 'draft' | 'approved';
  effectiveDate: string | null;
  version: string | null;
  approvedBy: string | null;
  publicationApprovedWithUnresolvedFields?: boolean;
  language: 'en' | 'ru';
}
const modules = import.meta.glob<MarkdownInstance<Metadata>>('./editions/*.md', { eager: true });
export const editions = documents.map((document) => {
  const module = modules[`./editions/${document.source}`];
  if (!module) throw new Error(`Missing legal edition: ${document.source}`);
  return { ...document, ...module, approved: isApproved(module.frontmatter, module.rawContent()) };
});
