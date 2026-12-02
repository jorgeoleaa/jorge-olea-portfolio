import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function openMenu(page: Page) {
  const button = page.getByRole('button', { name: /^Menú?$/ });
  if (await button.isVisible()) await button.click();
}

test('the language selector leads to the same page', async ({ page }) => {
  await page.goto('/proyectos/the-golden-book/');
  await openMenu(page);
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/projects/the-golden-book/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('the chosen theme survives a page change', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);
  const dark = page.getByRole('radio', { name: 'Oscuro' });
  await dark.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/sobre-mi/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('the first Tab reaches the skip link', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

test('the contact form works with the keyboard in every state', async ({ page }) => {
  await page.goto('/en/contact/');
  const axe = async () => (await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id);

  await page.getByRole('button', { name: 'Send message' }).press('Enter');
  await expect(page.getByLabel('Name')).toBeFocused();
  await expect(page.getByLabel('Name')).toHaveAccessibleDescription('Fill in this field.');
  expect(await axe()).toEqual([]);

  await page.getByLabel('Name').fill('Ada');
  await page.getByLabel('Email').fill('error@example.com');
  await page.getByLabel('Reason').selectOption('job');
  await page.getByRole('textbox', { name: 'Message' }).fill('A message that is long enough.');
  await page.getByRole('button', { name: 'Send message' }).press('Enter');
  await expect(page.getByRole('alert')).toBeFocused();
  expect(await axe()).toEqual([]);

  await page.getByLabel('Email').fill('ada@example.com');
  await page.getByRole('button', { name: 'Send message' }).press('Enter');
  await expect(page.getByText('Demo completed')).toBeVisible();
  expect(await axe()).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the menu and the contact links remain', async ({ page }) => {
    await page.goto('/contacto/');
    await expect(page.getByRole('link', { name: 'Proyectos' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Escribir por LinkedIn' }).first()).toBeVisible();
    await expect(page.getByLabel('Nombre')).toBeHidden();
  });
});
