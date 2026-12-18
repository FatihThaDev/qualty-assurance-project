export const testUser = {
  username: process.env.GITEA_USER ?? 'testuser',
  password: process.env.GITEA_PASSWORD ?? 'Secret123',
};

// Seeded in the README setup, so tests don't need to create it themselves.
export const testRepo = process.env.GITEA_REPO ?? 'test-repo';

export function uniqueName(prefix = 'issue') {
  return `${prefix}-${Date.now()}`;
}
