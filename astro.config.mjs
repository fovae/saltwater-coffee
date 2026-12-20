// @ts-check
import { defineConfig } from 'astro/config';

// SITE / BASE come from the GitHub Pages workflow (https://<owner>.github.io + /<repo>).
// Locally they default to the root, so `npm run dev` works as before.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE ?? '/',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
