// Generates the default social images with the fonts and colours of the site.
import { chromium } from '@playwright/test';
import { dev } from 'astro';

const server = await dev({ devToolbar: { enabled: false }, server: { port: 4323 } });
const browser = await chromium.launch({ channel: 'chrome' });

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const locale of ['es', 'en']) {
    const url = `http://localhost:${server.address.port}/styleguide/og-${locale}/`;
    const response = await page.goto(url);
    if (!response?.ok()) throw new Error(`${url} answered ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/og/${locale}.png` });
  }
} finally {
  await browser.close();
  await server.stop();
}
