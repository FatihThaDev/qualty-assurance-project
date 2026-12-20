import { type Page, type Locator } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // CSS selector fallback: success banner has no stable role/label in Gitea.
    this.successMessage = page.locator('.ui.positive.message');
  }

  async gotoProfile(username: string) {
    await this.page.goto(`/${username}`, { waitUntil: 'domcontentloaded' });
  }

  async gotoSettings() {
    await this.page.goto('/user/settings', { waitUntil: 'domcontentloaded' });
  }

  async updateFullName(name: string) {
    await this.page.getByLabel('Full name').fill(name);
    await this.page.getByRole('button', { name: 'Update Profile' }).click();
  }
}
