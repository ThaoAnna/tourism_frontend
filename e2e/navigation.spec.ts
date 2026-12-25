import { toursData } from '../src/mocks/data/tours';
import { expect, expectScrolledDown, openHome, test, tourCount } from './fixtures';

for (const name of ['Tours', 'Experiences', 'About']) {
  test(`the ${name} menu item scrolls to its section`, async ({ page }) => {
    await openHome(page);
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name }).click();
    await expect(page).toHaveURL(`/#${name.toLowerCase()}`);
    await expectScrolledDown(page);
  });
}

test('a card opens its tour, and Back returns to the list', async ({ page }) => {
  await openHome(page);
  await page.getByRole('link', { name: 'View Details' }).first().click();
  await expect(page).toHaveURL('/tour/1');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(toursData[0].name);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goBack();
  await expect(tourCount(page)).toHaveText('10 tours available');
});

test('"Back to Tours" leaves the tour page', async ({ page }) => {
  await page.goto('/tour/7');
  await page.getByRole('link', { name: 'Back to Tours' }).click();
  await expect(page).toHaveURL('/');
});

for (const { id, name } of toursData) {
  test(`tour ${id} opens with its photo`, async ({ page }) => {
    await page.goto(`/tour/${id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page.getByRole('img', { name })).toHaveJSProperty('complete', true);
    await expect(page.getByRole('img', { name })).not.toHaveJSProperty('naturalWidth', 0);
  });
}

test('every card photo loads', async ({ page }) => {
  await openHome(page);
  const photos = page.locator('article img');
  await expect(photos).toHaveCount(toursData.length);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).not.toHaveJSProperty('naturalWidth', 0);
  }
});

test('unknown addresses are explained', async ({ page }) => {
  await page.goto('/tour/999');
  await expect(page.getByText('Tour not found')).toBeVisible();
  await page.goto('/nope');
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('/booking without a tour goes home', async ({ page }) => {
  await page.goto('/booking');
  await expect(page).toHaveURL('/');
});

test('the itinerary is a plain list without WebGL', async ({ page }) => {
  await page.goto('/tour/7');
  await expect(page.getByRole('heading', { name: 'Tour Itinerary' })).toBeVisible();
  await expect(page.getByText('Scroll to follow the route.')).toHaveCount(0);
  await expect(page.locator('canvas')).toHaveCount(0);
});
