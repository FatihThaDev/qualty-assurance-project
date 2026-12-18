import { test, expect, testUser, testRepo, uniqueName } from './fixtures';
import { IssuePage } from './pages/IssuePage';

test.describe('Issues', () => {
  test('REG-08 user can create a new issue', { tag: '@smoke' }, async ({ loggedInPage }) => {
    const issuePage = new IssuePage(loggedInPage);
    const title = uniqueName('issue');

    await issuePage.gotoNewIssue(testUser.username, testRepo);
    await issuePage.createIssue(title);

    await loggedInPage.waitForURL(new RegExp(`/${testUser.username}/${testRepo}/issues/\\d+$`), { waitUntil: 'commit' });
    await expect(issuePage.title).toContainText(title);
  });

  test('REG-09 user can view an issue and add a comment', { tag: '@regression' }, async ({ loggedInPage }) => {
    const issuePage = new IssuePage(loggedInPage);
    const title = uniqueName('issue');
    const comment = `E2E comment ${Date.now()}`;

    await issuePage.gotoNewIssue(testUser.username, testRepo);
    await issuePage.createIssue(title);
    await expect(issuePage.title).toContainText(title);

    await issuePage.addComment(comment);
    await expect(loggedInPage.getByRole('paragraph').filter({ hasText: comment })).toBeVisible();
  });

  test('REG-10 user cannot create an issue with an empty title', { tag: '@regression' }, async ({ loggedInPage }) => {
    await loggedInPage.goto(`/${testUser.username}/${testRepo}/issues/new`, { waitUntil: 'domcontentloaded' });
    await loggedInPage.getByRole('textbox', { name: 'Leave a comment' }).fill('Body without title');
    await loggedInPage.getByRole('button', { name: 'Create Issue' }).click();

    await expect(loggedInPage).toHaveURL(new RegExp(`/${testUser.username}/${testRepo}/issues/new`));
  });
});
