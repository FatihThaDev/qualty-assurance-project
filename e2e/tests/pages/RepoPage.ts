import { type Page, type Locator } from '@playwright/test';

export class RepoPage {
  readonly page: Page;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.errorMessage = page.locator('.ui.negative.message');
  }

  async gotoNewRepo() {
    await this.page.goto('/repo/create');
  }

  async createRepo(name: string) {
    await this.page.locator('#repo_name').fill(name);
    const checkbox = this.page.locator('input[name="auto_init"]');
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
    await this.page.getByRole('button', { name: 'Create Repository' }).click();
  }
}
