// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://joebuildsthings.vercel.app',
  trailingSlash: 'ignore',
  build: {
    // Everything ships as files so the CSP can stay strict, no inline styles or scripts.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
      sourcemap: false,
    },
  },
});
