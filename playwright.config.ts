import { defineConfig } from '@playwright/test';

const siteUrl = process.env.PUBLIC_SITE_URL || 'https://appsonara.vercel.app/';
const baseURL = new URL(new URL(siteUrl).pathname, 'http://127.0.0.1:4321').href;

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: true,
  workers: 2,
  use: { baseURL, headless: true },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
