import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Unique, user-facing error (Gitea also has hidden error elements).
    this.errorMessage = page.getByText('Username or password is incorrect.');
  }

  async goto() {
    await this.page.goto('/user/login', { waitUntil: 'domcontentloaded' });
  }

  async login(username: string, password: string) {
    await this.page.locator('#user_name').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.getByRole('button', { name: 'Sign In' }).click({ noWaitAfter: true });
  }
}
