import { expect, test } from './fixtures';

const PASSWORD = 'test-password-1';
/** The mock API treats this address as registered. */
const TAKEN_EMAIL = 'taken@example.com';

test.describe('sign in', () => {
  test.beforeEach(({ page }) => page.goto('/login'));

  test('an empty form lists what is missing', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('signs in with Enter, stays signed in while browsing, and signs out', async ({ page }) => {
    const header = page.getByRole('banner');
    const urls: string[] = [];
    page.on('framenavigated', (frame) => urls.push(frame.url()));

    await page.getByLabel('Email').fill('demo@example.com');
    await page.getByLabel('Password').fill(PASSWORD);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/');
    await expect(header.getByText('Hi, demo')).toBeVisible();

    await page.getByRole('link', { name: 'View Details' }).first().click();
    await expect(page).toHaveURL('/tour/1');
    await expect(header.getByText('Hi, demo')).toBeVisible();
    expect(urls.join()).not.toContain(PASSWORD);

    await header.getByRole('button', { name: 'Log out' }).click();
    await expect(header.getByRole('link', { name: 'Login' })).toBeVisible();
  });
});

test.describe('register', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register');
    await page.getByLabel('Name').fill('Test User');
    await page.getByLabel('Phone number').fill('+1 234 567 8900');
    await page.getByLabel('Email').fill('new@example.com');
    await page.getByLabel('Password').fill(PASSWORD);
  });

  test('creates the account and signs in', async ({ page }) => {
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('banner').getByText('Hi, Test User')).toBeVisible();
  });

  test('rejects a short password', async ({ page }) => {
    await page.getByLabel('Password').fill('123');
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByText('Use at least 8 characters')).toBeVisible();
  });

  test('explains that an email is taken', async ({ page }) => {
    await page.getByLabel('Email').fill(TAKEN_EMAIL);
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.getByRole('alert')).toContainText('already registered');
  });
});
