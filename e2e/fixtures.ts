import { expect, test as base, type Page } from '@playwright/test';

export { expect };

/** Every test also fails on an uncaught error or a console error from the app. */
export const test = base.extend<{ appErrors: string[] }>({
  appErrors: [
    async ({ page }, provide) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        // The browser logs failed requests itself, such as the 404 for an unknown tour.
        if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
          errors.push(message.text());
        }
      });
      await provide(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export const tourCount = (page: Page) => page.locator('#tours').getByRole('status');

export const expectScrolledDown = (page: Page) =>
  expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(200);

export async function openHome(page: Page) {
  await page.goto('/');
  await expect(tourCount(page)).toHaveText('10 tours available');
}

export async function fillBooking(page: Page) {
  await page.getByLabel('Full Name').fill('Test User');
  await page.getByLabel('Email').fill('demo@example.com');
  await page.getByLabel('Phone').fill('+1 234 567 8900');
  await page.getByLabel('Travel Date').fill(`${new Date().getFullYear() + 1}-06-15`);
}
