import { expect, expectScrolledDown, openHome, test, tourCount } from './fixtures';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

test.beforeEach(({ page }) => openHome(page));

test('the globe draws and labels the cities of the route', async ({ page }) => {
  await expect(page.locator('section canvas')).toBeVisible();
  await expect(page.locator('[aria-hidden] button', { hasText: 'Paris' })).toBeVisible();
});

test('routes advance on their own', async ({ page }) => {
  await expect(page.getByText('Route 2 of 10')).toBeVisible({ timeout: 20_000 });
});

test('next and previous change the route', async ({ page }) => {
  await page.getByRole('button', { name: 'Next route' }).click();
  await expect(page.getByText('Route 2 of 10')).toBeVisible();
  await page.getByRole('button', { name: 'Previous route' }).click();
  await expect(page.getByText('Route 1 of 10')).toBeVisible();
});

test('routes can be paused and played', async ({ page }) => {
  await page.getByRole('button', { name: 'Pause routes' }).click();
  await page.getByRole('button', { name: 'Play routes' }).click();
  await expect(page.getByRole('button', { name: 'Pause routes' })).toBeVisible();
});

test('choosing a city lists its tours', async ({ page }) => {
  await page
    .getByRole('region', { name: 'Featured routes' })
    .getByRole('button', { name: 'Monaco' })
    .click();
  await expect(page).toHaveURL('/?query=Monaco');
  await expect(tourCount(page)).toHaveText('3 tours available');
  await expect(page.getByLabel('Destination')).toHaveValue('Monaco');
  await expectScrolledDown(page);
});

for (const name of ['Explore Tours', 'Plan My Trip']) {
  test(`"${name}" scrolls to the tours`, async ({ page }) => {
    await page.getByRole('button', { name }).click();
    await expectScrolledDown(page);
  });
}
