import { test, expect } from './fixtures';

test('GET /api/v1/user with invalid token returns 401', async ({ request }) => {
  const response = await request.get('/api/v1/user', {
    headers: { Authorization: 'token invalid-token-xyz' },
  });

  expect(response.status()).toBe(401);
});
