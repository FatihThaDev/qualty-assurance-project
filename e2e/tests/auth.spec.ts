import { test, expect, testUser } from './fixtures';

test.describe('Authentication', () => {
  test('REG-02 user can log in with valid credentials', { tag: '@smoke' }, async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(testUser.username, testUser.password);

    await page.waitForURL('/', { waitUntil: 'commit' });
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  });

  test('REG-03 user cannot log in with an invalid password', { tag: '@regression' }, async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(testUser.username, 'wrong-password');

    await expect(page).toHaveURL(/\/user\/login/);
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('REG-04 user can log out', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await loggedInPage.goto('/user/logout', { waitUntil: 'commit' });

    await expect(loggedInPage.getByRole('link', { name: 'Sign In' })).toBeVisible();
  });
});
