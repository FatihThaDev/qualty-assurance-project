export const testUser = {
  username: process.env.GITEA_USER ?? 'testuser',
  password: process.env.GITEA_PASSWORD ?? 'Secret123',
};

// Simple unique name so repeated runs don't clash.
export function uniqueName(prefix = 'repo') {
  return `${prefix}-${Date.now()}`;
}
