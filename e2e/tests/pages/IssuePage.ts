import { type Page, type Locator } from '@playwright/test';

export class IssuePage {
  readonly page: Page;
  readonly title: Locator;
  private readonly body: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole('heading', { level: 1 });
    this.body = page.getByRole('textbox', { name: 'Leave a comment' });
  }

  async gotoNewIssue(owner: string, repo: string) {
    await this.page.goto(`/${owner}/${repo}/issues/new`, { waitUntil: 'domcontentloaded' });
  }

  async createIssue(title: string, body = 'Issue created by e2e test') {
    await this.page.getByRole('textbox', { name: 'Title' }).fill(title);
    await this.body.fill(body);
    await this.page.getByRole('button', { name: 'Create Issue' }).click({ noWaitAfter: true });
  }

  async addComment(text: string) {
    await this.body.fill(text);
    await this.page.getByRole('button', { name: 'Comment', exact: true }).click();
  }
}
