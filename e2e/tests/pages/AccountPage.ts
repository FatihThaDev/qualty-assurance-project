import { type Page } from '@playwright/test';

export class AccountPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username: string, password: string) {
    await this.page.goto('/user/login', { waitUntil: 'domcontentloaded' });
    await this.page.getByLabel('Username or Email Address').fill(username);
    await this.page.getByLabel('Password').fill(password);

    await Promise.all([
      this.page.waitForURL('/', { waitUntil: 'commit' }),
      this.page.getByRole('button', { name: 'Sign In' }).click(),
    ]);
  }
}
