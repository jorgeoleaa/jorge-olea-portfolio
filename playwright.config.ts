import { defineConfig } from '@playwright/test';

const port = 4325;
const apiPort = 4326;

/** Second build, with the form connected to an API that the tests simulate. */
export const apiBuild = { url: `http://localhost:${apiPort}`, api: 'https://api.example.com' };

// Separate folders, so a build for tests never ends up in dist/. One server after the other:
// Playwright starts the next one when the previous answers, so the builds never overlap.
const server = (directory: string, serverPort: number, env: Record<string, string>) => ({
  command: `npm run build -- --outDir ${directory} && node scripts/serve.ts ${directory} ${serverPort}`,
  url: `http://localhost:${serverPort}`,
  env: { PUBLIC_SITE_URL: `http://localhost:${serverPort}`, ...env },
  timeout: 120_000,
});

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
  webServer: [
    server('dist-e2e', port, { PUBLIC_CONTACT_MODE: 'mock' }),
    server('dist-e2e/api', apiPort, {
      PUBLIC_CONTACT_MODE: 'api',
      PUBLIC_CONTACT_API_URL: apiBuild.api,
      PUBLIC_TURNSTILE_SITE_KEY: '1x00000000000000000000AA',
    }),
  ],
});
