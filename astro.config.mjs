import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { removedReleaseSlugs } from './src/data/removed-releases';
import { locales } from './src/utils/translations';

const redirects = Object.fromEntries(
  locales.flatMap((lang) =>
    removedReleaseSlugs.map((slug) => [
      `/${lang}/showcase/${slug}/`,
      `/${lang}/`,
    ]),
  ),
);

const removedReleasePaths = new Set(Object.keys(redirects));

export default defineConfig({
  site: 'https://www.stoopidcartoons.com',
  base: '/',
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !removedReleasePaths.has(new URL(page).pathname),
    }),
  ],
  vite: {
    server: {
      host: true,
    },
  },
});
