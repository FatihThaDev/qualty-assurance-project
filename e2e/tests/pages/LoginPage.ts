import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.errorMessage = page.getByText('Username or password is incorrect.');
  }

  async goto() {
    await this.page.goto('/user/login', { waitUntil: 'domcontentloaded' });
  }

  async login(username: string, password: string) {
    await this.page.getByLabel('Username or Email Address').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign In' }).click({ noWaitAfter: true });
  }
}
