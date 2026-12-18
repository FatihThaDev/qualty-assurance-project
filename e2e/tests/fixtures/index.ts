import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RepoPage } from '../pages/RepoPage';
import { IssuePage } from '../pages/IssuePage';
import { ProfilePage } from '../pages/ProfilePage';
import { AccountPage } from '../pages/AccountPage';
import { testUser, testRepo, uniqueName } from '../data';

type Fixtures = {
  loginPage: LoginPage;
  repoPage: RepoPage;
  issuePage: IssuePage;
  profilePage: ProfilePage;
  loggedInPage: import('@playwright/test').Page;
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

  loggedInPage: async ({ page }, use) => {
    const accountPage = new AccountPage(page);
    await accountPage.login(testUser.username, testUser.password);
    await use(page);
  },
});

export { expect, testUser, testRepo, uniqueName };
