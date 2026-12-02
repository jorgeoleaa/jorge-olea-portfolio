import { defineConfig } from '@playwright/test';

const port = 4325;

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: Boolean(process.env['CI']),
  use: {
    baseURL: `http://localhost:${port}`,
    // The installed Chrome, so there is no browser to download.
    channel: 'chrome',
  },
  projects: [
    {
      name: 'desktop-light',
      use: { viewport: { width: 1280, height: 800 }, colorScheme: 'light' },
    },
    { name: 'mobile-dark', use: { viewport: { width: 320, height: 700 }, colorScheme: 'dark' } },
  ],
  webServer: {
    // A separate folder, so a build with the demo form never ends up in dist/.
    command: `npm run build -- --outDir dist-e2e && node scripts/serve.ts dist-e2e ${port}`,
    url: `http://localhost:${port}`,
    env: { PUBLIC_CONTACT_MODE: 'mock', PUBLIC_SITE_URL: `http://localhost:${port}` },
    timeout: 120_000,
  },
});
