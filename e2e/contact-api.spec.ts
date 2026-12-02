import { expect, test, type Page } from '@playwright/test';
import { apiBuild } from '../playwright.config';

// Build in `api` mode with its real security policy. Cloudflare and the API are simulated.
test.use({ baseURL: apiBuild.url });

const turnstile = `
  let options;
  let count = 0;
  window.turnstile = {
    render: (_, received) => { options = received; return 'widget'; },
    reset: () => {},
    execute: () => setTimeout(() => options.callback(options.action + '-' + ++count)),
  };`;

async function fillAndSend(page: Page) {
  await page.getByLabel('Name').fill('Ada');
  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByLabel('Reason').selectOption('job');
  await page.getByRole('textbox', { name: 'Message' }).fill('A message that is long enough.');
  await page.getByRole('button', { name: 'Send message' }).click();
}

test('sends the message to the API, with a new token in each attempt', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (/Content.Security.Policy/i.test(message.text())) problems.push(message.text());
  });

  await page.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: turnstile }),
  );
  await page.route(`${apiBuild.api}/actuator/health`, (route) => route.fulfill({ json: {} }));

  const tokens: string[] = [];
  await page.route(`${apiBuild.api}/api/contact`, async (route) => {
    const headers = {
      'Access-Control-Allow-Origin': apiBuild.url,
      'Access-Control-Allow-Headers': 'content-type',
    };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ headers });

    tokens.push((route.request().postDataJSON() as { turnstileToken: string }).turnstileToken);
    return tokens.length === 1
      ? route.fulfill({ status: 503, headers, json: { code: 'unavailable' } })
      : route.fulfill({ headers });
  });

  await page.goto('/en/contact/');
  await expect(page.getByText('Demo form')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute(
    'href',
    '/en/privacy/',
  );

  await fillAndSend(page);
  await expect(page.getByRole('alert')).toContainText('It could not be sent');

  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Message sent')).toBeVisible();
  expect(tokens).toEqual(['contact-1', 'contact-2']);
  expect(problems).toEqual([]);
});

test('says so when Turnstile is blocked', async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/**', (route) => route.abort());
  await page.route(`${apiBuild.api}/**`, (route) => route.abort());
  await page.goto('/en/contact/');
  await fillAndSend(page);
  await expect(page.getByRole('alert')).toContainText('could not be verified');
  await expect(page.getByLabel('Email')).toHaveValue('ada@example.com');
});
