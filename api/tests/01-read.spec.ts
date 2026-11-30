import { test, expect } from './fixtures';

test('GET /api/v1/version returns 200 and a version field', async ({ request }) => {
  const response = await request.get('/api/v1/version');

  expect(response.status()).toBe(200);
  expect((await response.json()).version).toBeTruthy();
});

test('GET /api/v1/user with token returns 200 and the login name', async ({ authApi }) => {
  const response = await authApi.get('/api/v1/user');

  expect(response.status()).toBe(200);
  expect((await response.json()).login).toBe(process.env.GITEA_USER ?? 'testuser');
});

test('GET /api/v1/users/does-not-exist-xyz returns 404', async ({ request }) => {
  const response = await request.get('/api/v1/users/does-not-exist-xyz');

  expect(response.status()).toBe(404);
  expect((await response.json()).message).toBeTruthy();
});
