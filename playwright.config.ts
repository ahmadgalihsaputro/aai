import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:4173', channel: 'chrome' },
  webServer: {
    command: 'pnpm preview',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: false,
    timeout: 30000,
  },
});
