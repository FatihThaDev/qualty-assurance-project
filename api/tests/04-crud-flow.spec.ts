import { test, expect } from './fixtures';
import { uniqueName } from './data';

test('CRUD flow: create repo, read, update description, delete, check it is gone', async ({ authApi, request }) => {
  const owner = process.env.GITEA_USER ?? 'testuser';
  const name = uniqueName();

  // Create
  const createResponse = await authApi.post('/api/v1/user/repos', {
    data: { name, description: 'initial' },
  });
  expect(createResponse.status()).toBe(201);

  try {
    // Read
    const readResponse = await request.get(`/api/v1/repos/${owner}/${name}`);
    expect(readResponse.status()).toBe(200);
    expect((await readResponse.json()).name).toBe(name);

    // Update
    const updateResponse = await authApi.patch(`/api/v1/repos/${owner}/${name}`, {
      data: { description: 'updated' },
    });
    expect(updateResponse.status()).toBe(200);
    const reread = await request.get(`/api/v1/repos/${owner}/${name}`);
    expect((await reread.json()).description).toBe('updated');
  } 
  finally {
    // Delete, also when an assertion above fails.
    await authApi.delete(`/api/v1/repos/${owner}/${name}`);
  }

  // Check it is gone
  expect((await request.get(`/api/v1/repos/${owner}/${name}`)).status()).toBe(404);
});
