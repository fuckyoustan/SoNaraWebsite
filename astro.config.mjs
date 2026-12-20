import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://fuckyoustan.github.io/SoNaraWebsite/';

export default defineConfig({
  site: siteUrl,
  base: new URL(siteUrl).pathname,
  integrations: [sitemap()],
});
