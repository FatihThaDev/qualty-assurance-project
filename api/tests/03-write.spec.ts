import { test, expect } from './fixtures';
import { makeIssue } from './data';

const owner = process.env.GITEA_USER ?? 'testuser';
const repo = process.env.GITEA_REPO ?? 'test-repo';
const issue = process.env.GITEA_ISSUE ?? '1';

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
  } finally {
    if (createdId !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/comments/${createdId}`);
    }
  }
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
  } finally {
    if (createdNumber !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/${createdNumber}`);
    }
  }
});

test('POST issue with empty title should return 4xx', async ({ authApi }) => {
  const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/issues`, {
    data: makeIssue({ title: '' }),
  });

  expect(response.status()).toBeGreaterThanOrEqual(400);
  expect(response.status()).toBeLessThan(500);
});

test('POST issue with 255-char title should return 201 (valid boundary)', async ({ authApi }) => {
  let createdNumber: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/issues`, {
      data: makeIssue({ title: 'x'.repeat(255) }),
    });
    if (response.status() === 201) createdNumber = (await response.json()).number;
    expect(response.status()).toBe(201);
  } finally {
    if (createdNumber !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/${createdNumber}`);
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
  } finally {
    if (createdNumber !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/issues/${createdNumber}`);
    }
  }
});

test('POST label with whitespace-only name should return 4xx (BUG-04)', async ({ authApi }) => {
  test.fail(true, 'BUG-04: Gitea accepts a whitespace-only label name');

  let createdId: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/labels`, {
      data: { name: '   ', color: 'ff0000' },
    });
    if (response.status() === 201) createdId = (await response.json()).id;
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  } finally {
    if (createdId !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/labels/${createdId}`);
    }
  }
});

test('POST milestone with whitespace-only title should return 4xx (BUG-05)', async ({ authApi }) => {
  test.fail(true, 'BUG-05: Gitea accepts a whitespace-only milestone title');

  let createdId: number | undefined;

  try {
    const response = await authApi.post(`/api/v1/repos/${owner}/${repo}/milestones`, {
      data: { title: '   ' },
    });
    if (response.status() === 201) createdId = (await response.json()).id;
    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  } finally {
    if (createdId !== undefined) {
      await authApi.delete(`/api/v1/repos/${owner}/${repo}/milestones/${createdId}`);
    }
  }
});
