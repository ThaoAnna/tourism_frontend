import { CATEGORIES } from '../src/utils/constants';
import { expect, openHome, test, tourCount } from './fixtures';

test.beforeEach(({ page }) => openHome(page));

test('typing a destination filters the list', async ({ page }) => {
  await page.getByLabel('Destination').pressSequentially('santorini');
  await expect(tourCount(page)).toHaveText('3 tours available');
  await expect(page).toHaveURL('/?query=santorini');
});

test('filters combine and survive a refresh', async ({ page }) => {
  await page.getByLabel('Destination').fill('santorini');
  await page.getByLabel('Tour type').selectOption('Greece');
  await expect(tourCount(page)).toHaveText('1 tour available');

  await page.reload();
  await expect(tourCount(page)).toHaveText('1 tour available');
  await expect(page.getByLabel('Destination')).toHaveValue('santorini');
  await expect(page.getByLabel('Tour type')).toHaveValue('Greece');
});

test('says so when nothing matches', async ({ page }) => {
  await page.getByLabel('Tour type').selectOption('Greece');
  await page.getByLabel('Duration').selectOption('11+');
  await expect(page.getByText('No tours found')).toBeVisible();
});

for (const [duration, count] of [
  ['1-7', 4],
  ['8-10', 4],
  ['11+', 2],
] as const) {
  test(`duration ${duration} shows ${count} tours`, async ({ page }) => {
    await page.getByLabel('Duration').selectOption(duration);
    await expect(tourCount(page)).toHaveText(`${count} tours available`);
  });
}

test('every tour type has a tour', async ({ page }) => {
  for (const { value } of CATEGORIES.filter(({ value }) => value !== 'all')) {
    await page.getByLabel('Tour type').selectOption(value);
    await expect(page).toHaveURL((url) => url.searchParams.get('style') === value);
    await expect(tourCount(page)).toHaveText('1 tour available');
  }
});
