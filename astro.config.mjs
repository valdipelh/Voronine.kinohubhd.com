// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://voronine.ru',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
