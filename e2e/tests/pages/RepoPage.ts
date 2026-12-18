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
    await this.page.locator('#repo_name').fill(name);
    const checkbox = this.page.locator('input[name="auto_init"]');
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
    // Don't wait for Gitea's full post-submit navigation; tests assert the result.
    await this.page.getByRole('button', { name: 'Create Repository' }).click({ noWaitAfter: true });
  }
}
