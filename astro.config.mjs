import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://leovdeah-bemet.vercel.app',

  integrations: [react(), sitemap()],

  // i18n config (Hebrew default)
  i18n: {
    defaultLocale: 'he',
    locales: ['he'],
  },

  // Build options
  build: {
    inlineStylesheets: 'auto',
  },

  // Compression
  compressHTML: true,
});
