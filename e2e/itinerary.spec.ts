import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

/** Not "hover:bg-gold", which every label has. */
const HIGHLIGHTED = /(^|\s)bg-gold/;

const STOPS = ['Paris', 'Florence', 'Rome', 'Amalfi', 'Athens', 'Santorini'];

/** The city name drawn on the globe, not the one in the list of steps. */
const cityLabel = (page: Page, name: string) =>
  page
    .getByRole('region', { name: 'Tour Itinerary' })
    .locator('[aria-hidden] button', { hasText: name });

const scrollToStep = (page: Page, name: string) =>
  page
    .getByRole('region', { name: 'Tour Itinerary' })
    .getByRole('heading', { level: 3, name })
    .evaluate((step) => step.scrollIntoView({ block: 'center', behavior: 'instant' }));

/** Pixels between a city and the middle of the free part of the globe, beside the cards. */
async function distanceFromCentre(page: Page, name: string) {
  const city = await cityLabel(page, name).boundingBox();
  // At the last stop the globe scrolls away with the page, so measure against it.
  const globe = await page.getByRole('region', { name: 'Tour Itinerary' }).locator('canvas').boundingBox();
  if (!city || !globe) return Infinity;
  return Math.hypot(
    city.x - (globe.x + globe.width * 0.71),
    city.y + city.height / 2 - (globe.y + globe.height / 2)
  );
}

test.beforeEach(({ page }) => page.goto('/tour/7'));

test('each step flies to its city and highlights it', async ({ page }) => {
  for (const name of STOPS) {
    await scrollToStep(page, name);
    await expect(cityLabel(page, name)).toHaveClass(HIGHLIGHTED);
    await expect.poll(() => distanceFromCentre(page, name)).toBeLessThan(40);
  }
});

test('clicking a city on the globe scrolls to its step', async ({ page }) => {
  await scrollToStep(page, 'Florence');
  await expect(cityLabel(page, 'Florence')).toHaveClass(HIGHLIGHTED);
  // The camera may still be moving, so do not wait for the label to settle.
  await cityLabel(page, 'Rome').dispatchEvent('click');
  await expect(cityLabel(page, 'Rome')).toHaveClass(HIGHLIGHTED);
});
