import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { remarkLegalLinks } from './src/legal/documents.mjs';
const { SITE_URL, BASE_PATH } = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');
export default defineConfig({
  site: SITE_URL || undefined,
  base: BASE_PATH || '/',
  markdown: { remarkPlugins: [[remarkLegalLinks, { base: BASE_PATH || '/' }]] },
  integrations: SITE_URL ? [sitemap()] : [],
});
