import { test, expect, testUser, testRepo, uniqueName } from './fixtures';
import { RepoPage } from './pages/RepoPage';

test.describe('Repositories', () => {
  test('REG-05 user can create a new repository', { tag: '@smoke' }, async ({ loggedInPage }) => {
    const repoPage = new RepoPage(loggedInPage);
    const name = uniqueName('repo');

    await repoPage.gotoNewRepo();
    await repoPage.createRepo(name);

    await loggedInPage.waitForURL(new RegExp(`/${testUser.username}/${name}$`), { waitUntil: 'domcontentloaded' });
    await expect(loggedInPage.getByRole('heading', { name, level: 1 })).toBeVisible();

    await loggedInPage.request.delete(`/api/v1/repos/${testUser.username}/${name}`);
  });

  test('REG-06 repository page shows clone URL', { tag: '@smoke' }, async ({ loggedInPage }) => {
    await loggedInPage.goto(`/${testUser.username}/${testRepo}`, { waitUntil: 'domcontentloaded' });

    await loggedInPage.getByRole('button', { name: 'Code' }).click();
    // CSS selector fallback: clone URL input has no stable accessible name in Gitea.
    await expect(loggedInPage.locator('.repo-clone-url')).toHaveValue(
      new RegExp(`/${testUser.username}/${testRepo}\\.git$`)
    );
  });

  test('REG-07 user cannot create a repository with a duplicate name', { tag: '@regression' }, async ({ loggedInPage }) => {
    const repoPage = new RepoPage(loggedInPage);

    await repoPage.gotoNewRepo();
    await repoPage.createRepo(testRepo);

    await expect(repoPage.errorMessage).toBeVisible();
  });
});
