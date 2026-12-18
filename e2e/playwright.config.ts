import { defineConfig, devices } from '@playwright/test';

try { process.loadEnvFile(); } catch { /* no .env file */ }

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';

// Gitea on this machine needs more headroom than Playwright's 30s default.
const timeout = 90_000;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout,
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
  // Gitea runs on its own (see root README). No webServer.
});
