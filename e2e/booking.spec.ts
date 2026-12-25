import { expect, fillBooking, openHome, test } from './fixtures';

test.describe('booking dialog', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/tour/1');
    await page.getByRole('button', { name: 'Book This Tour' }).click();
    await expect(page.locator('dialog:modal')).toBeVisible();
  });

  test('Escape closes it and returns focus to the button', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Book This Tour' })).toBeFocused();
  });

  test('Cancel closes it', async ({ page }) => {
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('an empty form lists what is missing', async ({ page }) => {
    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    for (const field of ['Name', 'Email', 'Phone', 'Travel date']) {
      await expect(page.getByText(`${field} is required`)).toBeVisible();
    }
  });

  test('wrong values are rejected', async ({ page }) => {
    await fillBooking(page);
    await page.getByLabel('Email').fill('bad');
    await page.getByLabel('Travel Date').fill('2020-01-01');
    await page.getByLabel('Number of People').fill('11');
    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    await expect(page.getByText('Email is invalid')).toBeVisible();
    await expect(page.getByText('cannot be in the past')).toBeVisible();
    await expect(page.getByText('Up to 10 people')).toBeVisible();
  });

  test('the price follows the group size and the booking is confirmed', async ({ page }) => {
    const dialog = page.getByRole('dialog');
    await fillBooking(page);
    await page.getByLabel('Number of People').fill('3');
    await expect(dialog.getByText('€4,500 – €4,950')).toBeVisible();

    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    await expect(dialog.getByText('Booking Confirmed!')).toBeVisible();
    await expect(dialog.getByText('demo@example.com')).toBeVisible();

    await page.getByRole('button', { name: 'Done' }).click();
    await expect(dialog).toHaveCount(0);
  });
});

test('"Book Now" on a card opens the dialog for that tour', async ({ page }) => {
  await openHome(page);
  await page.getByRole('button', { name: 'Book Now' }).first().click();
  await expect(page.getByRole('dialog', { name: 'Classic Western Europe Highlights' })).toBeVisible();
});

test('the booking page works from a direct link', async ({ page }) => {
  await page.goto('/booking/2');
  await expect(page.getByRole('heading', { name: 'Reserve your adventure' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Romantic France & Italy' })).toBeVisible();
  await fillBooking(page);
  await page.getByRole('button', { name: 'Confirm Booking' }).click();
  await expect(page.getByText('Booking Confirmed!')).toBeVisible();
});
