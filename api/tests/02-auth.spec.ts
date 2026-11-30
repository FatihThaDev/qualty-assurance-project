import { test, expect } from './fixtures';

test('GET /api/v1/user without a token returns 401', async ({ request }) => {
  const response = await request.get('/api/v1/user');

  expect(response.status()).toBe(401);
});
