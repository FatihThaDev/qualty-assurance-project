import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RepoPage } from '../pages/RepoPage';
import { IssuePage } from '../pages/IssuePage';
import { ProfilePage } from '../pages/ProfilePage';
import { testUser, uniqueName } from '../data';

type Fixtures = {
  loginPage: LoginPage;
  repoPage: RepoPage;
  issuePage: IssuePage;
  profilePage: ProfilePage;
  loggedInPage: import('@playwright/test').Page;
  repoName: string;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  repoPage: async ({ page }, use) => {
    await use(new RepoPage(page));
  },

  issuePage: async ({ page }, use) => {
    await use(new IssuePage(page));
  },

  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },

  // Each test gets its own browser page.
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUser.username, testUser.password);
    await expect(page).not.toHaveURL(/\/user\/login/);
    await use(page);
  },

  // Creates a temporary repo for the test, then deletes it afterwards.
  repoName: async ({ playwright, baseURL }, use) => {
    const name = uniqueName('repo');
    const api = await playwright.request.newContext({
      baseURL,
      httpCredentials: { username: testUser.username, password: testUser.password },
    });

    await api.post('/api/v1/user/repos', {
      data: { name, auto_init: true },
    });

    await use(name);

    await api.delete(`/api/v1/repos/${testUser.username}/${name}`);
    await api.dispose();
  },
});

export { expect, testUser, uniqueName };
