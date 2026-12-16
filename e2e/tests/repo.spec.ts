import { test, expect, testUser, uniqueName } from './fixtures';
import { RepoPage } from './pages/RepoPage';

test.describe('Repositories', () => {
  test('REG-05 user can create a new repository', { tag: '@smoke' }, async ({ loggedInPage }) => {
    const repoPage = new RepoPage(loggedInPage);
    const name = uniqueName('repo');

    await repoPage.gotoNewRepo();
    await repoPage.createRepo(name);

    await expect(loggedInPage).toHaveURL(new RegExp(`/${testUser.username}/${name}`));

    // Clean up the repo created by this test.
    await loggedInPage.request.delete(`/api/v1/repos/${testUser.username}/${name}`);
  });

  test('REG-06 repository page shows clone URL', { tag: '@smoke' }, async ({ loggedInPage, repoName }) => {
    await loggedInPage.goto(`/${testUser.username}/${repoName}`);

    await expect(loggedInPage.locator('#repo-clone-url')).toHaveValue(
      new RegExp(`/${testUser.username}/${repoName}\\.git$`)
    );
  });

  test('REG-07 user cannot create a repository with a duplicate name', { tag: '@regression' }, async ({ loggedInPage, repoName }) => {
    const repoPage = new RepoPage(loggedInPage);

    await repoPage.gotoNewRepo();
    await repoPage.createRepo(repoName);

    await expect(repoPage.errorMessage).toBeVisible();
  });
});
