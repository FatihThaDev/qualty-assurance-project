import { test, expect } from './fixtures';
import { makeIssue } from './data';

const owner = process.env.GITEA_USER ?? 'testuser';
const repo = process.env.GITEA_REPO ?? 'test-repo';
const issue = process.env.GITEA_ISSUE ?? '1';

test('POST /api/v1/user/repos with name ending in .git returns 400', async ({ authApi }) => {
  const response = await authApi.post('/api/v1/user/repos', {
    data: { name: 'qa-bug-git.git' },
  });

  expect(response.status()).toBe(400);
  expect((await response.json()).message).toContain('name pattern is not allowed');
});

test('POST issue with whitespace-only title should return 4xx (BUG-01)', async ({ authApi }) => {
  test.fail(true, 'BUG-01: Gitea accepts a whitespace-only title and stores an empty title');

  let createdNumber: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/issues`, {
      data: makeIssue({ title: '   ' }),
    });
    if (response.status() === 201) createdNumber = (await response.json()).number;
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  } 
  finally {
    if (createdNumber !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/${createdNumber}`);
    }
  }
});

test('POST whitespace-only comment should return 4xx (BUG-02)', async ({ authApi }) => {
  test.fail(true, 'BUG-02: Gitea accepts a whitespace-only comment body');

  let createdId: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/issues/${issue}/comments`, {
      data: { body: '   ' },
    });
    if (response.status() === 201) createdId = (await response.json()).id;
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  } 
  finally {
    if (createdId !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/comments/${createdId}`);
    }
  }
});

test('POST issue with 256-char title should return 4xx (BUG-03)', async ({ authApi }) => {
  test.fail(true, 'BUG-03: Gitea accepts a 256-char title and silently truncates it to 253');

  let createdNumber: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/issues`, {
      data: makeIssue({ title: 'x'.repeat(256) }),
    });
    const body = await response.json();
    if (response.status() === 201) createdNumber = body.number;
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  } 
  finally {
    if (createdNumber !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/${createdNumber}`);
    }
  }
});
