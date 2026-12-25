import { expect, expectScrolledDown, openHome, test } from './fixtures';

test('the menu opens, navigates and closes', async ({ page }) => {
  await openHome(page);
  await page.getByRole('button', { name: 'Open menu' }).tap();
  await page.getByRole('banner').getByRole('link', { name: 'Tours' }).tap();
  await expect(page).toHaveURL('/#tours');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  await expectScrolledDown(page);
});

test('the bottom bar opens the booking dialog', async ({ page }) => {
  await page.goto('/tour/1');
  await page.getByRole('button', { name: 'Book Now' }).tap();
  await expect(page.locator('dialog:modal')).toBeVisible();
});

// Named headings: "Loading tour…" is a heading too, and must not be measured.
for (const [path, heading] of [
  ['/', 'Ultimate Europe Highlights'], // the last card
  ['/tour/7', 'Mediterranean Grand Tour'],
  ['/booking/2', 'Reserve your adventure'],
  ['/login', 'Sign in'],
  ['/register', 'Create account'],
  ['/nope', 'Page not found'],
] as const) {
  test(`${path} does not scroll sideways`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    // Phones widen the layout to fit the content, so compare with the screen itself.
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBe(page.viewportSize()?.width);
  });
}
