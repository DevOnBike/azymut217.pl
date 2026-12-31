// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import postbuild from './integrations/postbuild.mjs';

export default defineConfig({
  site: 'https://azymut217.pl',
  output: 'static',
  trailingSlash: 'always',
  // Zachowuje spacje między elementami liniowymi (domyślne 'jsx' w Astro 7 je usuwa).
  compressHTML: true,
  build: {
    // Każda strona powstaje jako katalog/index.html, więc GitHub Pages oddaje /adres/ z kodem 200.
    format: 'directory',
    inlineStylesheets: 'always',
  },
  i18n: {
    // Kolejny język: dopisz go tutaj oraz w src/i18n/index.ts (instrukcja w README).
    locales: ['pl'],
    defaultLocale: 'pl',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({ filter: (page) => !page.endsWith('/404/') }),
    // Musi stać po sitemap(): korzysta z plików, które tamta integracja zapisuje.
    postbuild(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
