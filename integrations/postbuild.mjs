// @ts-check
import { readdir, readFile, rename, rm, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} path */
const exists = (path) => stat(path).then(() => true, () => false);

/**
 * Dwie rzeczy po zbudowaniu strony:
 * 1. @astrojs/sitemap zapisuje sitemap-index.xml i sitemap-0.xml. Przy jednej części indeks jest zbędny,
 *    więc zostaje jeden plik /sitemap.xml, czyli adres podany w robots.txt.
 * 2. Wypisuje, ile danych brakuje w src/data/site.ts i na których stronach widać znaczniki [UZUPEŁNIJ].
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function postbuild() {
  return {
    name: 'azymut217:postbuild',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const index = join(dist, 'sitemap-index.xml');
        const first = join(dist, 'sitemap-0.xml');
        const target = join(dist, 'sitemap.xml');

        if (await exists(join(dist, 'sitemap-1.xml'))) {
          await rename(index, target);
        } else {
          await rename(first, target);
          await rm(index);
        }
        logger.info('Zapisano /sitemap.xml');

        const missing = (await readFile('src/data/site.ts', 'utf8')).split("'[UZUPEŁNIJ").length - 1;
        if (missing > 0) logger.warn(`src/data/site.ts: ${missing} × [UZUPEŁNIJ]`);

        const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html'));
        let total = 0;
        for (const file of files) {
          const html = await readFile(join(dist, file), 'utf8');
          const count = html.split('[UZUPEŁNIJ').length - 1;
          if (count === 0) continue;
          total += count;
          logger.warn(`${relative(dist, join(dist, file))}: ${count} × [UZUPEŁNIJ]`);
        }
        if (total > 0) {
          logger.warn('Uzupełnij dane w src/data/site.ts, zanim opublikujesz stronę.');
        }
      },
    },
  };
}
