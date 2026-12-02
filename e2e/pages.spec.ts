import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('every page is accessible, fits the screen and respects the security policy', async ({
  page,
  request,
}) => {
  test.slow();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url = '']) => url);
  expect(urls.length).toBeGreaterThanOrEqual(14);

  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`${page.url()}: ${message.text()}`);
  });
  page.on('pageerror', (error) => problems.push(`${page.url()}: ${error.message}`));

  for (const url of [...urls, '/404.html']) {
    await test.step(url, async () => {
      const response = await page.goto(url);
      expect(response?.status()).toBe(200);
      expect(response?.headers()['content-security-policy']).toContain("default-src 'none'");

      const { violations } = await new AxeBuilder({ page }).withTags(wcag).analyze();
      expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }
  expect(problems).toEqual([]);
});

test('every page has its own social metadata and a working image', async ({ page, request }) => {
  for (const path of ['/', '/en/', '/proyectos/clinica-marta-sampil/', '/en/projects/']) {
    await page.goto(path);
    const meta = (property: string) =>
      page.locator(`meta[property="og:${property}"]`).getAttribute('content');

    expect(new URL((await meta('url')) ?? '').pathname).toBe(path);
    expect(await meta('title')).toBe(await page.title());

    const image = await request.get((await meta('image')) ?? '');
    expect(image.ok()).toBe(true);
    expect(image.headers()['content-type']).toMatch(/^image\/(png|jpeg)$/);
  }
});

test('an unknown address shows the 404 page', async ({ page }) => {
  const response = await page.goto('/nope/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
