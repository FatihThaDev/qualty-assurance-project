import { defineConfig } from '@playwright/test';

// Read .env if it exists. In CI the values come from the pipeline instead.
try { process.loadEnvFile(); } catch { /* no .env file */ }

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    extraHTTPHeaders: { Accept: 'application/json' },
  },
  // No webServer section: Gitea runs on its own (see the root README).
});
