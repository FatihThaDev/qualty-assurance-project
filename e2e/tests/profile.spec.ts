import { test, expect, testUser } from './fixtures';
import { ProfilePage } from './pages/ProfilePage';

test.describe('Profile', () => {
  test('REG-13 user can view and edit full name on profile', { tag: '@regression' }, async ({ loggedInPage }) => {
    const profilePage = new ProfilePage(loggedInPage);
    const newName = `Test User ${Date.now()}`;

    await profilePage.gotoSettings();
    await profilePage.updateFullName(newName);
    await expect(profilePage.successMessage).toBeVisible();

    await profilePage.gotoProfile(testUser.username);
    await expect(loggedInPage.getByText(newName).first()).toBeVisible();
  });
});
