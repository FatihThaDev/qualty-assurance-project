import { type Page, type Locator } from '@playwright/test';

export class IssuePage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.issue-title');
  }

  async gotoNewIssue(owner: string, repo: string) {
    await this.page.goto(`/${owner}/${repo}/issues/new`);
  }

  async createIssue(title: string, body = 'Issue created by e2e test') {
    await this.page.locator('input[name="title"]').fill(title);
    await this.page.locator('textarea[name="content"]').fill(body);
    await this.page.getByRole('button', { name: 'Create Issue' }).click();
  }

  async addComment(text: string) {
    await this.page.locator('textarea[name="content"]').fill(text);
    await this.page.getByRole('button', { name: 'Comment', exact: true }).click();
  }
}
