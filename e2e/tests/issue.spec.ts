import { test, expect, testUser, uniqueName } from './fixtures';
import { IssuePage } from './pages/IssuePage';

test.describe('Issues', () => {
  test('REG-08 user can create a new issue', { tag: '@smoke' }, async ({ loggedInPage, repoName }) => {
    const issuePage = new IssuePage(loggedInPage);
    const title = uniqueName('issue');

    await issuePage.gotoNewIssue(testUser.username, repoName);
    await issuePage.createIssue(title);

    await expect(issuePage.title).toContainText(title);
    await expect(loggedInPage).toHaveURL(new RegExp(`/${testUser.username}/${repoName}/issues/\\d+`));
  });

  test('REG-09 user can view an issue and add a comment', { tag: '@regression' }, async ({ loggedInPage, repoName }) => {
    const issuePage = new IssuePage(loggedInPage);
    const title = uniqueName('issue');
    const comment = `E2E comment ${Date.now()}`;

    await issuePage.gotoNewIssue(testUser.username, repoName);
    await issuePage.createIssue(title);

    await issuePage.addComment(comment);

    await expect(loggedInPage.getByText(comment)).toBeVisible();
  });

  test('REG-10 user cannot create an issue with an empty title', { tag: '@regression' }, async ({ loggedInPage, repoName }) => {
    const issuePage = new IssuePage(loggedInPage);

    await issuePage.gotoNewIssue(testUser.username, repoName);
    await loggedInPage.locator('textarea[name="content"]').fill('Body without title');
    await loggedInPage.getByRole('button', { name: 'Create Issue' }).click();

    await expect(loggedInPage).toHaveURL(new RegExp(`/${testUser.username}/${repoName}/issues/new`));
  });
});
