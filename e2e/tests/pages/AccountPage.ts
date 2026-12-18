import { type Page } from '@playwright/test';

export class AccountPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username: string, password: string) {
    await this.page.goto('/user/login', { waitUntil: 'domcontentloaded' });
    await this.page.locator('#user_name').fill(username);
    await this.page.locator('#password').fill(password);

    await Promise.all([
      this.page.waitForURL('/', { waitUntil: 'commit' }),
      this.page.getByRole('button', { name: 'Sign In' }).click(),
    ]);
  }
}
