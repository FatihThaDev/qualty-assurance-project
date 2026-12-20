import { type Page, type Locator } from '@playwright/test';

export class RepoPage {
  readonly page: Page;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Unique, user-facing error (Gitea also has hidden error elements).
    this.errorMessage = page.getByText('The repository name is already used.');
  }

  async gotoNewRepo() {
    await this.page.goto('/repo/create', { waitUntil: 'domcontentloaded' });
  }

  async createRepo(name: string) {
    await this.page.getByLabel('Repository Name').fill(name);
    // CSS selector fallback: Gitea's auto-init checkbox has no stable role/label.
    const checkbox = this.page.locator('input[name="auto_init"]');
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
    await this.page.getByRole('button', { name: 'Create Repository' }).click({ noWaitAfter: true });
  }
}
